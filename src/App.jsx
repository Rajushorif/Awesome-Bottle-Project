import { Suspense } from 'react'
import './App.css'
import Bottles from './components/Bottles.jsx'

function App() {
//  const bottles = [
//   {id: 1, name: 'Pink Nike Bottle', price: 250, color: 'pink'},
//   {id: 2, name: 'Blue Nike Bottle', price: 300, color: 'blue'},
//   {id: 3, name: 'Green Nike Bottle', price: 350, color: 'green'},
//   {id: 4, name: 'Yellow Nike Bottle', price: 400, color: 'yellow'},
//   {id: 5, name: 'Black Nike Bottle', price: 450, color: 'black'},
//  ]

  return (
    <>
     <h1>Buy Awesome Water Bottle</h1>
      <Suspense fallback={<h3>Bottles are loading.....</h3>}>
        <Bottles />
      </Suspense>
    </>
  )
}

export default App
