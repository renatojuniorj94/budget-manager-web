import '../style/BudgetStatsDashboard.css'

const moedaLocal = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

type BudgetRow = {
    tipo: string;
    quantidade: number;
}

type BudgetStatsDashboardProps = {
    dados: BudgetRow[];
}

function BudgetStatsDashboard({ dados }: BudgetStatsDashboardProps) {

    const ganhos = dados.filter((row) => row.tipo === 'Receita').reduce((sum: number, row) => sum + row.quantidade, 0);

    const despesas = dados.filter((row) => row.tipo !== 'Receita').reduce((sum: number, row) => sum + row.quantidade, 0);

    const saldo = ganhos - despesas;

    const porcentagem = ganhos > 0
        ? Math.min(100, Math.round((despesas / ganhos) * 100))
        : despesas > 0 ? 100 : 0;

    const percentualDisponivel = ganhos > 0
        ? Math.max(0, Math.min(100, (saldo / ganhos) * 100))
        : 0;

    return (

        <section className="dashboard">
            <article className="total">
                <div className='stat-header'>
                    <span>Total disponível</span>
                    <span className='circle-icon'>◒</span>
                </div>
                <span className='saldo'>{moedaLocal.format(saldo)}</span>
                <small>{saldo >= 0 ? 'Saldo positivo no período' : 'Atenção ao saldo negativo'}</small>
                <div className='progresso'><span style={{ width: `${percentualDisponivel}%` }} /></div>
            </article>
            <article className="receitas">
                <div className='stat-header'>
                    <span>Receitas</span>
                    <span className='sinal-positivo'>↗</span>
                </div>
                <span className='saldo'>{moedaLocal.format(ganhos)}</span>
                <small>Entradas registradas</small>
            </article>
            <article className="gastos">
                <div className='stat-header'>
                    <span>Gastos</span>
                    <span className='sinal-negativo'>↘</span>
                </div>
                <span className='saldo'>{moedaLocal.format(despesas)}</span>
                <small>{porcentagem}% das receitas utilizadas</small>
            </article>
        </section>
    )
}

export default BudgetStatsDashboard;