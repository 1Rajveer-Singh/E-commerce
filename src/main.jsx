import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Disable StrictMode in development to prevent double renders
const isDevelopment = import.meta.env.DEV;

createRoot(document.getElementById('root')).render(
  isDevelopment ? <App /> : <App />
)
