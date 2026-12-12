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
                <p><strong>Organize sua vida</strong></p>
                <p><small>Pequenos hábitos fazem uma grande diferença.</small></p>
                <span>Budget Manager · 2026</span>
            </footer>

        </aside>
    )
}

export default SideMenu;