document.addEventListener("DOMContentLoaded", function () {
    const token = localStorage.getItem("campushub_token");
    const login = localStorage.getItem("campushub_login");
    const userNameElement = document.getElementById("userName");
    const userLoginElement = document.getElementById("userLogin");
    const userAvatarElement = document.getElementById("userAvatar");
    const currentTopicTitle = document.getElementById("currentTopicTitle");
    const connectionStatus = document.getElementById("connectionStatus");
    const statusDot = document.getElementById("statusDot");
    const welcomeTopic = document.getElementById("welcomeTopic");
    const messageForm = document.getElementById("messageForm");
    const messageInput = document.getElementById("messageInput");
    const messagesFeed = document.getElementById("messagesFeed");
    const topicList = document.getElementById("topicList");
    const btnLogout = document.getElementById("btnLogout");

    let stompClient = null;
    let currentTopic = "topico1";
    let currentSubscription = null;
    let currentUserFullName = "Aluno";

    if (!token) {
        window.location.href = "/login";
        return;
    }

    function getStompClass() {
        return window.Stomp || window.StompJs?.Stomp || window.StompJs;
    }

    function setConnectionStatus(text, online = true) {
        connectionStatus.textContent = text;
        statusDot.style.backgroundColor = online ? "#22c55e" : "#d94660";
    }

    function formatTimestamp(isoString) {
        try {
            const date = new Date(isoString);
            return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
        } catch (error) {
            return isoString;
        }
    }

    function scrollMessagesToBottom() {
        messagesFeed.scrollTop = messagesFeed.scrollHeight;
    }

    function renderMessage(message) {
        if (!message || !message.mensagem) {
            return;
        }

        const author = `${message.primeiro_nome} ${message.segundo_nome}`.trim();
        const isSentByCurrentUser = author.toLowerCase() === currentUserFullName.toLowerCase();
        const messageRow = document.createElement("div");
        messageRow.className = `message-row ${isSentByCurrentUser ? "sent" : "received"}`;

        const messageBubble = document.createElement("div");
        messageBubble.className = "message-bubble";

        const authorLabel = document.createElement("div");
        authorLabel.className = "message-author";
        authorLabel.textContent = isSentByCurrentUser ? "Você" : author;

        const messageText = document.createElement("div");
        messageText.textContent = message.mensagem;

        const timeLabel = document.createElement("span");
        timeLabel.className = "message-time";
        timeLabel.textContent = formatTimestamp(message.data_envio || new Date().toISOString());

        messageBubble.appendChild(authorLabel);
        messageBubble.appendChild(messageText);
        messageBubble.appendChild(timeLabel);
        messageRow.appendChild(messageBubble);
        messagesFeed.appendChild(messageRow);
        scrollMessagesToBottom();
    }

    function clearMessages() {
        messagesFeed.innerHTML = "";
    }

    function setTopicActive(topicButton) {
        const buttons = topicList.querySelectorAll(".topic-item");
        buttons.forEach((button) => button.classList.remove("active"));
        topicButton.classList.add("active");
    }

    function switchTopic(topic, name) {
        if (currentTopic === topic) {
            return;
        }

        currentTopic = topic;
        currentTopicTitle.textContent = name;
        welcomeTopic.textContent = name;
        clearMessages();

        if (currentSubscription) {
            currentSubscription.unsubscribe();
            currentSubscription = null;
        }

        if (stompClient && stompClient.connected) {
            subscribeToCurrentTopic();
        }
    }

    function subscribeToCurrentTopic() {
        if (!stompClient || !stompClient.connected) {
            return;
        }

        currentSubscription = stompClient.subscribe(`/topic/${currentTopic}`, function (payload) {
            if (!payload.body) {
                return;
            }

            try {
                const message = JSON.parse(payload.body);
                renderMessage(message);
            } catch (error) {
                console.error("Falha ao processar mensagem recebida:", error);
            }
        });
    }

    function connectWebSocket() {
        const socket = new SockJS("/ch");
        const StompClass = getStompClass();

        if (!StompClass) {
            setConnectionStatus("STOMP não encontrado no navegador.", false);
            return;
        }

        stompClient = (StompClass.over || StompClass.client).call(StompClass, socket);
        stompClient.debug = null;

        stompClient.connect(
            { Authorization: `Bearer ${token}` },
            function () {
                setConnectionStatus(`Conectado ao ${currentTopicTitle.textContent}`);
                setTopicActive(topicList.querySelector(`[data-topic="${currentTopic}"]`));
                subscribeToCurrentTopic();
            },
            function (error) {
                console.error("Erro na conexão STOMP:", error);
                setConnectionStatus("Falha ao conectar ao chat.", false);
            }
        );
    }

    function sendMessage(messageText) {
        if (!stompClient || !stompClient.connected) {
            setConnectionStatus("Conectando... tente novamente.", false);
            return;
        }

        const payload = {
            primeiro_nome: currentUserFullName.split(" ")[0] || "Aluno",
            segundo_nome: currentUserFullName.split(" ").slice(1).join(" ") || "",
            data_envio: new Date().toISOString(),
            mensagem: messageText
        };

        stompClient.send(`/app/${currentTopic}`, { Authorization: `Bearer ${token}`, "Content-Type": "application/json" }, JSON.stringify(payload));
    }

    function initializeUserData() {
        fetch("/auth/me", {
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Não autorizado");
                }
                return response.json();
            })
            .then((data) => {
                const firstName = data.primeiroNome || "Aluno";
                const lastName = data.sobrenome || "";
                currentUserFullName = `${firstName} ${lastName}`.trim();
                userNameElement.textContent = currentUserFullName;
                userLoginElement.textContent = `@${data.login || login || "aluno"}`;
                userAvatarElement.textContent = currentUserFullName
                    .split(" ")
                    .map((part) => part.charAt(0).toUpperCase())
                    .slice(0, 2)
                    .join("");
                connectWebSocket();
            })
            .catch((error) => {
                console.error("Erro ao buscar dados do usuário:", error);
                localStorage.removeItem("campushub_token");
                localStorage.removeItem("campushub_login");
                window.location.href = "/login";
            });
    }

    messageForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const messageText = messageInput.value.trim();
        if (!messageText) {
            return;
        }
        sendMessage(messageText);
        messageInput.value = "";
    });

    topicList.addEventListener("click", function (event) {
        const topicButton = event.target.closest(".topic-item");
        if (!topicButton) {
            return;
        }

        const topic = topicButton.dataset.topic;
        const name = topicButton.dataset.name;
        switchTopic(topic, name);
    });

    btnLogout.addEventListener("click", function () {
        localStorage.removeItem("campushub_token");
        localStorage.removeItem("campushub_login");
        window.location.href = "/login";
    });

    setConnectionStatus("Conectando ao chat...");
    initializeUserData();
});
