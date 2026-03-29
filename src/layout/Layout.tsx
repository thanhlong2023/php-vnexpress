import { NavLink, Outlet } from "react-router";




export default function Layout() {
  return (
    <div> 
      <ul>
        <li><NavLink to="/">Home</NavLink></li>
        <li><NavLink to="/vnexpress">Vn Express</NavLink></li>
      </ul>
      <Outlet />
    </div>
  )
}

