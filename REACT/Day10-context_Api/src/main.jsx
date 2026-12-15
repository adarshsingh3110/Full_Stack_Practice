import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import TestComponents from './TestComponents.jsx'
import { ContextProvider } from './Context/MyContext.jsx'
import { MyshopContextProvider } from './Context/MyWebsite.jsx'

createRoot(document.getElementById('root')).render(
   <MyshopContextProvider>
    <App />
   </MyshopContextProvider>
)
