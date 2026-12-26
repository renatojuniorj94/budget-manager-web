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

    return (

        <section className="dashboard">
            <article className="total">
                <div className='stat-header'>
                    <span>Total disponível</span>
                    <span className='circle-icon'>◒</span>
                </div>
                <span className='saldo'>{moedaLocal.format(saldo)}</span>
                <small>{saldo >= 0 ? 'Saldo positivo no período' : 'Atenção ao saldo negativo'}</small>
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
                <small>{(despesas / 100) * 10}% das receitas utilizadas</small>
            </article>
        </section>
    )
}

export default BudgetStatsDashboard;