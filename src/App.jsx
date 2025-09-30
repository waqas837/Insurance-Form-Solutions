import React, { useState } from 'react'
import LandingPage from './pages/LandingPage'
import FormPage from './pages/FormPage'
import './App.css'

const App = () => {
  const [currentPage, setCurrentPage] = useState('landing')

  const handleNavigateToForm = () => {
    setCurrentPage('form')
  }

  const handleBackToLanding = () => {
    setCurrentPage('landing')
  }

  return (
    <div className="App">
      {currentPage === 'landing' ? (
        <LandingPage onNavigateToForm={handleNavigateToForm} />
      ) : (
        <FormPage onBack={handleBackToLanding} />
      )}
    </div>
  )
}

export default App