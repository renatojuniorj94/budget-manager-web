import { useState, type FormEvent } from "react";

function BudgetForm({
    onAdd: aoAdicionar,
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
    const dataAtual = new Date()
    const hoje = `${dataAtual.getFullYear()}-${String(dataAtual.getMonth() + 1).padStart(2, '0')}-${String(dataAtual.getDate()).padStart(2, '0')}`
    const [categoria, setCategoria] = useState('')
    const [tipo, setTipo] = useState('Gasto')
    const [quantidade, setQuantidade] = useState('')
    const [tempo] = useState(hoje)

    function lidarComEnvio(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()

        aoAdicionar({
            categoria,
            quantidade: Number(quantidade),
            tipo: tipo,
            data: tempo
        })

        //Limpas os campos de input após o submit
        setCategoria('')
        setQuantidade('')
    }

    return (
        <form onSubmit={lidarComEnvio}>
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
                    <select
                        value={tipo}
                        onChange={(event) => setTipo(event.target.value)}>
                        <option>Gasto</option>
                        <option>Receita</option>
                    </select>
            </label>

            <button type="submit">+ Adicionar linha</button>
        </form>
    )
}

export default BudgetForm;