const formContato = document.getElementById('form-contato');

formContato.addEventListener('submit', async function (evento) {
    evento.preventDefault();

    const dados = new FormData(formContato);

    const resposta = await fetch('../backend/contato/contato.php', {
        method: 'POST',
        body: dados
    });
    const resultado = await resposta.json();

    alert(resultado.mensagem);
    formContato.reset();
});
