const moedaLocal = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

type BudgetRow = {
    tipo: string;
    quantidade: number;
}

type BudgetStatsDashboardProps = {
    dados: BudgetRow[];
}

function BudgetStatsDashboard({ dados }: BudgetStatsDashboardProps) {
    return (
        <article>
            <span>Total disponível</span>
        </article>
    )
}

export default BudgetStatsDashboard;