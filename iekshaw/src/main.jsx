import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import Home from './pages/Home.jsx'
import AboutUs from './pages/AboutUs.jsx'
import TurboServices from './pages/TurboServices.jsx'
import ITServices from './pages/ITServices.jsx'
import TrainingAcademy from './pages/TrainingAcademy.jsx'
import SCM from './pages/SCM.jsx'
import Manufacturing from './pages/Manufacturing.jsx'
import Contact from './pages/Contact.jsx'

const router = createBrowserRouter([
  {
    element: <App />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/about', element: <AboutUs /> },
      { path: '/turbo-services', element: <TurboServices /> },
      { path: '/it-services', element: <ITServices /> },
      { path: '/training-academy', element: <TrainingAcademy /> },
      { path: '/scm', element: <SCM /> },
      { path: '/manufacturing', element: <Manufacturing /> },
      { path: '/contact', element: <Contact /> },
    ],
  },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
