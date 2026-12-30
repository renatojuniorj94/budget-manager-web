import { useState } from 'react'
import SideMenu from './components/SideMenu';
import BudgetHeader from './components/BudgetHeader';
import BudgetStatsDashboard from './components/BudgetStatsDashboard';
import BudgetTable from "./components/BudgetTable"
import BudgetForm from './components/BudgetForm';
import BudgetSummary from './components/BudgetSummary';
import BudgetFilter from './components/BudgetFilter';

import './App.css'
import './style/impressora.css';

function App() {
  interface ItemOrcamento {
    categoria: string;
    quantidade: number;
    tipo: string;
    data: string; // FORMATO: AAA-MM-DD
  }

  //Selecionando a data de hoje
  const dataDeHoje = new Date()
  const dataHoje = `${dataDeHoje.getFullYear()}-${String(dataDeHoje.getMonth() + 1).padStart(2, '0')}-${String(dataDeHoje.getDate()).padStart(2, '0')}`

  const [dadosIniciais, setDadosIniciais] = useState<ItemOrcamento[]>([
    { categoria: 'Alimentação', quantidade: 500, tipo: 'Gasto', data: dataHoje },
    { categoria: 'Transporte', quantidade: 200, tipo: 'Gasto', data: dataHoje },
  ])
  const [dataInicialFiltro, setDataInicialFiltro] = useState('');
  const [dataFinalFiltro, setDataFinalFiltro] = useState('')

  function filtrarPorPeriodo(dataInicial: string, dataFinal: string) {
    setDataInicialFiltro(dataInicial)
    setDataFinalFiltro(dataFinal)
  }

  function adicionarLinha(novaLinha: typeof dadosIniciais[number]) {
    setDadosIniciais((dadosAtuais) => [...dadosAtuais, novaLinha])
  }

  function removerLinha(linhaParaRemover: ItemOrcamento) {
    setDadosIniciais((dadosAtuais) =>
      dadosAtuais.filter((linha) => linha !== linhaParaRemover),
    )
  }

  const intervaloInvalido = Boolean(dataInicialFiltro && dataFinalFiltro && dataFinalFiltro < dataInicialFiltro)
  const intervaloSelecionado = Boolean(dataInicialFiltro && dataFinalFiltro)
  const dadosFiltrados = intervaloInvalido
    ? []
    : intervaloSelecionado
      ? dadosIniciais.filter((linha) => linha.data >= dataInicialFiltro && linha.data <= dataFinalFiltro)
      : dadosIniciais;

  return (
    
    <main>
      <SideMenu />
      <section className="conteudo-principal">
        <BudgetHeader />
        <BudgetStatsDashboard dados={dadosFiltrados} />
        <div className='orcamento-resumo'>
          <BudgetFilter aoFiltrar={filtrarPorPeriodo}/>
          {intervaloInvalido ? (
            <p role="alert">Período inválido</p>
          ) : intervaloSelecionado && dadosFiltrados.length === 0 ? (
            <p>Nenhuma linha encontrada para este período.</p>
          ) : (
            <BudgetTable dadosDeOrçamentoInseridos={dadosFiltrados} aoRemover={removerLinha} />
          )}
          <BudgetForm onAdd={adicionarLinha} periodo={dataInicialFiltro} onPeriodoChange={setDataInicialFiltro} />
          <BudgetSummary budgetData={dadosFiltrados} />
        </div>
      </section>
    </main>
  )
}

export default App
