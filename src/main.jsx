import React from 'react'
import ReactDOM from 'react-dom/client'
import '@fortawesome/fontawesome-free/css/all.min.css'
import './styles/theme.css'
import './styles/z-layout.css'
import './styles/cyberpunk.css'
import { Analytics } from '@vercel/analytics/react'
import App from './app/App.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
    <Analytics />
  </React.StrictMode>
)
