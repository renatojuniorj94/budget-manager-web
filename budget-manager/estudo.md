# Estudo: criando o Budget Manager do zero

Este guia explica como reconstruir o projeto do zero para entender cada parte da aplicação, em vez de apenas copiar o resultado final.

## 1. Criar um projeto React com Vite

Abra o PowerShell na pasta onde ficam seus projetos:

```powershell
cd "C:\Users\riosp\OneDrive\Documentos\GitHub"
npm create vite@latest budget-manager-estudo -- --template react
cd budget-manager-estudo
npm install
npm run dev
```

Abra no navegador o endereço mostrado pelo Vite, normalmente:

```text
http://localhost:5173
```

O Vite fornece o servidor de desenvolvimento e atualiza o navegador automaticamente quando os arquivos são alterados.

## 2. Entender a estrutura inicial

Os arquivos mais importantes são:

```text
budget-manager-estudo/
├── index.html
├── package.json
└── src/
    ├── App.jsx
    ├── main.jsx
    └── index.css
```

- `index.html` é a página HTML que recebe a aplicação.
- `main.jsx` é o ponto de entrada do React.
- `App.jsx` é o componente principal.
- `package.json` registra dependências e comandos.

Comece com um `App.jsx` simples:

```jsx
function App() {
  return (
    <main>
      <h1>Gerenciador de orçamento</h1>
    </main>
  )
}

export default App
```

## 3. Criar a tabela

Crie `src/components/BudgetTable.jsx`:

```jsx
function BudgetTable() {
  return (
    <table>
      <thead>
        <tr>
          <th>Categoria</th>
          <th>Quantidade</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Alimentação</td>
          <td>500</td>
        </tr>
      </tbody>
    </table>
  )
}

export default BudgetTable
```

Depois, importe o componente no `App.jsx`:

```jsx
import BudgetTable from './components/BudgetTable'

function App() {
  return (
    <main>
      <h1>Gerenciador de orçamento</h1>
      <BudgetTable />
    </main>
  )
}

export default App
```

Neste momento, o fluxo é:

```text
App
└── BudgetTable
    └── tabela HTML
```

## 4. Usar estado para armazenar os dados

Dados que mudam durante o uso da aplicação devem ficar em estado React:

```jsx
import { useState } from 'react'
import BudgetTable from './components/BudgetTable'

function App() {
  const [budgetData, setBudgetData] = useState([
    { categoria: 'Alimentação', quantidade: 500 },
    { categoria: 'Transporte', quantidade: 200 },
  ])

  return (
    <main>
      <h1>Gerenciador de orçamento</h1>
      <BudgetTable budgetData={budgetData} />
    </main>
  )
}

export default App
```

A tabela recebe os dados por meio de uma prop:

```jsx
function BudgetTable({ budgetData }) {
  return (
    <table>
      <tbody>
        {budgetData.map((item) => (
          <tr key={item.categoria}>
            <td>{item.categoria}</td>
            <td>{item.quantidade}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default BudgetTable
```

## 5. Criar o formulário

Crie `src/components/BudgetForm.jsx`:

```jsx
import { useState } from 'react'

function BudgetForm({ onAdd }) {
  const [categoria, setCategoria] = useState('')
  const [quantidade, setQuantidade] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    onAdd({
      categoria,
      quantidade: Number(quantidade),
    })

    setCategoria('')
    setQuantidade('')
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={categoria}
        onChange={(event) => setCategoria(event.target.value)}
        placeholder="Categoria"
      />

      <input
        type="number"
        value={quantidade}
        onChange={(event) => setQuantidade(event.target.value)}
        placeholder="Quantidade"
      />

      <button type="submit">Adicionar linha</button>
    </form>
  )
}

export default BudgetForm
```

No `App.jsx`, crie a função que adiciona uma linha:

```jsx
function addRow(row) {
  setBudgetData((currentData) => [...currentData, row])
}
```

Depois renderize:

