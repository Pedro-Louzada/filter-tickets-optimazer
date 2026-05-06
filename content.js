(function () {
  const TARGET_SELECTOR = "#ticket-filters-area";
  const SEARCH_BAR_ID = "ext-search-bar";
  const EXT_CONTACT_FILTER = "ext-contact-filter";
  const EXT_KEY_WORD_FILTER = "ext-key-words-filter";
  const EXT_KEY_WORD_FILTER_CONTACT_PAGE = "ext-key-words-filter-contact-page";
  const STORAGE_ATENDANT_EMAIL_FIELD = "ajs_user_id";
  const CONTACT_DETAILS_SIDEBAR_SELECTOR =
    "." + CSS.escape("R2g671-sm-p5ElTD4VrtVg==") + ".is-open.hydrated";
  const MARKER_CLASS = "ext-keyword-match-marker";

  let CURRENT_TYPE = null;
  let observerInitialized = false;

  let contactsIndex = [];

  let activeTickets = [];

  let ticketsHistoryPayload = [];

  let closedTicketsIndex = [];

  let chatObserverInitialized = false;
  let contactPageObserverInitialized = false;

  // Timeouts separados para operações de custo diferente (fix de performance).
  let rebuildIndexTimeout;
  let rebuildHistoryTimeout;

  // Flag para evitar que múltiplas execuções assíncronas de buildContactsHistory
  // rodem em paralelo, causando chamadas à API redundantes e condições de corrida.
  let historyBuildInProgress = false;

  let keywordMatchedTicketIds = new Set();

  let _trackedSidebar = null;
  let _sidebarContentObserver = null;
  let _sidebarCheckTimeout = null;

  function waitForElement(selector) {
    return new Promise((resolve) => {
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
        subtree: true,
      });
    });
  }

  function packHistoryInCache(response) {
    const chatListItem = document.querySelectorAll(".chat-list-item");

    if (!chatListItem.length) return;

    if (response) {
      for (const ticket of response) {
        const existingTicket = ticketsHistoryPayload.findIndex(
          (item) => item.id === ticket.id,
        );

        if (existingTicket !== -1) {
          // Ticket já existe no payload: atualiza os dados sem adicionar duplicata.
          ticketsHistoryPayload[existingTicket]["statusDate"] =
            ticket["statusDate"];
          ticketsHistoryPayload[existingTicket]["log"] = ticket["log"];
        } else {
          // Corrigido: o push estava fora do bloco else, causando duplicatas.
          // Agora só adicionamos o ticket quando ele ainda não está no payload.
          ticketsHistoryPayload.push(ticket);
        }
      }
    }

    if (ticketsHistoryPayload.length) {
      for (const article of chatListItem) {
        const paramToSearch = article.getAttribute("aria-label");

        if (!paramToSearch) continue;

        const match = paramToSearch.match(
          /(?<ticket>Ticket \d{1,} -)(?<userName>.+)/,
        );

        if (!match?.groups) continue;

        const { ticket } = match.groups;

        const sequentialId = ticket.replace(/\D+/gim, "");

        const indexToUpdate = ticketsHistoryPayload.findIndex(
          (ticket) => String(ticket.sequentialId) === String(sequentialId),
        );

        if (indexToUpdate !== -1) {
          ticketsHistoryPayload[indexToUpdate] = {
            ...ticketsHistoryPayload[indexToUpdate],
            element: article,
          };
        }
      }

      // Corrigido: ao serializar para o localStorage, excluímos a propriedade `element`
      // porque referências a nós do DOM não são serializáveis em JSON. O JSON.stringify
      // as descartaria silenciosamente, corrompendo a estrutura ao reler do storage.
      const serializablePayload = ticketsHistoryPayload.map(
        ({ element, ...rest }) => rest,
      );

      localStorage.setItem(
        "activeTicketsHistory",
        JSON.stringify(serializablePayload),
      );
    }
  }

  function activeTicketsHandler(response) {
    const newItems = response.filter(
      ({ id }) => !activeTickets.some((ticket) => ticket.id === id),
    );

    if (newItems.length) activeTickets.push(...newItems);
  }

  function verifyDirtyTickets(response, ticketsInStorage) {
    const dirtyTickets = [];

    for (const ticket of response) {
      const ticketInStorage = ticketsInStorage.find(
        (item) => item.id === ticket.id,
      );

      if (ticketInStorage) {
        const { statusDate } = ticketInStorage;

        if (ticket.statusDate > statusDate) dirtyTickets.push(ticket);
      }
    }

    return dirtyTickets;
  }

  async function updateTicketStorage() {
    console.log("Verificando tickets para atualizações de histórico");

    const attendantEmail = localStorage.getItem(STORAGE_ATENDANT_EMAIL_FIELD);

    if (!attendantEmail) return null;

    // Aguardamos a resposta do background para ter os tickets antes de continuar.
    const response = await fetchTicketsByAgent(attendantEmail);

    // Caso a busca falhe (rede, sem tickets), abortamos sem erros.
    if (!response) return null;

    const ticketsInStorage =
      JSON.parse(localStorage.getItem("activeTicketsHistory")) ?? [];

    // Removendo tickets finalizados: mantemos apenas os que ainda estão na resposta da API.
    const ticketsInStorageUpdated = ticketsInStorage.filter((ticket) =>
      response.some(({ id }) => ticket.id === id),
    );

    const newTickets = response.filter(
      (ticket) => !ticketsInStorageUpdated.some(({ id }) => ticket.id === id),
    );

    if (newTickets.length) await fetchContactsHistory(newTickets);

    const areThereDirtyTickets = verifyDirtyTickets(
      response,
      ticketsInStorageUpdated,
    );

    if (areThereDirtyTickets.length) {
      console.log(
        "Existem tickets com novas interações para serem atualizados.",
      );

      await fetchContactsHistory(areThereDirtyTickets);
    }
  }

  function fetchContactsHistory(tickets) {
    if (!tickets.length) return Promise.resolve();

    const hostName = JSON.parse(sessionStorage.getItem("apc_user"))[
      "_hostname"
    ];

    const apcUser = hostName.split(".desk.blip.ai")[0];

    return new Promise((resolve) => {
      chrome.runtime.sendMessage(
        {
          type: "fetchContactsHistory",
          params: {
            activeTickets: tickets,
            apcUser,
            attendantEmail: localStorage.getItem(STORAGE_ATENDANT_EMAIL_FIELD),
          },
        },
        (response) => {
          packHistoryInCache(response);
          resolve(); // sinaliza "terminei" sem passar valor
        },
      );
    });
  }

  function fetchTicketsByAgent(attendantEmail) {
    const hostName = JSON.parse(sessionStorage.getItem("apc_user"))[
      "_hostname"
    ];

    const apcUser = hostName.split(".desk.blip.ai")[0];

    return new Promise((resolve) => {
      chrome.runtime.sendMessage(
        {
          type: "fetchTicketsByAgent",
          params: {
            attendantEmail,
            apcUser,
          },
        },
        (response) => {
          resolve(response ?? null);
        },
      );
    });
  }

  function fetchClosedTicketHistoryByAgent() {
    const attendantEmail = localStorage.getItem(STORAGE_ATENDANT_EMAIL_FIELD);

    if (!attendantEmail) return Promise.resolve();

    const hostName = JSON.parse(sessionStorage.getItem("apc_user"))[
      "_hostname"
    ];

    const apcUser = hostName.split(".desk.blip.ai")[0];

    return new Promise((resolve) => {
      chrome.runtime.sendMessage(
        {
          type: "fetchClosedTicketHistoryByAgent",
          params: {
            attendantEmail,
            apcUser,
          },
        },
        (response) => {
          packAgentClosedTicketHistoryInCache(response);
          resolve();
        },
      );
    });
  }

  function packAgentClosedTicketHistoryInCache(response) {
    if (!response?.length) return;

    for (const ticket of response) {
      const exists = closedTicketsIndex.some((t) => t.id === ticket.id);
      if (!exists) closedTicketsIndex.push(ticket);
    }

    localStorage.setItem(
      "closedTicketsHistory",
      JSON.stringify(closedTicketsIndex),
    );
  }

  async function buildContactsHistory() {
    // Se já há uma execução em andamento, ignoramos esta chamada para evitar
    // chamadas à API redundantes e condições de corrida no ticketsHistoryPayload.
    if (historyBuildInProgress) return;

    historyBuildInProgress = true;

    try {
      const attendantEmail = localStorage.getItem(STORAGE_ATENDANT_EMAIL_FIELD);

      if (!attendantEmail) return;

      const tickets = await fetchTicketsByAgent(attendantEmail);

      if (!tickets) return;

      activeTicketsHandler(tickets);

      // Filtra apenas tickets que ainda não têm histórico em cache.
      // Sem esse filtro, todos os N tickets seriam rebuscados na API a cada
      // mutação no DOM, gerando N+1 chamadas desnecessárias por evento.
      const uncachedTickets = activeTickets.filter(
        ({ id }) => !ticketsHistoryPayload.some((t) => t.id === id),
      );

      if (uncachedTickets.length) await fetchContactsHistory(uncachedTickets);
      else packHistoryInCache(null); // re-link stale element refs after React re-render
    } finally {
      // Sempre liberamos a flag, mesmo em caso de erro, para não travar permanentemente.
      historyBuildInProgress = false;
    }
  }

  function buildContactsIndex() {
    const chatListItem = document.querySelectorAll(".chat-list-item");

    if (!chatListItem.length) return;

    contactsIndex = [];

    for (const article of chatListItem) {
      const paramToSearch = article.getAttribute("aria-label");

      if (!paramToSearch) continue;

      const match = paramToSearch.match(
        /(?<sequentialId>Ticket \d{1,} -)(?<userName>.+)/,
      );

      if (!match?.groups) continue;

      const { userName } = match.groups;

      contactsIndex.push({
        element: article,
        userName: userName.toLowerCase(),
      });
    }
  }

  async function buildClosedTicketsIndex(response) {
    const chatListItem = document.querySelectorAll(".chat-list-item");

    if (!chatListItem.length) return;

    contactsIndex = [];

    for (const article of chatListItem) {
      const paramToSearch = article.getAttribute("aria-label");

      if (!paramToSearch) continue;

      const match = paramToSearch.match(
        /(?<sequentialId>Ticket \d{1,} -)(?<userName>.+)/,
      );

      if (!match?.groups) continue;

      const { userName } = match.groups;

      contactsIndex.push({
        element: article,
        userName: userName.toLowerCase(),
      });
    }
  }

  function hideContacts(searchType, value) {
    const normalizedValue = value.toLowerCase();

    if (searchType === "Por contato") {
      for (const item of contactsIndex) {
        const userFound = item.userName.includes(normalizedValue);

        item.element.style.display = userFound ? "" : "none";
      }
    }

    if (searchType === "Por palavra chave") {
      if (!normalizedValue) {
        resetTicketsList();
        return;
      }

      const chatListItem = document.querySelectorAll(".chat-list-item");
      for (const article of chatListItem) article.style.display = "none";

      for (const ticket of ticketsHistoryPayload) {
        if (!ticket.log || !ticket.element) continue;

        const found = ticket.log.some(({ content }) =>
          content?.toLowerCase().includes(normalizedValue),
        );

        if (found) ticket.element.style.display = "";
      }
    }
  }

  function hideClosedContacts(value) {
    const normalizedValue = value.toLowerCase().trim();
    keywordMatchedTicketIds = new Set();

    const container = document.querySelector(
      "." + CSS.escape("_7X9bh82akEZpeFq4Mt1dTg=="),
    );

    if (!container) return;

    const letterGroups = container.querySelectorAll(":scope > div");

    // Leave letter divs and contacts div appearing
    if (!normalizedValue) {
      for (const group of letterGroups) {
        group.style.display = "";
        const contacts = group.querySelectorAll(
          "li." + CSS.escape("_0+FiL-UFiVBrHmja-FTeOw=="),
        );
        for (const contact of contacts) contact.style.display = "";
      }
      applyTicketMarkers();
      return;
    }

    for (const group of letterGroups) {
      const contacts = group.querySelectorAll(
        "li." + CSS.escape("_0+FiL-UFiVBrHmja-FTeOw=="),
      );
      let hasVisible = false;

      for (const contact of contacts) {
        const nameEl = contact.querySelector(
          "." + CSS.escape("_51N-FnnY5S4ZSYyGALGZgA==") + " bds-typo",
        );
        const contactName = nameEl?.textContent?.toLowerCase().trim() ?? "";

        const contactTickets = closedTicketsIndex.filter(
          (t) => t.customerName?.toLowerCase() === contactName,
        );

        const matchingTickets = contactTickets.filter((t) =>
          t.log.some(({ content }) =>
            content?.toLowerCase().includes(normalizedValue),
          ),
        );

        matchingTickets.forEach((t) =>
          keywordMatchedTicketIds.add(String(t.sequentialId)),
        );

        const matches = matchingTickets.length > 0;
        contact.style.display = matches ? "" : "none";
        if (matches) hasVisible = true;
      }

      group.style.display = hasVisible ? "" : "none";
    }

    console.log("[ext-markers] hideClosedContacts — matched ticket IDs:", [
      ...keywordMatchedTicketIds,
    ]);
    applyTicketMarkers();
  }

  function applyTicketMarkers() {
    if (_sidebarContentObserver) _sidebarContentObserver.disconnect();

    try {
      // Limpa os possíveis tickets que já poderiam estar tageados
      document
        .querySelectorAll("." + MARKER_CLASS)
        .forEach((el) => el.remove());

      console.log("[ext-markers] applyTicketMarkers called — matched IDs:", [
        ...keywordMatchedTicketIds,
      ]);

      if (!keywordMatchedTicketIds.size) {
        console.log("[ext-markers] no matched IDs, skipping");
        return;
      }

      const sidebar = document.querySelector(CONTACT_DETAILS_SIDEBAR_SELECTOR);

      console.log("[ext-markers] sidebar element:", sidebar);

      if (!sidebar) return;

      const papers = sidebar.querySelectorAll("bds-paper");
      console.log("[ext-markers] bds-paper count:", papers.length);

      for (const paper of papers) {
        const headerRow = paper.firstElementChild;
        if (!headerRow) {
          console.log("[ext-markers] paper has no firstElementChild, skipping");
          continue;
        }

        const typos = headerRow.querySelectorAll(":scope > bds-typo");
        console.log(
          "[ext-markers] typos in headerRow:",
          typos.length,
          "— texts:",
          [...typos].map((t) => t.textContent?.trim()),
        );
        if (typos.length < 2) continue;

        const seqText = typos[1]?.textContent?.trim() ?? "";
        const match = seqText.match(/#(\d+)/);
        console.log(
          "[ext-markers] seqText:",
          seqText,
          "— parsed ID:",
          match?.[1],
        );
        if (!match) continue;

        const isMatch = keywordMatchedTicketIds.has(match[1]);
        console.log(
          "[ext-markers] ticket #" + match[1] + " in matched set:",
          isMatch,
        );
        if (!isMatch) continue;
        if (headerRow.querySelector("." + MARKER_CLASS)) continue;

        const badge = document.createElement("div");
        badge.classList.add(MARKER_CLASS);
        badge.textContent = "match";
        badge.style.cssText = `
                margin-left: auto;
                padding: 2px 10px;
                border: 1.5px solid #3ab648;
                border-radius: 999px;
                color: #3ab648;
                font-size: 12px;
                font-weight: 500;
                line-height: 1.6;
                white-space: nowrap;
                align-self: center;
            `;

        headerRow.style.display = "flex";
        headerRow.style.alignItems = "center";

        headerRow.appendChild(badge);
        console.log("[ext-markers] badge injected on ticket #" + match[1]);
      }
    } finally {
      if (_trackedSidebar && _sidebarContentObserver) {
        _sidebarContentObserver.observe(_trackedSidebar, {
          childList: true,
          subtree: true,
        });
      }
    }
  }

  function resetTicketsList() {
    const chatListItem = document.querySelectorAll(".chat-list-item");

    if (!chatListItem.length) return;

    // Reexibe todos os tickets resetando o display inline para o valor padrão.
    for (const article of chatListItem) {
      article.style.display = "";
    }
  }

  function createKeyWordFilterField(onChange) {
    const wrapper = document.createElement("div");

    wrapper.id = EXT_KEY_WORD_FILTER_CONTACT_PAGE;
    wrapper.style.display = "flex";
    wrapper.style["align-items"] = "center";
    wrapper.style.gap = "0.5rem";
    wrapper.style.padding = "0.5rem";

    const input = document.createElement("bds-input");
    input.setAttribute("type", "text");

    input.setAttribute("placeholder", "Pesquisar por palavra chave");

    input.setAttribute("icon", "search");

    if (onChange) {
      input.addEventListener("bdsChange", (e) => onChange(e.detail.value));
    }

    const emptyDiv = document.createElement("div");
    emptyDiv.style.width = "2.5rem";
    emptyDiv.style.height = "2.5rem";

    wrapper.appendChild(input);
    wrapper.appendChild(emptyDiv);

    return wrapper;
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
      resetTicketsList();
    }

    if (searchType === "Por palavra chave") {
      // Disparamos a atualização do histórico de forma assíncrona (fire-and-forget).
      // A barra de busca aparece imediatamente enquanto o histórico é atualizado em background.
      // 1º: Verificar se entraram novos tickets, caso sim, buscar e persistir histórico
      // 2º: Verificar se algum ticket foi finalizado pra remover do histórico
      // 3º: Verificar se algum dos tickets teve alguma interação para atualizar o histórico
      updateTicketStorage();
    }

    CURRENT_TYPE = searchType;

    const target = document.querySelector(".pa2");

    if (!target) return;

    const wrapper = document.createElement("div");
    wrapper.id = SEARCH_BAR_ID;
    wrapper.style.marginTop = "0.5rem";
    wrapper.style.marginLeft = "0.5rem";
    wrapper.style.marginRight = "0.5rem";

    wrapper.classList.add("uHOqsXxAW8zuApBK1EBLAg==");

    const input = document.createElement("bds-input");
    input.setAttribute("data-testid", "contact-search-input");
    input.setAttribute("type", "text");

    input.setAttribute(
      "placeholder",
      searchType === "Por contato"
        ? "Pesquisar por contato"
        : "Pesquisar por palavra chave",
    );

    input.setAttribute(
      "icon",
      searchType === "Por contato" ? "avatar-user" : "search",
    );

    switch (searchType) {
      case "Por contato":
        if (!contactsIndex.length) {
          buildContactsIndex();
        }

        input.addEventListener("bdsChange", (e) =>
          hideContacts(searchType, e.detail.value),
        );
        break;

      case "Por palavra chave":
        input.addEventListener("bdsChange", (e) =>
          hideContacts(searchType, e.detail.value),
        );
        break;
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

    chip.addEventListener("click", () => createSearchBar(label));

    wrapper.appendChild(chip);

    return wrapper;
  }

  function injectChips(target) {
    if (
      document.getElementById(EXT_CONTACT_FILTER) &&
      document.getElementById(EXT_KEY_WORD_FILTER)
    )
      return;

    const labels = ["Por contato", "Por palavra chave"];

    for (const label of labels) {
      const root = document.createElement("div");

      switch (label) {
        case "Por contato":
          root.id = EXT_CONTACT_FILTER;
          break;

        case "Por palavra chave":
          root.id = EXT_KEY_WORD_FILTER;
          break;
      }

      root.style.display = "flex";

      root.appendChild(createChip(label));

      target.appendChild(root);
    }
  }

  function injectContactPageLoadingPlaceholder(target) {
    if (document.getElementById(EXT_KEY_WORD_FILTER_CONTACT_PAGE)) return;

    const contactExistingFilter = target.querySelector(
      "." + CSS.escape("uHOqsXxAW8zuApBK1EBLAg=="),
    );

    if (!contactExistingFilter) return;

    const wrapper = document.createElement("div");
    wrapper.id = EXT_KEY_WORD_FILTER_CONTACT_PAGE;
    wrapper.style.cssText = "display:flex;align-items:center;padding:0.5rem;";

    const spinner = document.createElement("bds-loading-spinner");
    spinner.setAttribute("size", "small");
    wrapper.appendChild(spinner);

    contactExistingFilter.insertAdjacentElement("afterend", wrapper);
  }

  function replaceContactPagePlaceholderWithFilter() {
    const placeholder = document.getElementById(
      EXT_KEY_WORD_FILTER_CONTACT_PAGE,
    );
    if (!placeholder) return;

    const filter = createKeyWordFilterField(hideClosedContacts);
    placeholder.replaceWith(filter);
  }

  function observeChatList() {
    if (chatObserverInitialized) return;

    chatObserverInitialized = true;

    waitForElement(".pa2").then((chatContainer) => {
      buildContactsIndex();
      buildContactsHistory();

      const observer = new MutationObserver(() => {
        // buildContactsIndex apenas lê o DOM — 100ms é suficiente para agrupar
        // mutações rápidas sem impacto perceptível.
        clearTimeout(rebuildIndexTimeout);
        rebuildIndexTimeout = setTimeout(() => buildContactsIndex(), 100);

        // buildContactsHistory faz chamadas à API — usamos 3s para agrupar
        // rajadas de mutações (ex: várias mensagens chegando em sequência)
        // e só disparar quando o chat estiver estável, reduzindo o número
        // de chamadas à API drasticamente.
        clearTimeout(rebuildHistoryTimeout);
        rebuildHistoryTimeout = setTimeout(() => buildContactsHistory(), 3000);
      });

      observer.observe(chatContainer, {
        childList: true,
        subtree: true,
      });
    });
  }

  function observeContactPage() {
    if (contactPageObserverInitialized) return;

    contactPageObserverInitialized = true;

    waitForElement("." + CSS.escape("FHa+FDyQmIR2tTXcmYl85Q==")).then(
      (contactFilterComponent) => {
        injectContactPageLoadingPlaceholder(contactFilterComponent);

        fetchClosedTicketHistoryByAgent().finally(() => {
          replaceContactPagePlaceholderWithFilter();
        });

        const reattachSidebarObserver = () => {
          clearTimeout(_sidebarCheckTimeout);
          _sidebarCheckTimeout = setTimeout(() => {
            const sidebar = document.querySelector(
              CONTACT_DETAILS_SIDEBAR_SELECTOR,
            );
            if (sidebar === _trackedSidebar) return;

            if (_sidebarContentObserver) _sidebarContentObserver.disconnect();
            _trackedSidebar = sidebar;

            if (!sidebar) return;

            _sidebarContentObserver = new MutationObserver(() =>
              applyTicketMarkers(),
            );
            applyTicketMarkers(); // disconnects observer, injects badges, reconnects via finally
          }, 100);
        };

        const sidebarWatcher = new MutationObserver(reattachSidebarObserver);
        sidebarWatcher.observe(document.body, {
          childList: true,
          subtree: true,
        });
        reattachSidebarObserver();

        const observer = new MutationObserver(() => {
          clearTimeout(rebuildIndexTimeout);
          rebuildIndexTimeout = setTimeout(() => buildContactsIndex(), 100);

          // Reconstrói o índice de tickets fechados quando o DOM da lista muda
          // (ex: carregamento lazy de mais contatos).
          clearTimeout(rebuildHistoryTimeout);
          rebuildHistoryTimeout = setTimeout(
            () => buildClosedTicketsIndex(),
            500,
          );
        });

        observer.observe(contactFilterComponent, {
          childList: true,
          subtree: true,
        });
      },
    );
  }

  function init() {
    const target = document.querySelector(TARGET_SELECTOR);

    if (!target) return;

    const chipsExist =
      document.getElementById(EXT_CONTACT_FILTER) &&
      document.getElementById(EXT_KEY_WORD_FILTER);

    if (!chipsExist) {
      // Chips were removed — React re-rendered the page (e.g. user navigated away and back).
      // Reset the observer flag so observeChatList re-attaches to the new .pa2 node.
      chatObserverInitialized = false;
    }

    if (!document.getElementById(EXT_KEY_WORD_FILTER_CONTACT_PAGE)) {
      contactPageObserverInitialized = false;
    }

    injectChips(target);
    observeChatList();
    observeContactPage();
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
      subtree: true,
    });
  }

  waitForElement(TARGET_SELECTOR).then(() => {
    init();
    startObserver();
  });
})();
