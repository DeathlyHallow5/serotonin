import { createRoot } from 'react-dom/client'
import '@fontsource-variable/roboto-flex/wdth.css'
import '../styles.css'
import '../dashboard/dashboard.css'
import { App } from '../dashboard/App'
import { km } from '../lib/api'

// The app draws its own title strip on Windows only; see createDashboard.
if (km.platform === 'win32') document.documentElement.dataset.bar = ''

createRoot(document.getElementById('root')!).render(<App />)
