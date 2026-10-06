const requests =
    JSON.parse(
        localStorage.getItem("manufaRequests")
    ) || [];

const savedMessages =
    JSON.parse(
        localStorage.getItem("manufaMessages")
    ) || [];


const conversationList =
    document.querySelector("#conversation-list");

const conversationCount =
    document.querySelector("#conversation-count");

const emptyChat =
    document.querySelector("#empty-chat");

const chatContent =
    document.querySelector("#chat-content");

const chatBrand =
    document.querySelector("#chat-brand");

const chatStatus =
    document.querySelector("#chat-status");

const chatMessages =
    document.querySelector("#chat-messages");

const messageForm =
    document.querySelector("#message-form");

const messageInput =
    document.querySelector("#message-input");


/* ========================================
   CURRENT MANUFACTURER
======================================== */

const currentManufacturer =
    "Apex Apparel";


/* ========================================
   MANUFACTURER REQUESTS
======================================== */

const manufacturerRequests =
    requests.filter(function(request) {

        return request.manufacturer ===
            currentManufacturer;

    });


/* ========================================
   CONVERSATION COUNT
======================================== */

conversationCount.textContent =
    manufacturerRequests.length;


/* ========================================
   CREATE CONVERSATIONS
======================================== */

if (manufacturerRequests.length === 0) {

    conversationList.innerHTML = `
        <div class="conversation-empty">
            No brand conversations yet.
        </div>
    `;

} else {

    manufacturerRequests.forEach(
        function(request) {

            const conversation =
                document.createElement("div");

            conversation.classList.add(
                "conversation"
            );

            conversation.dataset.id =
                request.id;


            const initials =
                request.brand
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
                        ${request.brand}
                    </h3>

                    <p>
                        ${request.product}
                    </p>

                </div>

            `;


            conversationList.appendChild(
                conversation
            );

        }
    );

}


/* ========================================
   DISPLAY MESSAGES
======================================== */

function displayMessages(request) {

    chatMessages.innerHTML = "";


    const conversationMessages =
        savedMessages.filter(
            function(message) {

                return String(
                    message.requestId
                ) === String(request.id);

            }
        );


    /* BRAND'S ORIGINAL REQUEST */

    const requestMessage =
        document.createElement("div");

    requestMessage.classList.add(
        "chat-message",
        "received"
    );

    requestMessage.textContent =
        request.message;

    chatMessages.appendChild(
        requestMessage
    );


    /* SAVED MESSAGES */

    conversationMessages.forEach(
        function(message) {

            const messageElement =
                document.createElement("div");


            messageElement.classList.add(
                "chat-message",
                message.sender === "manufacturer"
                    ? "sent"
                    : "received"
            );


            messageElement.textContent =
                message.text;


            chatMessages.appendChild(
                messageElement
            );

        }
    );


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
            manufacturerRequests.find(
                function(item) {

                    return String(item.id) ===
                        String(requestId);

                }
            );


        if (!request) {
            return;
        }


        /* ACTIVE CONVERSATION */

        document
            .querySelectorAll(
                ".conversation"
            )
            .forEach(
                function(item) {

                    item.classList.remove(
                        "active"
                    );

                }
            );


        conversation.classList.add(
            "active"
        );


        /* SHOW CHAT */

        emptyChat.style.display =
            "none";

        chatContent.style.display =
            "flex";


        /* HEADER */

        chatBrand.textContent =
            request.brand;

        chatStatus.textContent =
            `${request.product} • ${request.status}`;


        /* SAVE CURRENT REQUEST */

        chatContent.dataset.requestId =
            request.id;


        /* LOAD MESSAGES */

        displayMessages(request);

    }
);


/* ========================================
   SEND MANUFACTURER MESSAGE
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

            sender: "manufacturer",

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


        /* DISPLAY MESSAGE */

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


        /* CLEAR INPUT */

        messageInput.value = "";


        /* SCROLL */

        chatMessages.scrollTop =
            chatMessages.scrollHeight;

    }
);