// ===============================
// CHAT (used by messages.html and manufacturer-messages.html)
// ===============================

function initChat() {

    const currentUser = JSON.parse(localStorage.getItem("manufaCurrentUser"));

    if (!currentUser) {
        window.location.href = "login.html";
        return;
    }

    const isBrand = currentUser.accountType === "brand";

    const conversationList = document.querySelector("#conversation-list");
    const conversationCount = document.querySelector("#conversation-count");
    const emptyChat = document.querySelector("#empty-chat");
    const chatContent = document.querySelector("#chat-content");
    const chatTitle = document.querySelector("#chat-manufacturer, #chat-brand");
    const chatStatus = document.querySelector("#chat-status");
    const chatMessages = document.querySelector("#chat-messages");
    const messageForm = document.querySelector("#message-form");
    const messageInput = document.querySelector("#message-input");

    let conversations = [];
    let activeId = null;       // an existing conversation
    let draft = null;          // a manufacturer the brand is about to message first
    let shownMessageIds = new Set();


    /* ---------- helpers ---------- */

    function initials(name) {
        return String(name || "?")
            .split(" ")
            .map(function (word) { return word.charAt(0); })
            .slice(0, 2)
            .join("")
            .toUpperCase();
    }

    function addBubble(message) {

        if (shownMessageIds.has(message.id)) {
            return;
        }

        shownMessageIds.add(message.id);

        const bubble = document.createElement("div");
        bubble.classList.add(
            "chat-message",
            message.senderId === currentUser.id ? "sent" : "received"
        );
        bubble.textContent = message.text;   // textContent: safe from HTML injection

        chatMessages.appendChild(bubble);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function showChat(title, status) {
        emptyChat.style.display = "none";
        chatContent.style.display = "";
        chatTitle.textContent = title;
        chatStatus.textContent = status;
    }


    /* ---------- conversation list ---------- */

    function renderList() {

        conversationList.innerHTML = "";

        const entries = conversations.slice();

        conversationCount.textContent = entries.length;

        if (draft) {
            entries.unshift({
                id: "draft",
                name: draft.name,
                lastMessage: "New conversation",
                unread: 0
            });
        }

        if (entries.length === 0) {
            const empty = document.createElement("div");
            empty.className = "conversation-empty";
            empty.textContent = isBrand
                ? "No conversations yet. Find a manufacturer and tap Contact Manufacturer."
                : "No conversations yet. Brands will message you here.";
            conversationList.appendChild(empty);
            return;
        }

        entries.forEach(function (entry) {

            const item = document.createElement("div");
            item.className = "conversation";
            item.dataset.id = entry.id;

            if (
                (entry.id === "draft" && draft && activeId === null) ||
                entry.id === activeId
            ) {
                item.classList.add("active");
            }

            const avatar = document.createElement("div");
            avatar.className = "conversation-avatar";
            avatar.textContent = initials(entry.name);

            const info = document.createElement("div");
            info.className = "conversation-info";

            const name = document.createElement("h3");
            name.textContent = entry.name;

            const preview = document.createElement("p");
            preview.textContent = entry.lastMessage || "";

            info.appendChild(name);
            info.appendChild(preview);
            item.appendChild(avatar);
            item.appendChild(info);

            if (entry.unread > 0) {
                const badge = document.createElement("span");
                badge.className = "conversation-unread";
                badge.textContent = entry.unread;
                item.appendChild(badge);
            }

            conversationList.appendChild(item);
        });
    }

    async function loadList() {
        const data = await api("/conversations");
        conversations = data.conversations;
        renderList();

        if (window.refreshNavBadge) {
            window.refreshNavBadge();
        }
    }


    /* ---------- open a conversation ---------- */

    async function openConversation(id) {

        const conversation = conversations.find(function (c) { return c.id === id; });

        activeId = id;
        draft = null;   // opening a real chat closes any draft

        showChat(
            conversation ? conversation.name : "Conversation",
            isBrand ? "Manufacturer" : "Brand"
        );

        chatMessages.innerHTML = "";
        shownMessageIds = new Set();

        const data = await api("/conversations/" + id + "/messages");
        data.messages.forEach(addBubble);

        // Opening marks messages as read, so refresh the unread badges
        await loadList();
    }

    function openDraft(manufacturer) {

        activeId = null;
        draft = manufacturer;

        showChat(manufacturer.name, manufacturer.location || "Manufacturer");

        chatMessages.innerHTML = "";
        shownMessageIds = new Set();

        const hint = document.createElement("div");
        hint.className = "chat-message received";
        hint.textContent =
            "Say hello to " + manufacturer.name +
            ". Tell them what you want to make and how many pieces you need.";
        chatMessages.appendChild(hint);

        renderList();
        prefillFromProduct();
        messageInput.focus();
    }

    // Arriving from a product page: start the message about that product
    function prefillFromProduct() {

        const product = new URLSearchParams(window.location.search).get("product");

        if (product && !messageInput.value) {
            messageInput.value =
                'Hi, I\'m interested in "' + product + '". ';
        }
    }

    conversationList.addEventListener("click", function (event) {

        const item = event.target.closest(".conversation");

        if (!item) {
            return;
        }

        if (item.dataset.id === "draft") {
            openDraft(draft);
            return;
        }

        openConversation(Number(item.dataset.id)).catch(function (error) {
            alert(error.message);
        });
    });


    /* ---------- sending ---------- */

    messageForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const text = messageInput.value.trim();

        if (!text) {
            return;
        }

        messageInput.value = "";

        try {

            if (activeId === null && draft) {

                // First message: this is what actually creates the conversation
                const data = await api("/conversations/start", {
                    method: "POST",
                    body: { manufacturerId: draft.id, text: text }
                });

                activeId = data.conversationId;
                draft = null;

                chatMessages.innerHTML = "";
                shownMessageIds = new Set();
                addBubble(data.message);
                await loadList();

            } else if (activeId !== null) {

                const data = await api("/conversations/" + activeId + "/messages", {
                    method: "POST",
                    body: { text: text }
                });

                addBubble(data.message);
                await loadList();
            }

        } catch (error) {

            messageInput.value = text;   // give the text back so nothing is lost
            alert(error.message);

        }
    });


    /* ---------- live updates ---------- */

    if (typeof io === "function") {

       const socket = io("https://manufa-backend.onrender.com", {
            auth: { token: getToken() }
        });

        socket.on("message", function (message) {

            if (message.conversationId === activeId) {

                addBubble(message);

                // We're looking at it, so it counts as read
                if (message.senderId !== currentUser.id) {
                    api("/conversations/" + activeId + "/messages")
                        .then(loadList)
                        .catch(function () {});
                }

            } else {

                loadList().catch(function () {});

            }
        });
    }


    /* ---------- start ---------- */

    (async function start() {

        try {

            await loadList();

            // Arriving from "Contact Manufacturer" on a manufacturer's page
            const withId = new URLSearchParams(window.location.search).get("with");

            const openId = new URLSearchParams(window.location.search).get("open");

            if (openId) {

                await openConversation(Number(openId));

            } else if (isBrand && withId) {

                const data = await api("/conversations/with/" + encodeURIComponent(withId));

                if (data.conversationId) {
                    await openConversation(data.conversationId);
                    prefillFromProduct();
                } else {
                    openDraft(data.manufacturer);
                }
            }

        } catch (error) {

            alert(error.message);

        }
    })();
}
