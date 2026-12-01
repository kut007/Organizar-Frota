function corStatus(status) {
    if (status == 'EM ROTA') return 'theme-success';
    if (status == 'NO PORTO') return 'theme-secondary';
    return 'theme-warning';
}

async function carregarDashboard() {
    const sessao = await fetch('../backend/login/sessao.php');
    const usuario = await sessao.json();

    if (!usuario.logado) {
        window.location.href = 'login.html';
        return;
    }

    const resposta = await fetch('../backend/embarcacoes/listar.php');
    const embarcacoes = await resposta.json();

    let emRota = 0;
    let noPorto = 0;
    let manutencao = 0;
    let linhas = '';

    for (const navio of embarcacoes) {
        if (navio.status == 'EM ROTA') emRota++;
        if (navio.status == 'NO PORTO') noPorto++;
        if (navio.status == 'MANUTENÇÃO') manutencao++;

        linhas += `
        <tr>
            <th scope="row">${navio.nome}</th>
            <td>${navio.tipo}</td>
            <td>${navio.porto}</td>
            <td><span class="badge badge-subtle ${corStatus(navio.status)} w-6">${navio.status}</span></td>
        </tr>`;
    }

    document.getElementById('total-em-rota').textContent = emRota;
    document.getElementById('total-no-porto').textContent = noPorto;
    document.getElementById('total-manutencao').textContent = manutencao;
    document.getElementById('tabela-embarcacoes').innerHTML = linhas;
}

carregarDashboard();
