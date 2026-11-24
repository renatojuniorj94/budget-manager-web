function BudgetTable({ budgetData, onRemove }: {
    budgetData: { categoria: string; quantidade: number }[];
    onRemove: (index: number) => void;
}) {
    return (
        <table>
            <thead>
                <tr>
                    <th>Categoria</th>
                    <th>Quantidade</th>
                </tr>
            </thead>
            <tbody>
                {budgetData.map((item: { categoria: string; quantidade: number }, index) => (
                    <tr key={`${item.categoria}-${index}`}>
                        <td>{item.categoria}</td>
                        <td>{item.quantidade}</td>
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