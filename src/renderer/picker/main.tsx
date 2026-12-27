import { createRoot } from 'react-dom/client'
import '@fontsource-variable/roboto-flex/wdth.css'
import '../styles.css'
import './picker.css'
import { Picker } from './Picker'

createRoot(document.getElementById('root')!).render(<Picker />)
