const formCadastro = document.getElementById('form-cadastro');

formCadastro.addEventListener('submit', async function (evento) {
    evento.preventDefault();

    const dados = new FormData(formCadastro);

    const resposta = await fetch('../backend/login/cadastro.php', {
        method: 'POST',
        body: dados
    });
    const resultado = await resposta.json();

    alert(resultado.mensagem);

    if (resultado.sucesso) {
        window.location.href = 'login.html';
    }
});
