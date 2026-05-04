const BLIP_BASE_URL = 'https://sustentacao-digitalbot-pgfht.http.msging.net'
const BLIP_SERVICE_ACCESS_KEY = 'Key dHJhbnNib3Jkb2Jhc2Vlc3RydXR1cmFkbzpZOGdzdlNPU1FjYTMwZkZMYTBnbQ=='

class OnMessageModule {
    #baseUrl
    #accessKey

    constructor(baseUrl, accessKey) {
        this.#baseUrl = baseUrl
        this.#accessKey = accessKey
    }

    async execute(msg, sendResponse) {
        try {
            let data

            const { type, params } = msg

            switch (type) {
                case 'fetchTicketsByAgent':
                    data = await this.getTicketByAttendantEmail(params)
                    break

                case 'fetchContactsHistory':
                    data = await this.fetchContactsHistory(params)
                    break

                case 'fetchClosedTicketHistoryByAgent':
                    data = await this.manageAtendimentHistory(params)
                    break

                default:
                    // Retorna null para tipos desconhecidos para evitar que o content script
                    // receba `undefined`, o que não é serializável e pode causar erros de callback.
                    data = null
                    break
            }

            sendResponse(data)
        } catch (error) {
            console.error('Erro no execute:', error)

            sendResponse(null)
        }
    }

