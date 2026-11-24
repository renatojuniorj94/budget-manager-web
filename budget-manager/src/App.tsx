import { useState } from 'react'
import BudgetTable from "./components/BudgetTable"
import BudgetForm from './components/BudgetForm';

//import './App.css'

function App() {
  interface budgetItem {
    categoria: String;
    quantidade: number;
  }

  const [budgetData, setBudgetData] = useState([
    { categoria: 'Alimentação', quantidade: 500},
    { categoria: 'Transporte', quantidade: 200},
  ])

  function addRow(row: typeof budgetData[number]) {
    setBudgetData((currentData) => [...currentData, row])
  }

  return (
    <main>
      <h1>Gerenciador de orçamento</h1>
      <BudgetTable budgetData={budgetData} />
      <BudgetForm onAdd={addRow} />
    </main>
  )
}

export default App
