import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './styles/base.css'
import './styles/sections.css'
import './styles/product.css'
import './styles/pages.css'

// Vite injects BASE_URL ('/' in dev, '/zen-barefoot/' on GitHub Pages) —
// the router must share the same base for deep links to resolve.
const basename = import.meta.env.BASE_URL.replace(/\/$/, '')

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter basename={basename}>
      <App />
    </BrowserRouter>
  </React.StrictMode>
)
