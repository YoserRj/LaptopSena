import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Leccion } from './Lecciones/02-primer-componente/Leccion.jsx'
import { Nueva } from './Lecciones/02-primer-componente/Leccion.jsx'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Leccion/><Nueva/>
  </StrictMode>,
)
