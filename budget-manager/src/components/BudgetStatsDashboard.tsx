const moedaLocal = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

function BudgetStatsDashboard({ dados }: BudgetStatsDashboardProps) {
    return (
        <article>
            <span>Total disponível</span>
        </article>
    )
}

export default BudgetStatsDashboard;