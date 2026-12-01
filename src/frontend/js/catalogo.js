function corStatus(status) {
    if (status == 'EM ROTA') return 'theme-success';
    if (status == 'NO PORTO') return 'theme-secondary';
    return 'theme-warning';
}

async function carregarCatalogo() {
    const resposta = await fetch('../backend/embarcacoes/listar.php');
    const embarcacoes = await resposta.json();

    let cards = '';

    for (const navio of embarcacoes) {
        cards += `
        <div class="card-info">
            <span class="badge badge-subtle ${corStatus(navio.status)} w-6">${navio.status}</span>
            <p>IMO ${navio.imo}</p>
            <br><br>
            <h3><strong>${navio.nome}</strong></h3>
            <p>${navio.tipo}</p>
            <br>
            <hr>
            <table>
                <thead>
                    <tr>
                        <th scope="col">Compr.</th>
                        <th scope="col">Capac.</th>
                        <th scope="col">Porto</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>${navio.comprimento}</td>
                        <td>${navio.capacidade}</td>
                        <td>${navio.porto}</td>
                    </tr>
                </tbody>
            </table>
        </div>`;
    }

    document.getElementById('lista-embarcacoes').innerHTML = cards;
}

carregarCatalogo();
