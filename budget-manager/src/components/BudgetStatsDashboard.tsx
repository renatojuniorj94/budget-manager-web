type BudgetStatsDashboardProps = {
    budgetData: {quantidade: number, tipo: string}[];
}

function BudgetStatsDashboard({ budgetData }: BudgetStatsDashboardProps ) {
    const total = budgetData.reduce(
        (sum, item) => item.tipo === 'Receita'
            ? sum + item.quantidade
            : sum - item.quantidade,
        0
    )

    return (
        <section>
            <h2>Resumo</h2>
            <p>Total: R$ {total.toFixed(2)}</p>
        </section>
    )
}

export default BudgetStatsDashboard;