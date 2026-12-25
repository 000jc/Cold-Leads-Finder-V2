import { useState } from 'react'
import Header from './Header.jsx'
import Body from './Body.jsx'
import Footer from './Footer.jsx'

function App() {
  return (
    <div className="bg-slate-50 min-h-screen flex flex-col">
      <Header/>
      <Body/>
      <Footer/>
    </div>
  )
}

export default App
