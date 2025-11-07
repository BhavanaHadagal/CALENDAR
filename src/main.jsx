import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import CalenderContextProvider from './context/CalenderContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
      <CalenderContextProvider>
         <App />
      </CalenderContextProvider>
  </StrictMode>,
)
