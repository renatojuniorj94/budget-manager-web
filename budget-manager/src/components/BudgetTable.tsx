function BudgetTable({ dadosDeOrçamentoInseridos: dadosOrcamento, aoRemover }: {
    dadosDeOrçamentoInseridos: {
        categoria: string;
        quantidade: number;
        tipo: string;
        data: string;
    }[];
    aoRemover: (linha: {
        categoria: string;
        quantidade: number;
        tipo: string;
        data: string;
    }) => void;
}) {
    function formatarData(dataIso: string) {
        const [ano, mes, dia] = dataIso.split('-').map(Number)
        return new Date(ano, mes - 1, dia).toLocaleDateString('pt-BR')
    }

    return (
        <table>
            <thead>
                <tr>
                    <th>Categoria</th>
                    <th>Tipo</th>
                    <th>Data</th>
                    <th>Valor</th>
                </tr>
            </thead>

            <tbody>
                {budgetData.map((item: { categoria: string; quantidade: number; tipo: string; data: string }, index) => (
                    <tr key={`${item.categoria}-${index}`}>
                        <td>{item.categoria}</td>
                        <td>{item.tipo}</td>
                        <td>{item.data}</td>
                        <td>{item.tipo === 'Gasto'
                            ? `- R$ ${item.quantidade}`
                            : `+ R$ ${item.quantidade}`}</td>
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