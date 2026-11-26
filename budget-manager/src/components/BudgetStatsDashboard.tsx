type BudgetStatsDashboardProps = {
    budgetData: {quantidade: number}[];
}

function BudgetStatsDashboard({ budgetData }: BudgetStatsDashboardProps ) {
    const total = budgetData.reduce(
        (sum, item) => sum + item.quantidade, 0,
    )

    return (
        <section>
            <h2>Resumo</h2>
            <p>Total: R$ {total.toFixed(2)}</p>
        </section>
    )
}

export default BudgetStatsDashboard;