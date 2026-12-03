import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { DEFAULT_THEME, applyTheme, trackInputModality } from '../src/index.ts'
import { Page } from './Page.tsx'
import './playground.css'

applyTheme(DEFAULT_THEME)
trackInputModality()

const root = document.getElementById('root')
if (!root) throw new Error('Missing #root')
createRoot(root).render(
  <StrictMode>
    <Page />
  </StrictMode>,
)
