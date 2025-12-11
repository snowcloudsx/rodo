import { useNavigate } from "react-router-dom";
import "../assets/css/auth.css";

export default function NavTiles() {
  const navigate = useNavigate();

  const tiles = [
    { title: "Tasks", desc: "View and manage all assignments.", route: "/tasks" },
    { title: "Schedule", desc: "Your daily and weekly class layout.", route: "/schedule" },
    { title: "Notes", desc: "Organize ideas, reminders, and plans.", route: "/notes" },
    { title: "Tools", desc: "Productivity utilities made for students.", route: "/tools" }
  ];

  return (
    <div className="nav-tiles">
      {tiles.map((t, i) => (
        <div
          className="tile"
          key={i}
          style={{ animationDelay: `${0.5 + i * 0.05}s` }}
        >
          <h2>{t.title}</h2>
          <p>{t.desc}</p>
          <button onClick={() => navigate(t.route)}>Open</button>
        </div>
      ))}
    </div>
  );
}
