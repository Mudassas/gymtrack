import { NavLink, Outlet } from "react-router-dom";

const MainLayout = () => {
  return (
    <div>
      <header className="navbar">
        <span className="logo">GymTrack</span>
        <nav>
          <NavLink to="/" end>Dashboard</NavLink>
          <NavLink to="/members" end>Members</NavLink>
          <NavLink to="/members/new">Add Member</NavLink>
        </nav>
      </header>

      {/* Outlet = the current page goes here */}
      <main className="container">
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;
