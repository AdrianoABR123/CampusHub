document.addEventListener("DOMContentLoaded", function () {
    const cadastroForm = document.getElementById("cadastroForm");
    const primeiroNomeInput = document.getElementById("primeiroNomeInput");
    const sobrenomeInput = document.getElementById("sobrenomeInput");
    const loginInput = document.getElementById("loginInput");
    const senhaInput = document.getElementById("senhaInput");
    const btnCadastrar = document.getElementById("btnCadastrar");
    const btnText = document.getElementById("btnText");
    const btnSpinner = document.getElementById("btnSpinner");
    const alertContainer = document.getElementById("alertContainer");
    const alertMessage = document.getElementById("alertMessage");
    const successContainer = document.getElementById("successContainer");
    const successMessage = document.getElementById("successMessage");

    function showAlert(msg) {
        successContainer.classList.add("d-none");
        alertMessage.textContent = msg;
        alertContainer.classList.remove("d-none");
    }

    function showSuccess(msg) {
        alertContainer.classList.add("d-none");
        successMessage.textContent = msg;
        successContainer.classList.remove("d-none");
    }

    function hideAlerts() {
        alertContainer.classList.add("d-none");
        successContainer.classList.add("d-none");
    }

    function setLoading(isLoading) {
        if (isLoading) {
            btnCadastrar.disabled = true;
            btnText.textContent = "Cadastrando...";
            btnSpinner.classList.remove("d-none");
        } else {
            btnCadastrar.disabled = false;
            btnText.textContent = "Finalizar Cadastro";
            btnSpinner.classList.add("d-none");
        }
    }

    cadastroForm.addEventListener("submit", async function (e) {
        e.preventDefault();
        hideAlerts();

        const primeiroNome = primeiroNomeInput.value.trim();
        const sobrenome = sobrenomeInput.value.trim();
        const login = loginInput.value.trim();
        const senha = senhaInput.value.trim();

        if (!primeiroNome || !sobrenome || !login || !senha) {
            showAlert("Por favor, preencha todos os campos.");
            return;
        }

        setLoading(true);

        try {
            const response = await fetch("/auth/save", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    primeiroNome: primeiroNome,
                    sobrenome: sobrenome,
                    login: login,
                    senha: senha
                })
            });

            const data = await response.json();

            if (response.ok && data.status === "sucesso") {
                showSuccess("Aluno cadastrado com sucesso! Redirecionando para o login...");
                setTimeout(() => {
                    window.location.href = "/login";
                }, 1500);
            } else {
                showAlert("Não foi possível cadastrar. O login já pode estar em uso.");
            }
        } catch (error) {
            console.error("Erro no cadastro:", error);
            showAlert("Erro de conexão com o servidor. Tente novamente.");
        } finally {
            setLoading(false);
        }
    });
});
