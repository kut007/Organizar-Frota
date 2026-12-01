const linksMenu = [
    { texto: 'Catálogo', pagina: 'catalogo.html' },
    { texto: 'Serviços', pagina: 'serviços.html' },
    { texto: 'Dashboard', pagina: 'dashboard.html' },
    { texto: 'Sobre nós', pagina: 'sobrenos.html' },
    { texto: 'FAQ', pagina: 'faq.html' }
];

const paginaAtual = decodeURIComponent(window.location.pathname.split('/').pop());

let htmlLinks = '';
for (const link of linksMenu) {
    const classe = link.pagina == paginaAtual ? 'ativo' : '';
    htmlLinks += `<a href="${link.pagina}" class="${classe}">${link.texto}</a>`;
}

const cabecalho = `
<header class="cabecalho">
    <a href="index.html" class="logo-site">
        <span class="logo-icone">&#9875;&#xFE0E;</span>
        NaviFrota
    </a>

    <nav class="links-site">
        ${htmlLinks}
    </nav>

    <div class="acoes-site">
        <a href="login.html" class="botao-entrar" id="botao-entrar">Entrar</a>
        <a href="contato.html" class="botao-contato">Contato</a>
    </div>
</header>`;

document.body.insertAdjacentHTML('afterbegin', cabecalho);

async function verificarLogin() {
    const resposta = await fetch('../backend/login/sessao.php');
    const resultado = await resposta.json();

    if (resultado.logado) {
        const botao = document.getElementById('botao-entrar');
        botao.textContent = 'Sair';
        botao.href = '#';

        botao.addEventListener('click', async function (evento) {
            evento.preventDefault();
            await fetch('../backend/login/logout.php');
            window.location.href = 'index.html';
        });
    }
}

verificarLogin();
