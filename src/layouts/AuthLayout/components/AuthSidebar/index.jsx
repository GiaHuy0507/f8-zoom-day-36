import { NavLink } from "react-router-dom";

function AuthSidebar() {
  return (
    <nav aria-label="Account navigation">
      <NavLink to="/login">Login</NavLink>
      <NavLink to="/register">Register</NavLink>
    </nav>
  );
}

export default AuthSidebar;