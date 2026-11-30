import { useState, type FormEvent } from "react";

function BudgetForm({
    onAdd,
    periodo,
    onPeriodoChange,
}: {
    onAdd: (budget: {
        categoria: string,
        quantidade: number,
        data: string
    }) => void
    periodo: string
    onPeriodoChange: (periodo: string) => void
}) {
    const [categoria, setCategoria] = useState('')
    const [quantidade, setQuantidade] = useState('')
    //const [periodo, setPeriodo] = useState('')

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()

        onAdd({
            categoria,
            quantidade: Number(quantidade),
            data: periodo
        })

        setCategoria('')
        setQuantidade('')
        //setPeriodo('')
    }

    return (
        <form onSubmit={handleSubmit}>
            <input
                value={categoria}
                onChange={(event) => setCategoria(event.target.value)}
                placeholder="Categoria"
            />

            <input
                type="number"
                value={quantidade}
                onChange={(event) => setQuantidade(event.target.value)}
                placeholder="Quantidade"
            />

            <input
                type="month"
                value={periodo}
                onChange={(event) => onPeriodoChange(event.target.value)}
                required
            />

            <button type="submit">Adicionar linha</button>
        </form>
    )
}

export default BudgetForm;