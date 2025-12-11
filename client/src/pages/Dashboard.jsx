import { useEffect, useState } from "react";
import { supabase } from "../SupabaseClient";
import { useNavigate } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import TopRow from "../components/TopRow";
import Shortcuts from "../components/Shortcuts";
import NavTiles from "../components/NavTiles";

import { fetchTaskStats, fetchFocusTask } from "../lib/tasksApi";
import { fetchShortcuts } from "../lib/ShortcutsApi";

import "../assets/css/dashboard.css";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({ dueToday: 0, overdue: 0, upcoming: 0 });
  const [focusTask, setFocusTask] = useState(null);
  const [shortcuts, setShortcuts] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      const { data } = await supabase.auth.getUser();
      if (!data?.user) {
        navigate("/");
        return;
      }
      setUser(data.user);

      try {
        const [s, f, sc] = await Promise.all([
          fetchTaskStats(data.user.id),
          fetchFocusTask(data.user.id),
          fetchShortcuts(data.user.id),
        ]);
        setStats(s);
        setFocusTask(f);
        setShortcuts(sc);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    })();
  }, [navigate]);

  return (
    <div className="layout">
      <Sidebar />

      <main className="main">
        <div className="header-wash" />

        <h1 className="title">
          Welcome back{user ? `, ${user.email.split("@")[0]}` : ""}
        </h1>
        <p className="sub">Your day at a glance.</p>

        <TopRow stats={stats} focusTask={focusTask} loading={loading} />
        <Shortcuts shortcuts={shortcuts} />
        <NavTiles />
      </main>
    </div>
  );
}
