import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import Profile from './pages/Profile.tsx'
import Register from './pages/register.tsx'
import MyProfile from './pages/MyProfile.tsx'
import Dashboard from './pages/dashboard.tsx'

const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <App />,
      children: [
        {
          path: 'profile',
          element: <Profile />
        },
        {
          path: 'register',
          element: <Register />
        },
        {
          path: 'profile/myprofile',
          element: <MyProfile />
        },
        {
          path: 'profile/dashboard',
          element: <Dashboard />
        }
      ]
    }
  ]
)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
