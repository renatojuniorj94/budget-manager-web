function BudgetTable({ dadosDeOrçamentoInseridos: budgetData, onRemove }: {
    dadosDeOrçamentoInseridos: {
        categoria: string;
        quantidade: number;
        data: string
    }[];
    onRemove: (index: number) => void;
}) {
    return (
        <table>
            <thead>
                <tr>
                    <th>Categoria</th>
                    <th>Quantidade</th>
                    <th>Data</th>
                </tr>
            </thead>

            <tbody>
                {budgetData.map((item: { categoria: string; quantidade: number; data: string }, index) => (
                    <tr key={`${item.categoria}-${index}`}>
                        <td>{item.categoria}</td>
                        <td>{item.quantidade}</td>
                        <td>{item.data}</td>
                        <td>
                            <button onClick={() => onRemove(index)}>
                                Remover linha
                            </button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    )
}

export default BudgetTable;