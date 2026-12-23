import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { PortfolioScreen } from './features/portfolio/screens/PortfolioScreen'

export const render = () => renderToString(<StrictMode><PortfolioScreen /></StrictMode>)
