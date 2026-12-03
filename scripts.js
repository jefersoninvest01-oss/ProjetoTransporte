
const MOTORISTAS_INICIAIS = [
    {
        id: 1,
        nome: 'Marcos Vinícius Oliveira',
        cnh: 'E',
        placa: 'PKX4A82',
        veiculo: 'Carreta Baú / Sider',
        rota: 'Salvador (BA) ➔ São Paulo (SP)',
        status: 'Em Rota'
    },
    {
        id: 2,
        nome: 'Roberto Almeida Costa',
        cnh: 'D',
        placa: 'JKL9D14',
        veiculo: 'Caminhão Truck',
        rota: 'Base Feira de Santana (BA)',
        status: 'Disponível'
    },
    {
        id: 3,
        nome: 'Antônio Carlos Ferreira',
        cnh: 'E',
        placa: 'QWE7B55',
        veiculo: 'Carreta Baú / Sider',
        rota: 'Belém (PA) ➔ Manaus (AM)',
        status: 'Em Rota'
    }
];

let motoristas = JSON.parse(localStorage.getItem('translog_motoristas')) || MOTORISTAS_INICIAIS;

function salvarMotoristas() {
    localStorage.setItem('translog_motoristas', JSON.stringify(motoristas));
}

function renderizarMotoristas() {
    const container = document.getElementById('lista-motoristas');
    const filtro = document.getElementById('filtro-status')?.value || 'Todos';
    if (!container) return;


    document.getElementById('kpi-total').textContent = motoristas.length;
    document.getElementById('kpi-disponiveis').textContent = motoristas.filter(m => m.status === 'Disponível').length;
    document.getElementById('kpi-em-rota').textContent = motoristas.filter(m => m.status === 'Em Rota').length;

    const filtrados = filtro === 'Todos'
        ? motoristas
        : motoristas.filter(m => m.status === filtro);

    if (filtrados.length === 0) {
        container.innerHTML = `<p style="color: #64748B; text-align: center; padding: 20px;">Nenhum motorista encontrado neste filtro.</p>`;
        return;
    }

    container.innerHTML = filtrados.map(mot => {
        const classeStatus = mot.status === 'Disponível'
            ? 'status-disponivel'
            : mot.status === 'Em Rota'
                ? 'status-rota'
                : 'status-manutencao';

        return `
            <div class="motorista-item">
                <div>
                    <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 4px;">
                        <strong style="color: #0F172A; font-size: 16px;">${mot.nome}</strong>
                        <span class="status-pill ${classeStatus}">${mot.status}</span>
                    </div>
                    <p style="font-size: 13px; color: #475569;">
                        CNH <strong>${mot.cnh}</strong> • ${mot.veiculo} • Placa: <strong>${mot.placa}</strong>
                    </p>
                    <p style="font-size: 13px; color: #64748B;">📍 ${mot.rota}</p>
                </div>

                <div style="display: flex; gap: 6px;">
                    <button type="button" class="btn-acao-mot" onclick="alternarStatusMotorista(${mot.id})" title="Mudar Status">
                        🔄 Status
                    </button>
                    <button type="button" class="btn-acao-mot" onclick="removerMotorista(${mot.id})" style="color: #DC2626;" title="Excluir">
                        🗑️
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

function alternarStatusMotorista(id) {
    const ordemStatus = ['Disponível', 'Em Rota', 'Manutenção'];
    motoristas = motoristas.map(mot => {
        if (mot.id === id) {
            const proximoIndice = (ordemStatus.indexOf(mot.status) + 1) % ordemStatus.length;
            return { ...mot, status: ordemStatus[proximoIndice] };
        }
        return mot;
    });
    salvarMotoristas();
    renderizarMotoristas();
}

function removerMotorista(id) {
    motoristas = motoristas.filter(mot => mot.id !== id);
    salvarMotoristas();
    renderizarMotoristas();
}

document.getElementById('form-motorista')?.addEventListener('submit', function (e) {
    e.preventDefault();

    const novoMotorista = {
        id: Date.now(),
        nome: document.getElementById('mot-nome').value.trim(),
        cnh: document.getElementById('mot-cnh').value,
        placa: document.getElementById('mot-placa').value.trim().toUpperCase(),
        veiculo: document.getElementById('mot-veiculo').value,
        rota: document.getElementById('mot-rota').value.trim(),
        status: 'Disponível'
    };

    motoristas.unshift(novoMotorista);
    salvarMotoristas();
    renderizarMotoristas();
    this.reset();
});


document.addEventListener('DOMContentLoaded', renderizarMotoristas);
