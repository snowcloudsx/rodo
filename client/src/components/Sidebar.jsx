import { useNavigate, useLocation } from "react-router-dom";
import { supabase } from "../SupabaseClient";

import DashboardRoundedIcon from "@mui/icons-material/DashboardRounded";
import SettingsRoundedIcon from "@mui/icons-material/SettingsRounded";
import AccountCircleRoundedIcon from "@mui/icons-material/AccountCircleRounded";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";

export default function Sidebar() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const logout = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  const navItems = [
    { label: "Dashboard", icon: <DashboardRoundedIcon className="nav-icon" />, path: "/dashboard" },
    // add later: { label: "Tasks", ... path: "/tasks" }
    { label: "Settings", icon: <SettingsRoundedIcon className="nav-icon" />, path: "/settings" },
    { label: "Profile", icon: <AccountCircleRoundedIcon className="nav-icon" />, path: "/profile" },
  ];

  return (
    <aside className="sidenav">
      <div className="logo">
        <span className="logo-icon">⚛️</span>
        <span className="logo-text">Covalent</span>
      </div>

      <nav className="nav">
        {navItems.map((item) => (
          <button
            key={item.label}
            className={
              "nav-item" + (pathname.startsWith(item.path) ? " active" : "")
            }
            onClick={() => navigate(item.path)}
          >
            {item.icon}
            <span className="nav-label">{item.label}</span>
          </button>
        ))}
      </nav>

      <button className="nav-item logout" onClick={logout}>
        <LogoutRoundedIcon className="nav-icon" />
        <span className="nav-label">Logout</span>
      </button>
    </aside>
  );
}
