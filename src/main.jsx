import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, HashRouter } from 'react-router-dom'
import "bootstrap/dist/css/bootstrap.min.css"
import "@popperjs/core/dist/umd/popper.min.js"
import "bootstrap/dist/js/bootstrap.min.js"
import "bootstrap-icons/font/bootstrap-icons.css"
import "@fortawesome/fontawesome-free/css/all.min.css"
import "./index.css"
import App from './App.jsx'
import CartProvider from "./Context/ProductContext.jsx";
import {AuthProvider} from './Context/AuthContext.jsx'
import { startDemoServer } from './demo/demoServer.js'

const isDemo = import.meta.env.MODE === 'demo'
if (isDemo) startDemoServer()

// GitHub Pages can't open routes like /cart directly, so the demo uses /#/cart
const Router = isDemo ? HashRouter : BrowserRouter

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router>
      <AuthProvider>
        <CartProvider>
          <App />
        </CartProvider>
      </AuthProvider>
    </Router>
  </StrictMode>
)