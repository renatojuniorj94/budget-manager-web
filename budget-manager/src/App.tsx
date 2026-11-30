import { useState } from 'react'
import BudgetTable from "./components/BudgetTable"
import BudgetForm from './components/BudgetForm';
import BudgetStatsDashboard from './components/BudgetStatsDashboard';

//import './App.css'

function App() {
  interface budgetItem {
    categoria: string;
    quantidade: number;
    data?: string;
  }

  const [budgetData, setBudgetData] = useState<budgetItem[]>([
    { categoria: 'Alimentação', quantidade: 500 },
    { categoria: 'Transporte', quantidade: 200 },
  ])
  //Mantendo mês em estado
  const [periodo, setPeriodo] = useState('')

  function addRow(row: typeof budgetData[number]) {
    setBudgetData((currentData) => [...currentData, row])
  }

  function removeRow(indexToRemove: number) {
    setBudgetData((currentData) =>
      currentData.filter((_, index) => index !== indexToRemove),
    )
  }

  return (
    <main>
      <h1>Gerenciador de orçamento</h1>
      <BudgetTable budgetData={budgetData} onRemove={removeRow} />
      <BudgetForm onAdd={addRow} />
      <BudgetStatsDashboard budgetData={budgetData} />
    </main>
  )
}

export default App
