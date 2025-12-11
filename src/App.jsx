import { useEffect, useState } from 'react'
import './App.css'
import Quotes from './Components/displayQuotes/displayQuotes.jsx'

function App() {
  const [quotes, setQuotes] = useState([])
  useEffect(()=>{
    fetch("https://dummyjson.com/quotes")
    .then(res => res.json())
    .then(data => setQuotes(data.quotes))
  },[])

  return (
    <div className="app">
      <h1>Quotes</h1>
      {
        quotes.slice(0, 10).map((item, index) => {
          return(
          <Quotes key={index} quote={item.quote} author={item.author}/>
          )
        })
      }
    </div>
  )
}

export default App
