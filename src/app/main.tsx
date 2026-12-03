import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { BrowserRouter } from 'react-router-dom'
import { createApi } from '../shared/api/client'
import { getWebApp } from '../shared/telegram/webApp'
import { App } from './App'
import { createAppStore } from './store'
import './styles.css'

const root = document.getElementById('root')
if (!root) throw new Error('Missing app root')
const webApp = getWebApp()
const { api, demo } = createApi(webApp?.initData ?? '')
const store = createAppStore(api)
const base = import.meta.env.BASE_URL
const { pathname, search, hash } = window.location
if ((pathname === base || pathname === base.slice(0, -1)) && /^#\/(?![/\\])/.test(hash)) {
  const legacy = new URL(`${base}${hash.slice(2)}`, window.location.origin)
  if (legacy.pathname.startsWith(base)) {
    const query = new URLSearchParams(search)
    legacy.searchParams.forEach((value, key) => query.set(key, value))
    legacy.search = query.toString()
    window.history.replaceState(window.history.state, '', legacy)
  }
}
createRoot(root).render(<Provider store={store}><BrowserRouter basename={base}><App webApp={webApp} demo={demo} /></BrowserRouter></Provider>)
