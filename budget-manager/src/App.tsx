import { useState } from 'react'
/* import BudgetHeader from"./components/budgetHeader" */
import BudgetTable from "./components/BudgetTable"
import BudgetForm from './components/BudgetForm';
import BudgetStatsDashboard from './components/BudgetStatsDashboard';
import BudgetFilter from './components/BudgetFilter';

//import './App.css'

function App() {
  interface budgetItem {
    categoria: string;
    quantidade: number;
    tipo: string;
    data: string; // FORMATO: AAA-MM-DD
  }

  //Selecionando a data de hoje
  const hoje = new Date().toLocaleDateString('pt-br')

  const [dadosIniciais, setDadosIniciais] = useState<budgetItem[]>([
    { categoria: 'Alimentação', quantidade: 500, tipo: 'Gasto', data: hoje },
    { categoria: 'Transporte', quantidade: 200, tipo: 'Gasto', data: hoje },
  ])
  //Mantendo mês em estado
  const [periodo, setPeriodo] = useState('')

  function addRow(row: typeof dadosIniciais[number]) {
    setDadosIniciais((currentData) => [...currentData, row])
  }

  function removeRow(indexToRemove: number) {
    setDadosIniciais((currentData) =>
      currentData.filter((_, index) => index !== indexToRemove),
    )
  }

  //Filtrando os dados antes de enviá-los para os componentes
  const dadosVisiveis = periodo ? dadosIniciais.filter((linha) => linha.data?.startsWith(periodo)) : dadosIniciais

  return (
    <main>
      <h1>Gerenciador de orçamento</h1>
      {/* <BudgetHeader /> */}
      <BudgetFilter />
      <BudgetTable dadosDeOrçamentoInseridos={dadosVisiveis} onRemove={removeRow} />
      <BudgetForm onAdd={addRow} periodo={periodo} onPeriodoChange={setPeriodo} />
      <BudgetStatsDashboard budgetData={dadosVisiveis} />
    </main>
  )
}

export default App
