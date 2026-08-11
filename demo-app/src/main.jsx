import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import TechScene from './TechScene.jsx'
import './demo.css'

const patientRoot = document.getElementById('patient-demo-root')
if (patientRoot) {
  createRoot(patientRoot).render(
    <StrictMode>
      <App />
    </StrictMode>
  )
}

const techRoot = document.getElementById('tech-demo-root')
if (techRoot) {
  createRoot(techRoot).render(
    <StrictMode>
      <TechScene />
    </StrictMode>
  )
}
