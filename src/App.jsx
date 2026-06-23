import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const [lista, setLista] = useState([])
  const [numero, setNumero] = useState(null)
  const [porcone, setPorcone] = useState("Premi sul tasto per generarne uno")

  async function getPorcone() {
    if (lista.length === 0) {
      const url = "https://baololabs.github.io/lista.json"
      try {
        const response = await fetch(url)
        if (!response.ok) {
          throw new Error(`Response status: ${response.status}`)
        }

        const result = await response.json()
        const numero = Math.floor(Math.random() * result.length)
        setLista(result)
        setNumero(numero)
        setPorcone(result[numero])
      } catch (error) {
        console.error(error.message)
      }
    } else {
      const numero = Math.floor(Math.random() * lista.length)
      setNumero(numero)
      setPorcone(lista[numero])
    }

    // console.log(lista)
  }

  return (
    <>
      <div className="card bg-base-200 rounded-lg shadow-md p-8 m-4 gap-4 flex flex-col items-center">
        <div>
          <h1 className="text-3xl font-bold">Sito di Baolo</h1>
        </div>
        <p className="text-center">
          Benvenuto nel sito di Baolo, qui puoi estrarre un porcone casuale cliccando il pulsante sottostante.
        </p>
        <button
          type="button"
          className="btn btn-primary"
          onClick={getPorcone}
        >
          Estrai un porcone
        </button>
        <h1 className="text-2xl font-semibold mt-4">
          {porcone}
        </h1>
      </div>

    </>
  )
}

export default App
