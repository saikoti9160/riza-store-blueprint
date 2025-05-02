
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import './styles/sidebar.css'

// Add a global style to prevent horizontal overflow
const style = document.createElement('style')
style.textContent = `
  body, html {
    max-width: 100%;
    overflow-x: hidden;
  }
`
document.head.appendChild(style)

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
