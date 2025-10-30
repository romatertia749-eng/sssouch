import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { setup } from 'twind'
import presetTailwind from '@twind/preset-tailwind'
import 'twind/shim'

setup({ presets: [presetTailwind()] })
import App from './App.jsx'

console.log('main: before render')
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
console.log('main: after render')
