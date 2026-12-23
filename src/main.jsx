import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource-variable/manrope/wght.css'
import '@fontsource/dm-mono/latin-400.css'
import '@fontsource/dm-mono/latin-500.css'
import { PortfolioScreen } from './features/portfolio/screens/PortfolioScreen'
import './shared/styles/global.css'

const root = document.getElementById('root')
const app = <StrictMode><PortfolioScreen /></StrictMode>

if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
