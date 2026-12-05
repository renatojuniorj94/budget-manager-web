import { useState, type FormEvent } from "react";

function BudgetForm({
    onAdd,
    periodo,
    //onPeriodoChange,
}: {
    onAdd: (budget: {
        categoria: string,
        quantidade: number,
        tipo: string,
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
            tipo: '',
            data: periodo
        })

        setCategoria('')
        setQuantidade('')
        //setPeriodo('')
    }

    return (
        <form onSubmit={handleSubmit}>
            <label htmlFor="">
                Categoria
                <input
                    value={categoria}
                    onChange={(event) => setCategoria(event.target.value)}
                    placeholder="Ex: Alimentação"
                    required
                />
            </label>

            <label htmlFor="">
                Valor
                <input
                    type="number"
                    value={quantidade}
                    onChange={(event) => setQuantidade(event.target.value)}
                    placeholder="0,00"
                    required
                />
            </label>

            <label htmlFor="">
                Tipo
                <select name="" id="">
                    <option>Gasto</option>
                    <option>Receita</option>
                </select>
            </label>

            <button type="submit">Adicionar linha</button>
        </form>
    )
}

export default BudgetForm;