import React from 'react'
import ReactDOM from 'react-dom/client'
import { Provider } from 'react-redux'
import { store } from './app/store'
import App from './App'
import 'react-toastify/dist/ReactToastify.css'
import './shared/styles/global.css'

/**
 * main.jsx - entry point of the React application.
 *
 * Provider wraps App so any component can access Redux store.
 * StrictMode helps catch bugs during development.
 */
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
)
