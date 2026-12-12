function BudgetHeader() {
    return (
        <>
            <p>Painel financeiro</p>
            <h1>Olá, Usuario</h1>
            <p>Acompanhe suas finanças de forma simples e inteligente.</p>
            <button type="button" onClick={() => window.print()}>⇩ Exportar Resumo</button>
        </>
    )
}

export default BudgetHeader;