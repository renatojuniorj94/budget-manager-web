import React, { useState } from "react";

interface PropriedadesDoFiltro {
    aoFiltrar: (dataInicial: string, dataFinal: string) => void
}

function BudgetFilter({ aoFiltrar }: PropriedadesDoFiltro) {
    const [dataInicio, setDataInicio] = useState('');
    const [dataFim, setDataFim] = useState('')

    function lidarComEnvio(evento: React.FormEvent<HTMLFormElement>) {
        evento.preventDefault();
        aoFiltrar(dataInicio, dataFim)
    }
    return (
        <form onSubmit={lidarComEnvio} >
            <label htmlFor="">
                <input
                    type="date"
                    value={dataInicio}
                    onChange={(event) => setDataInicio(event.target.value)} required
                /> Até <input
                    type="date"
                    value={dataFim}
                    onChange={(event) => setDataFim(event.target.value)} required />
                <button type="submit">Filtrar período</button>
            </label>
        </form>
    )
}

export default BudgetFilter;