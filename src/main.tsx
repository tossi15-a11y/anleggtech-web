import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// Alle sider er forhåndsrendret (scripts/forhandsrender.mjs). Da tar React over den ferdige
// HTML-en i stedet for å tegne siden på nytt. Under `npm run dev` er #root tom.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
