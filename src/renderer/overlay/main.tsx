import { createRoot } from 'react-dom/client'
import '@fontsource-variable/roboto-flex/wdth.css'
import '../styles.css'
import './overlay.css'
import { Overlay } from './Overlay'

createRoot(document.getElementById('root')!).render(<Overlay />)