    async getTicketByAttendantEmail({ attendantEmail }) {
        const body = {
            'id': crypto.randomUUID(),
            'to': 'postmaster@desk.msging.net',
            'method': 'get',
            'uri': "/tickets?$filter=status%20eq%20'open'"
        }

        try {
            const response = await fetch(`${this.#baseUrl}/commands`, {
                method: 'POST',
                body: JSON.stringify(body),
                headers: this.#generateHeaders()
            })

            if (response.status !== 200) {
                const errorText = await response.text()

                console.error({
                    message: `Falha ao buscar tickets abertos.`,
                    status: response.status,
                    reason: errorText
                })

                return null
            }

            const { resource } = await response.json()

            const { total, items } = resource

            if (!total) {
                console.warn({
                    message: `Nenhum ticket aberto encontrado.`,
                    status: response.status
                })

                return null
            }

            const attendantTicketReport = items
                .filter(({ agentIdentity }) => agentIdentity === this.#normalizeAgentEmail(attendantEmail))
                .map(({
                    id,
                    sequentialId,
                    statusDate
                }) => {
                    return {
                        id,
                        sequentialId,
                        statusDate
                    }
                })


            return attendantTicketReport.length ? attendantTicketReport : null
        } catch (error) {
            console.error({
                message: error.message,
            })

            return null
        }
    }

    async fetchContactsHistory({ activeTickets }) {
        if (!activeTickets.length) {
            console.warn('Tickets não encontrados para buscar histórico.')

            return null
        }

        const fullHistory = []

        for (const ticket of activeTickets) {
            const id = ticket.id
            const sequentialId = ticket.sequentialId
            // Preservamos o statusDate vindo dos tickets para que o content script
            // possa comparar datas e detectar tickets "sujos" (com novas mensagens).
            const statusDate = ticket.statusDate

            const customerName = ticket.customerName || 'Name not found'

            fullHistory.push({
                id,
                sequentialId,
                statusDate,
                customerName,
                log: []
            })

            if (!id) continue

            const body = {
                'id': crypto.randomUUID(),
                'to': 'postmaster@desk.msging.net',
                'method': 'get',
                'uri': `/tickets/${id}/messages?getFromOwnerIfTunnel=true`
            }

            try {
                const response = await fetch(`${this.#baseUrl}/commands`, {
                    method: 'POST',
                    body: JSON.stringify(body),
                    headers: this.#generateHeaders()
                })

                if (response.status !== 200) {
                    const errorText = await response.text()

                    console.error({
                        message: `Falha ao buscar histórico do ticket '${sequentialId}'.`,
                        status: response.status,
                        reason: errorText
                    })

                    continue
                }

                const { resource } = await response.json()

                const { total, items } = resource

                if (!total) {
                    console.warn({
                        message: `Nenhum histórico vinculado ao ticket '${sequentialId}'.`,
                        status: response.status
                    })

                    continue
                }

                const filterContentByTicket = items
                    .filter(item => item.type === 'text/plain' && !item.metadata?.['#stateName'])
                    .map(({ content, metadata }) => {
                        const origin = metadata?.['#messageEmitter'] ? 'Atendente' : 'Usuário'

                        return {
                            origin,
                            content
                        }
                    })


                fullHistory[fullHistory.length - 1]['log'].push(...filterContentByTicket)
            } catch (error) {
                console.error({
                    message: error.message,
                })

                continue
            }
        }

        return fullHistory.length ? fullHistory : null
    }

    async manageAtendimentHistory({ attendantEmail }) {
        const LIMIT_TAKE = 300
        let allMetadata = []
        let skip = 0

        const firstResult = await this.fetchFilteredClosedTicket({ attendantEmail, skip })

        if (!firstResult) return null

        const { items: firstItems, total } = firstResult

        allMetadata.push(...firstItems)

        if (total > LIMIT_TAKE) {
            const loopCount = Math.ceil(total / LIMIT_TAKE)

            for (let i = 1; i < loopCount; i++) {
                skip += LIMIT_TAKE

                const result = await this.fetchFilteredClosedTicket({ attendantEmail, skip })

                if (result?.items?.length) allMetadata.push(...result.items)
            }
        }

        if (!allMetadata.length) return null

        allMetadata = await this.manageContactNameSearch({ tickets: allMetadata })

        const historyWithMessages = await this.fetchContactsHistory({ activeTickets: allMetadata })

        if (!historyWithMessages) return null

        return historyWithMessages.map(ticket => {
            const meta = allMetadata.find(m => m.id === ticket.id)
            return { ...ticket, storageDate: meta?.storageDate, customerName: meta?.customerName }
        })
    }

    async manageContactNameSearch({ tickets }) {
        for (let i = 0; i < tickets.length; i++) {
            const identity = tickets[i].customerIdentity

            const { name } = await this.getContactName({ identity })

            if (name) tickets[i]['customerName'] = name
        }

        return tickets
    }

    async getContactName({ identity }) {
        const body = {
            'id': crypto.randomUUID(),
            'to': 'postmaster@crm.msging.net',
            'method': 'get',
            'uri': `/contacts/${identity}`
        }

        try {
            const response = await fetch(`${this.#baseUrl}/commands`, {
                method: 'POST',
                body: JSON.stringify(body),
                headers: this.#generateHeaders()
            })

            if (response.status !== 200) {
                const errorText = await response.text()

                console.error({
                    message: `Falha ao buscar contato pelo identificador.`,
                    status: response.status,
                    reason: errorText
                })

                return null
            }

            const { resource } = await response.json()

            const { name } = resource

            if (!name) {
                console.warn({
                    message: `Nome não encontrado pelo identificador "${identity}".`,
                    status: response.status
                })

                return null
            }

            return { name }
        } catch (error) {
            console.error({
                message: error.message,
            })

            return null
        }
    }

    async fetchFilteredClosedTicket({ attendantEmail, skip }) {
        const ninety_days_in_ms = 1000 * 60 * 60 * 24 * 90

        const ninety_days_ago = new Date(Date.now() - ninety_days_in_ms)

        const year = ninety_days_ago.getFullYear()
        const month = String(ninety_days_ago.getMonth() + 1).padStart(2, '0')
        const day = String(ninety_days_ago.getDate()).padStart(2, '0')

        const formattedDate = `${year}-${month}-${day}`

        const body = {
            'id': crypto.randomUUID(),
            'to': 'postmaster@desk.msging.net',
            'method': 'get',
            'uri': `/tickets/history/metadata?$filter=storageDate%20ge%20datetimeoffset%27${formattedDate}T00%3A00%3A00.000Z%27&$skip=${skip}&$take=300`
        }

        try {
            const response = await fetch(`${this.#baseUrl}/commands`, {
                method: 'POST',
                body: JSON.stringify(body),
                headers: this.#generateHeaders()
            })

            if (response.status !== 200) {
                const errorText = await response.text()

                console.error({
                    message: `Falha ao buscar histórico de atendimentos.`,
                    status: response.status,
                    reason: errorText
                })

                return null
            }

            const { resource } = await response.json()

            const { total, items } = resource

            if (!total) {
                console.warn({
                    message: `Nenhum histórico de atendimentos encontrado.`,
                    status: response.status
                })

                return null
            }

            const filterContentByTicket = items
                .filter(({ agentIdentity }) => agentIdentity === this.#normalizeAgentEmail(attendantEmail))

            return { items: filterContentByTicket, total }
        } catch (error) {
            console.error({
                message: error.message,
            })

            return null
        }
    }

    #generateHeaders() {
        return {
            // Usamos a chave diretamente sem template literal desnecessário.
            'Authorization': this.#accessKey,
            'Content-type': 'application/json',
        }
    }

    #normalizeAgentEmail(email) {
        return email
            .replace(/^"+|"+$/g, '')
            .replace('@', '%40')
            .concat('@blip.ai')
    }
}

const onMessageService = new OnMessageModule(BLIP_BASE_URL, BLIP_SERVICE_ACCESS_KEY)

chrome.runtime.onMessage.addListener((msg, _, sendResponse) => {
    onMessageService.execute(msg, sendResponse)

    // Retornar `true` é obrigatório para manter o canal aberto para respostas assíncronas.
    return true
});
