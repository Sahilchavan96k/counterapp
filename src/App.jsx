import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Counter from './Counter.jsx'
import Data  from './Props/Data.jsx'

function App() {
  const [count, setCount] = useState(0)
function increment(num){
        setCount(count+num);
        

    }
  return (
    <>
      
       <h1>{count}</h1>
      <Counter value={1} increment={increment}/>
      <Counter value={5} increment={increment}/>
      <Counter value={10} increment={increment}/>
      {/* <Data/> */}
    </>
  )
}

export default App
