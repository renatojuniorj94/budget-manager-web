import "../style/BudgetHeader.css";

function BudgetHeader() {
    return (
        <>
            <div className="cabecalho">
                <p>Painel financeiro</p>
                <h1>Olá, Usuario</h1>
                <p>Acompanhe suas finanças de forma simples e inteligente.</p>
                <button className="export" type="button" onClick={() => window.print()}>⇩ Exportar Resumo</button>
            </div>
        </>
    )
}

export default BudgetHeader;