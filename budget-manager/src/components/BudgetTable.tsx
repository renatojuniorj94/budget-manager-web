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
                {dadosOrcamento.map((linha, indice) => (
                    <tr key={`${linha.categoria}-${indice}`}>
                        <td>{linha.categoria}</td>
                        <td>{linha.tipo}</td>
                        <td>{formatarData(linha.data)}</td>
                        <td>{linha.tipo === 'Gasto'
                            ? `- R$ ${linha.quantidade}`
                            : `+ R$ ${linha.quantidade}`}</td>
                        <td>
                            <button onClick={() => aoRemover(linha)}>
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