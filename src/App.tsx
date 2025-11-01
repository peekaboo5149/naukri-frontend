import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import {
  Navigate,
  Route,
  BrowserRouter as Router,
  Routes,
} from 'react-router-dom'
import { Toaster } from 'sonner'
import { LOGIN_ROUTE } from './pages/auth/path'
import { routes as authRoutes } from './pages/auth/router'

gsap.registerPlugin(useGSAP)

const App = () => {
  return (
    <>
      <Router>
        <Routes>
          {/* Auth Routes */}
          {authRoutes.map(({ path, element }) => (
            <Route key={path} path={path} element={element} />
          ))}

          {/* Default */}
          <Route path='*' element={<Navigate to={LOGIN_ROUTE} replace />} />
        </Routes>
      </Router>
      <Toaster position='top-right' richColors expand />
    </>
  )
}

export default App
