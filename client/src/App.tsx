import { Outlet, Link } from "react-router-dom"

const App = () => {
  return (
    <>
    <nav>
      <Link to="/register">Register</Link> | <Link to="/profile">Profile</Link>
    </nav>
    <Outlet />
    </>
  )
}

export default App