```jsx
<BudgetForm onAdd={addRow} />
```

O operador `...currentData` preserva as linhas existentes e adiciona a nova linha ao final.

## 6. Implementar a remoção

No `App.jsx`:

```jsx
function removeRow(indexToRemove) {
  setBudgetData((currentData) =>
    currentData.filter((_, index) => index !== indexToRemove),
  )
}
```

Na tabela:

```jsx
function BudgetTable({ budgetData, onRemove }) {
  return (
    <table>
      <tbody>
        {budgetData.map((item, index) => (
          <tr key={`${item.categoria}-${index}`}>
            <td>{item.categoria}</td>
            <td>{item.quantidade}</td>
            <td>
              <button onClick={() => onRemove(index)}>
                Remover linha
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default BudgetTable
```
## 7. Criar o painel de estatísticas 

Crie `src/components/BudgetStatsDashboard.jsx`:

```jsx
function BudgetStatsDashboard({ budgetData }) {
  const total = budgetData.reduce(
    (sum, item) => sum + item.quantidade,
    0,
  )

  return (
    <section>
      <h2>Resumo</h2>
      <p>Total: R$ {total.toFixed(2)}</p>
    </section>
  )
}

export default BudgetStatsDashboard
```

Depois evolua o componente para separar:

- receitas;
- gastos;
- saldo restante;
- percentual utilizado.

(começar aqui)
## 8. Adicionar filtro por mês

No `App.jsx`, mantenha o mês selecionado em estado:

```jsx
const [period, setPeriod] = useState('')
```

Filtre os dados antes de enviá-los para os componentes:

```jsx
const visibleData = period
  ? budgetData.filter((row) => row.data.startsWith(period))
  : budgetData
```

No formulário ou cabeçalho, use:

```jsx
<input
  type="month"
  value={period}
  onChange={(event) => setPeriod(event.target.value)}
/>
```

## 9. Entender a camada de API

O arquivo atual [src/services/budgetApi.js](./src/services/budgetApi.js) concentra a persistência dos dados. Ele possui três operações principais:

- `loadBudgetData()` carrega o orçamento;
- `addRowToSheets()` adiciona uma linha;
- `removeRowFromSheets()` remove uma linha.

O comportamento é:

```text
VITE_SHEETS2API_URL definida
└── usa Sheets2API
    ├── GET para carregar
    ├── POST para adicionar
    └── DELETE para remover

VITE_SHEETS2API_URL ausente
└── usa localStorage
```

Para configurar uma API, crie `.env` na raiz:

```env
VITE_SHEETS2API_URL=https://api.sheet2api.com/v1/...
```

Sem essa variável, o projeto continua funcionando localmente com dados de demonstração e `localStorage`.

## 10. Adicionar estilos

Faça a aplicação funcionar primeiro. Depois crie `src/styles.css` e importe-o no `main.jsx`:

```jsx
import './styles.css'
```

Uma ordem prática para estilizar é:

1. layout geral;
2. sidebar;
3. cards de estatísticas;
4. formulário;
5. tabela;
6. responsividade para celular.

## 11. Ordem recomendada de estudo

Reconstrua nesta sequência:

1. projeto Vite vazio;
2. componente `App`;
3. tabela estática;
4. tabela com `budgetData`;
5. formulário;
6. adição de linhas;
7. remoção de linhas;
8. estatísticas;
9. filtro por mês;
10. `localStorage`;
11. integração com Sheets2API;
12. estilização completa.

Após cada etapa, verifique a aplicação com:

```powershell
npm run dev
```

Ao terminar uma etapa importante, valide o build:

```powershell
npm run build
```

O objetivo é entender a responsabilidade de cada parte:

```text
App
├── mantém o estado
├── coordena as operações
├── filtra os dados
└── distribui props

BudgetForm
└── coleta novos dados

BudgetTable
└── exibe e remove dados

BudgetStatsDashboard
└── calcula e apresenta indicadores

budgetApi
└── encapsula a persistência
```
