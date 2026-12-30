import '../style/side-menu.css'

function SideMenu() {
    return (
        <aside className='sidebar'>
            <a href='/' className='logomarca'>Budget manager</a>
            <nav>
                <a href="#overview"><span>⌂</span>Visão geral</a>
                <a href="#transactions"><span>▤</span>Transações</a>
                <a href="#reports"><span>◔</span>Relatórios</a>
            </nav>

            <footer>
                <span>Gerenciador de orçamento · 2026</span>
            </footer>

        </aside>
    )
}

export default SideMenu;