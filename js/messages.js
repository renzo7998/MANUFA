const requests =
    JSON.parse(
        localStorage.getItem("manufaRequests")
    ) || [];

const conversationList =
    document.querySelector("#conversation-list");

const conversationCount =
    document.querySelector("#conversation-count");

const emptyChat =
    document.querySelector("#empty-chat");

const chatContent =
    document.querySelector("#chat-content");

const chatManufacturer =
    document.querySelector("#chat-manufacturer");

const chatStatus =
    document.querySelector("#chat-status");

const chatMessages =
    document.querySelector("#chat-messages");

const messageForm =
    document.querySelector("#message-form");

const messageInput =
    document.querySelector("#message-input");


/* ========================================
   LOAD SAVED MESSAGES
======================================== */

const savedMessages =
    JSON.parse(
        localStorage.getItem("manufaMessages")
    ) || [];


/* ========================================
   CONVERSATIONS
======================================== */

conversationCount.textContent =
    requests.length;

if (requests.length === 0) {

    conversationList.innerHTML = `
        <div class="conversation-empty">
            No conversations yet.
        </div>
    `;

} else {

    requests.forEach(function(request) {

        const conversation =
            document.createElement("div");

        conversation.classList.add(
            "conversation"
        );

        conversation.dataset.id =
            request.id;


        const initials =
            request.manufacturer
                .split(" ")
                .map(function(word) {
                    return word.charAt(0);
                })
                .slice(0, 2)
                .join("");


        conversation.innerHTML = `
            <div class="conversation-avatar">
                ${initials}
            </div>

            <div class="conversation-info">

                <h3>
                    ${request.manufacturer}
                </h3>

                <p>
                    ${request.product}
                </p>

            </div>
        `;


        conversationList.appendChild(
            conversation
        );

    });
}


/* ========================================
   SHOW MESSAGES
======================================== */

function displayMessages(requestId) {

    chatMessages.innerHTML = "";


    const conversationMessages =
        savedMessages.filter(function(message) {

            return String(message.requestId) ===
                String(requestId);

        });


    if (conversationMessages.length === 0) {

        const request =
            requests.find(function(item) {

                return String(item.id) ===
                    String(requestId);

            });


        chatMessages.innerHTML = `

            <div class="chat-message received">

                Hello ${request.brand}, we received
                your request for ${request.product}.

            </div>

            <div class="chat-message received">

                Your requested quantity is
                ${request.quantity} pieces.

            </div>

        `;

        return;
    }


    conversationMessages.forEach(function(message) {

        const messageElement =
            document.createElement("div");


        messageElement.classList.add(
            "chat-message",
            message.sender === "brand"
                ? "sent"
                : "received"
        );


        messageElement.textContent =
            message.text;


        chatMessages.appendChild(
            messageElement
        );

    });


    chatMessages.scrollTop =
        chatMessages.scrollHeight;
}


/* ========================================
   OPEN CONVERSATION
======================================== */

conversationList.addEventListener(
    "click",
    function(event) {

        const conversation =
            event.target.closest(
                ".conversation"
            );


        if (!conversation) {
            return;
        }


        const requestId =
            conversation.dataset.id;


        const request =
            requests.find(function(item) {

                return String(item.id) ===
                    String(requestId);

            });


        if (!request) {
            return;
        }


        document
            .querySelectorAll(".conversation")
            .forEach(function(item) {

                item.classList.remove(
                    "active"
                );

            });


        conversation.classList.add(
            "active"
        );


        emptyChat.style.display =
            "none";


        chatContent.style.display =
            "flex";


        chatManufacturer.textContent =
            request.manufacturer;


        chatStatus.textContent =
            `${request.product} • ${request.status}`;


        chatContent.dataset.requestId =
            request.id;


        displayMessages(
            request.id
        );

    }
);


/* ========================================
   SEND MESSAGE
======================================== */

messageForm.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();


        const messageText =
            messageInput.value.trim();


        if (!messageText) {
            return;
        }


        const requestId =
            chatContent.dataset.requestId;


        if (!requestId) {
            return;
        }


        const newMessage = {

            id: Date.now(),

            requestId: requestId,

            sender: "brand",

            text: messageText,

            date: new Date().toISOString()

        };


        savedMessages.push(
            newMessage
        );


        localStorage.setItem(
            "manufaMessages",
            JSON.stringify(
                savedMessages
            )
        );


        const messageElement =
            document.createElement("div");


        messageElement.classList.add(
            "chat-message",
            "sent"
        );


        messageElement.textContent =
            messageText;


        chatMessages.appendChild(
            messageElement
        );


        messageInput.value = "";


        chatMessages.scrollTop =
            chatMessages.scrollHeight;

    }
);