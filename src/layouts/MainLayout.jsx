import { NavLink, Outlet } from "react-router-dom";

// Small line icons drawn with SVG (no extra library needed)
const iconProps = {
  width: 18,
  height: 18,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

const DumbbellIcon = () => (
  <svg {...iconProps} width={22} height={22}>
    <path d="M6.5 6.5v11M17.5 6.5v11M3 9v6M21 9v6M6.5 12h11" />
  </svg>
);

const DashboardIcon = () => (
  <svg {...iconProps}>
    <rect x="3" y="3" width="7" height="7" />
    <rect x="14" y="3" width="7" height="7" />
    <rect x="14" y="14" width="7" height="7" />
    <rect x="3" y="14" width="7" height="7" />
  </svg>
);

const MembersIcon = () => (
  <svg {...iconProps}>
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

const AddIcon = () => (
  <svg {...iconProps}>
    <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="8.5" cy="7" r="4" />
    <line x1="20" y1="8" x2="20" y2="14" />
    <line x1="23" y1="11" x2="17" y2="11" />
  </svg>
);

// Today's date for the top bar, e.g. "Wednesday 9 December 2026"
const todayText = new Date().toLocaleDateString("en-GB", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});

const MainLayout = () => {
  return (
    <div className="app">
      {/* Left sidebar with the logo and the menu */}
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-icon"><DumbbellIcon /></span>
          <span className="brand-name">GymTrack</span>
        </div>

        {/* NavLink adds the "active" class to the current page's link */}
        <nav className="side-nav">
          <NavLink to="/" end>
            <DashboardIcon /> <span>Dashboard</span>
          </NavLink>
          <NavLink to="/members" end>
            <MembersIcon /> <span>Members</span>
          </NavLink>
          <NavLink to="/members/new">
            <AddIcon /> <span>Add Member</span>
          </NavLink>
        </nav>

        <p className="sidebar-footer">Membership &amp; payments</p>
      </aside>

      {/* Right side: top bar + the current page */}
      <div className="main">
        <header className="topbar">
          <span className="topbar-date">{todayText}</span>
        </header>
        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
