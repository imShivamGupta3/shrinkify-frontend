import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import { getApps } from './utils/helper'
import LandingPage from './Components/LandingPage'
import AboutPage from './Components/AboutPage'
import RegisterPage from './Components/RegisterPage'
import { Toaster } from 'react-hot-toast'
import Login from './Components/Login'
import DashboardLayout from './DashBoard/DashboardLayout'

function App() {

  const CurrentApp = getApps();


  return (
    <>
      <BrowserRouter>
          <CurrentApp/>
      </BrowserRouter>
    </>
  )
}

export default App
