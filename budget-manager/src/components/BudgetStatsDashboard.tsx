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
        <article>
            <span>Total disponível</span>
        </article>
    )
}

export default BudgetStatsDashboard;