document.addEventListener("DOMContentLoaded", function () {
    const token = localStorage.getItem("campushub_token");
    if (token) {
        window.location.href = "/chat";
        return;
    }

    const loginForm = document.getElementById("loginForm");
    const loginInput = document.getElementById("loginInput");
    const senhaInput = document.getElementById("senhaInput");
    const btnLogin = document.getElementById("btnLogin");
    const btnText = document.getElementById("btnText");
    const btnSpinner = document.getElementById("btnSpinner");
    const alertContainer = document.getElementById("alertContainer");
    const alertMessage = document.getElementById("alertMessage");

    function showAlert(msg) {
        alertMessage.textContent = msg;
        alertContainer.classList.remove("d-none");
    }

    function hideAlert() {
        alertContainer.classList.add("d-none");
    }

    function setLoading(isLoading) {
        if (isLoading) {
            btnLogin.disabled = true;
            btnText.textContent = "Autenticando...";
            btnSpinner.classList.remove("d-none");
        } else {
            btnLogin.disabled = false;
            btnText.textContent = "Entrar no Chat";
            btnSpinner.classList.add("d-none");
        }
    }

    loginForm.addEventListener("submit", async function (e) {
        e.preventDefault();
        hideAlert();

        const login = loginInput.value.trim();
        const password = senhaInput.value.trim();

        if (!login || !password) {
            showAlert("Por favor, preencha todos os campos.");
            return;
        }

        setLoading(true);

        try {
            const response = await fetch("/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    login: login,
                    password: password
                })
            });

            const data = await response.json();

            if (response.ok && data.status === "sucesso" && data.token) {
                localStorage.setItem("campushub_token", data.token);
                localStorage.setItem("campushub_login", login);
                window.location.href = "/chat";
            } else {
                showAlert("Login ou senha incorretos. Verifique seus dados.");
            }
        } catch (error) {
            console.error("Erro no login:", error);
            showAlert("Erro de conexão com o servidor. Tente novamente.");
        } finally {
            setLoading(false);
        }
    });
});
