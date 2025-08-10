import { useState } from 'react'
import './App.css'
import Counter from './components/Counter'
import ToggleButton from './components/ToggleButton'
import NameForm from './components/NameForm'
import CounterWithEffect from './components/CounterWithEffect'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <h1>Formulario de nombre</h1>
            <CounterWithEffect/>
</>
  )
}

export default App
