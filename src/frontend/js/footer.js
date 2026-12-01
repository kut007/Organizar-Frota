const ano = new Date().getFullYear();

const rodape = `
<footer class="rodape">
    <div class="rodape-marca">
        <h3>NaviFrota</h3>
        <p>Gestão inteligente de frotas navais, do porto ao alto-mar.</p>
    </div>

    <nav class="rodape-links">
        <a href="catalogo.html">Catálogo</a>
        <a href="serviços.html">Serviços</a>
        <a href="dashboard.html">Dashboard</a>
        <a href="sobrenos.html">Sobre nós</a>
        <a href="faq.html">FAQ</a>
    </nav>

    <p class="rodape-coordenadas">23°S 46°W · © ${ano} NaviFrota</p>
</footer>`;

document.body.insertAdjacentHTML('beforeend', rodape);
