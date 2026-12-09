import { StrictMode } from 'react'
import { BrowserRouter } from 'react-router'
import { createRoot } from 'react-dom/client'
import { applyTextApperance, loadSettings } from './utils/Daugdaug/settings.js'
import './index.css'
import App from './App.jsx'

applyTextApperance(loadSettings())

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <App />
    </BrowserRouter>
  </StrictMode>,
)
