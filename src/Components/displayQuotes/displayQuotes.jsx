import React from 'react'
import './displayQuotes.css'

function displayQuotes({quote, author}) {
  return (
    <div className='displayQuotes'>
        <div className="quote">
            <h3>{quote}</h3>
        </div>
        <p>- {author}</p>
    </div>
  )
}

export default displayQuotes