(function () {
    const TARGET_SELECTOR = '#ticket-filters-area';
    const SEARCH_BAR_ID = "ext-search-bar";
    const EXT_CONTACT_FILTER = "ext-contact-filter"
    const EXT_KEY_WORD_FILTER = "ext-key-words-filter"
    const STORAGE_ATENDANT_EMAIL_FIELD = "ajs_user_id"

    let CURRENT_TYPE = null;
    let observerInitialized = false;

    let contactsIndex = []

    let activeTickets = []

    let ticketsHistoryPayload = []

    let chatObserverInitialized = false

    // Timeouts separados para operações de custo diferente (fix de performance).
    let rebuildIndexTimeout
    let rebuildHistoryTimeout

    // Flag para evitar que múltiplas execuções assíncronas de buildContactsHistory
    // rodem em paralelo, causando chamadas à API redundantes e condições de corrida.
    let historyBuildInProgress = false

    function waitForElement(selector) {
        return new Promise(resolve => {
            const el = document.querySelector(selector);
            if (el) return resolve(el);

            const observer = new MutationObserver(() => {
                const el = document.querySelector(selector);
                if (el) {
                    observer.disconnect();
                    resolve(el);
                }
            });

            observer.observe(document.body, {
                childList: true,
                subtree: true
            });
        });
    }

    function packHistoryInCache(response) {
        const chatListItem = document.querySelectorAll('.chat-list-item')

        if (!chatListItem.length) return

        if (response) {
            for (const ticket of response) {
                const existingTicket = ticketsHistoryPayload.findIndex((item) => item.id === ticket.id)

                if (existingTicket !== -1) {
                    // Ticket já existe no payload: atualiza os dados sem adicionar duplicata.
                    ticketsHistoryPayload[existingTicket]['statusDate'] = ticket['statusDate']
                    ticketsHistoryPayload[existingTicket]['log'] = ticket['log']
                } else {
                    // Corrigido: o push estava fora do bloco else, causando duplicatas.
                    // Agora só adicionamos o ticket quando ele ainda não está no payload.
                    ticketsHistoryPayload.push(ticket)
                }
            }
        }

        if (ticketsHistoryPayload.length) {
            for (const article of chatListItem) {
                const paramToSearch = article.getAttribute('aria-label')

                if (!paramToSearch) continue

                const match = paramToSearch.match(/(?<ticket>Ticket \d{1,} -)(?<userName>.+)/)

                if (!match?.groups) continue

                const { ticket } = match.groups

                const sequentialId = ticket.replace(/\D+/igm, '')

                const indexToUpdate = ticketsHistoryPayload.findIndex((ticket) => String(ticket.sequentialId) === String(sequentialId))

                if (indexToUpdate !== -1) {
                    ticketsHistoryPayload[indexToUpdate] = {
                        ...ticketsHistoryPayload[indexToUpdate],
                        element: article,
                    }
                }
            }

            // Corrigido: ao serializar para o localStorage, excluímos a propriedade `element`
            // porque referências a nós do DOM não são serializáveis em JSON. O JSON.stringify
            // as descartaria silenciosamente, corrompendo a estrutura ao reler do storage.
            const serializablePayload = ticketsHistoryPayload.map(({ element, ...rest }) => rest)

            localStorage.setItem('activeTicketsHistory', JSON.stringify(serializablePayload))
        }
    }

    function activeTicketsHandler(response) {
        const newItems = response.filter(({ id }) => !activeTickets.some((ticket) => ticket.id === id))

        if (newItems.length) activeTickets.push(...newItems)
    }

    function verifyDirtyTickets(response, ticketsInStorage) {
        const dirtyTickets = []

        for (const ticket of response) {
            const ticketInStorage = ticketsInStorage.find((item) => item.id === ticket.id)

            if (ticketInStorage) {
                const { statusDate } = ticketInStorage

                if (ticket.statusDate > statusDate) dirtyTickets.push(ticket)
            }
        }

        return dirtyTickets
    }

    async function updateTicketStorage() {
        console.log('Verificando tickets para atualizações de histórico')

        const attendantEmail = localStorage.getItem(STORAGE_ATENDANT_EMAIL_FIELD)

        if (!attendantEmail) return null

        // Aguardamos a resposta do background para ter os tickets antes de continuar.
        const response = await fetchTicketsByAgent(attendantEmail)

        // Caso a busca falhe (rede, sem tickets), abortamos sem erros.
        if (!response) return null

        const ticketsInStorage = JSON.parse(localStorage.getItem('activeTicketsHistory')) ?? []

        // Removendo tickets finalizados: mantemos apenas os que ainda estão na resposta da API.
        const ticketsInStorageUpdated = ticketsInStorage.filter((ticket) => response.some(({ id }) => ticket.id === id))

        const newTickets = response.filter((ticket) => !ticketsInStorageUpdated.some(({ id }) => ticket.id === id))

        if (newTickets.length) await fetchContactsHistory(newTickets)

        const areThereDirtyTickets = verifyDirtyTickets(response, ticketsInStorageUpdated)

        if (areThereDirtyTickets.length) {
            console.log('Existem tickets com novas interações para serem atualizados.')

            await fetchContactsHistory(areThereDirtyTickets)
        }
    }

    function fetchContactsHistory(tickets) {
        if (!tickets.length) return Promise.resolve()

        return new Promise((resolve) => {
            chrome.runtime.sendMessage({
                type: "fetchContactsHistory",
                params: { activeTickets: tickets }
            }, response => {
                packHistoryInCache(response)
                resolve() // sinaliza "terminei" sem passar valor
            })
        })
    }

    function fetchTicketsByAgent(attendantEmail) {
        return new Promise((resolve) => {
            chrome.runtime.sendMessage({
                type: "fetchTicketsByAgent",
                params: { attendantEmail }
            }, response => {
                resolve(response ?? null)
            })
        })
    }

    async function buildContactsHistory() {
        // Se já há uma execução em andamento, ignoramos esta chamada para evitar
        // chamadas à API redundantes e condições de corrida no ticketsHistoryPayload.
        if (historyBuildInProgress) return

        historyBuildInProgress = true

        try {
            const attendantEmail = localStorage.getItem(STORAGE_ATENDANT_EMAIL_FIELD)

            if (!attendantEmail) return

            const tickets = await fetchTicketsByAgent(attendantEmail)

            if (!tickets) return

            activeTicketsHandler(tickets)

            // Filtra apenas tickets que ainda não têm histórico em cache.
            // Sem esse filtro, todos os N tickets seriam rebuscados na API a cada
            // mutação no DOM, gerando N+1 chamadas desnecessárias por evento.
            const uncachedTickets = activeTickets.filter(
                ({ id }) => !ticketsHistoryPayload.some((t) => t.id === id)
            )

            if (uncachedTickets.length) await fetchContactsHistory(uncachedTickets)
        } finally {
            // Sempre liberamos a flag, mesmo em caso de erro, para não travar permanentemente.
            historyBuildInProgress = false
        }
    }

    function buildContactsIndex() {
        const chatListItem = document.querySelectorAll('.chat-list-item')

        if (!chatListItem.length) return

        contactsIndex = []

        for (const article of chatListItem) {
            const paramToSearch = article.getAttribute('aria-label')

            if (!paramToSearch) continue

            const match = paramToSearch.match(/(?<sequentialId>Ticket \d{1,} -)(?<userName>.+)/)

            if (!match?.groups) continue

            const { userName } = match.groups

            contactsIndex.push({
                element: article,
                userName: userName.toLowerCase()
            })
        }
    }

    function hideContacts(searchType, value) {
        const normalizedValue = value.toLowerCase()

        if (searchType === 'Por contato') {
            for (const item of contactsIndex) {
                const userFound = item.userName.includes(normalizedValue)

                item.element.style.display = userFound ? '' : 'none'
            }
        }

        if (searchType === 'Por palavra chave') {
            for (const ticket of ticketsHistoryPayload) {
                if (!ticket.log || !ticket.element) continue

                const userFound = ticket.log.some(({ content }) => content.includes(normalizedValue))

                ticket.element.style.display = userFound ? '' : 'none'
            }
        }
    }

    function resetTicketsList() {
        const chatListItem = document.querySelectorAll('.chat-list-item')

        if (!chatListItem.length) return

        // Reexibe todos os tickets resetando o display inline para o valor padrão.
        for (const article of chatListItem) {
            article.style.display = ''
        }
    }

    function createSearchBar(searchType) {
        const existing = document.getElementById(SEARCH_BAR_ID);

        if (existing && CURRENT_TYPE === searchType) {
            existing.remove();
            CURRENT_TYPE = null;
            return;
        }

        if (existing) {
            existing.remove();
            resetTicketsList()
        }

        if (searchType === 'Por palavra chave') {
            // Disparamos a atualização do histórico de forma assíncrona (fire-and-forget).
            // A barra de busca aparece imediatamente enquanto o histórico é atualizado em background.
            // 1º: Verificar se entraram novos tickets, caso sim, buscar e persistir histórico
            // 2º: Verificar se algum ticket foi finalizado pra remover do histórico
            // 3º: Verificar se algum dos tickets teve alguma interação para atualizar o histórico
            updateTicketStorage()
        }

        CURRENT_TYPE = searchType;

        const target = document.querySelector('.pa2');

        if (!target) return;

        const wrapper = document.createElement("div");
        wrapper.id = SEARCH_BAR_ID;
        wrapper.style.marginTop = "0.5rem";
        wrapper.style.marginLeft = "0.5rem";
        wrapper.style.marginRight = "0.5rem";

        wrapper.classList.add('uHOqsXxAW8zuApBK1EBLAg==');

        const input = document.createElement("bds-input");
        input.setAttribute('data-testid', 'contact-search-input');
        input.setAttribute('type', 'text');

        input.setAttribute(
            "placeholder",
            searchType === "Por contato"
                ? "Pesquisar por contato"
                : "Pesquisar por palavra chave"
        );

        input.setAttribute(
            "icon",
            searchType === "Por contato"
                ? "avatar-user"
                : "search"
        );

        switch (searchType) {
            case "Por contato":
                if (!contactsIndex.length) {
                    buildContactsIndex()
                }

                input.addEventListener('bdsChange', (e) => hideContacts(searchType, e.detail.value))
                break

            case "Por palavra chave":
                input.addEventListener('bdsChange', (e) => hideContacts(searchType, e.detail.value))
                break
        }

        wrapper.appendChild(input);

        target.parentNode.insertBefore(wrapper, target);
    }

    function createChip(label) {
        const wrapper = document.createElement("div");

        const chip = document.createElement("bds-chip-clickable");
        chip.setAttribute("color", "outline");
        chip.setAttribute("size", "standard");
        chip.setAttribute("clickable", "true");
        chip.classList.add("mr1");

        chip.innerText = label;

        chip.addEventListener('click', () => createSearchBar(label));

        wrapper.appendChild(chip);

        return wrapper;
    }

    function injectChips(target) {
        if (
            document.getElementById(EXT_CONTACT_FILTER)
            &&
            document.getElementById(EXT_KEY_WORD_FILTER)
        ) return;

        const labels = ['Por contato', 'Por palavra chave'];

        for (const label of labels) {
            const root = document.createElement("div");

            switch (label) {
                case "Por contato":
                    root.id = EXT_CONTACT_FILTER
                    break

                case "Por palavra chave":
                    root.id = EXT_KEY_WORD_FILTER
                    break
            }

            root.style.display = "flex";

            root.appendChild(createChip(label));

            target.appendChild(root);
        }
    }

    function init() {
        const target = document.querySelector(TARGET_SELECTOR);
        if (!target) return;

        injectChips(target);
        observeChatList();
    }

    function observeChatList() {
        if (chatObserverInitialized) return

        chatObserverInitialized = true

        waitForElement('.pa2').then((chatContainer) => {
            buildContactsIndex()
            buildContactsHistory()

            const observer = new MutationObserver(() => {
                // buildContactsIndex apenas lê o DOM — 100ms é suficiente para agrupar
                // mutações rápidas sem impacto perceptível.
                clearTimeout(rebuildIndexTimeout)
                rebuildIndexTimeout = setTimeout(() => buildContactsIndex(), 100)

                // buildContactsHistory faz chamadas à API — usamos 3s para agrupar
                // rajadas de mutações (ex: várias mensagens chegando em sequência)
                // e só disparar quando o chat estiver estável, reduzindo o número
                // de chamadas à API drasticamente.
                clearTimeout(rebuildHistoryTimeout)
                rebuildHistoryTimeout = setTimeout(() => buildContactsHistory(), 3000)
            })

            observer.observe(chatContainer, {
                childList: true,
                subtree: true
            })
        })
    }

    // Para rebuildar os elementos que estou injetando em tela quando o React re-renderiza o DOM.
    function startObserver() {
        if (observerInitialized) return;

        observerInitialized = true;

        let timeout;

        const observer = new MutationObserver(() => {
            clearTimeout(timeout);

            timeout = setTimeout(() => {
                init();
            }, 200); // debounce para evitar chamadas excessivas
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    }

    waitForElement(TARGET_SELECTOR).then(() => {
        init();
        startObserver();
    });
})();
