const formLogin = document.getElementById('form-login');

formLogin.addEventListener('submit', async function (evento) {
    evento.preventDefault();

    const dados = new FormData(formLogin);

    const resposta = await fetch('../backend/login/login.php', {
        method: 'POST',
        body: dados
    });
    const resultado = await resposta.json();

    if (resultado.sucesso) {
        window.location.href = 'dashboard.html';
    } else {
        alert(resultado.mensagem);
    }
});
