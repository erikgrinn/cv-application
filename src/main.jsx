import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/index.css'
import HeaderContact from './components/HeaderContact'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HeaderContact />
  </StrictMode>,
)
