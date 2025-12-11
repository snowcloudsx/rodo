import { useEffect, useState } from "react";
import { supabase } from "../SupabaseClient";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [displayName, setDisplayName] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (!data?.user) {
        navigate("/");
        return;
      }
      setUser(data.user);
      setDisplayName(data.user.user_metadata?.displayName || "");
    });
  }, []);

  const saveProfile = async () => {
    if (!user) return;

    setLoading(true);
    setMsg("");

    const { data, error } = await supabase.auth.updateUser({
      data: { displayName },
    });

    setLoading(false);

    if (error) {
      setMsg(error.message);
      return;
    }

    setMsg("Profile updated!");
    setUser(data.user);
  };

  return (
    <div className="layout">
      <Sidebar />

      <main className="profile-main">
        <h1>Profile</h1>
        <p className="subtext">Manage your personal information.</p>

        <div className="card profile-card">
          <div className="avatar">
            {displayName ? displayName[0].toUpperCase() : user?.email?.[0].toUpperCase()}
          </div>

          <div className="info">
            <label>Display Name</label>
            <input 
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="Your name"
            />

            <label>Email</label>
            <input value={user?.email || ""} readOnly />

            <button className="save-btn" onClick={saveProfile} disabled={loading}>
              {loading ? "Saving..." : "Save Changes"}
            </button>

            {msg && <p className="msg">{msg}</p>}
          </div>
        </div>
      </main>

      <style>{`
        .profile-main {
          flex: 1;
          padding: 40px 60px;
          color: white;
        }

        h1 {
          font-size: 34px;
          margin-bottom: 6px;
        }

        .subtext {
          color: #9d9daa;
          margin-bottom: 30px;
        }

        .profile-card {
          display: flex;
          background: #16161c;
          border: 1px solid #2b2b34;
          border-radius: 16px;
          padding: 28px;
          gap: 30px;
          align-items: center;
        }

        .avatar {
          width: 90px;
          height: 90px;
          background: #1d1d24;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 36px;
          font-weight: bold;
          color: #4c8bf5;
        }

        .info {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        label {
          font-size: 14px;
          color: #c8c8d0;
        }

        input {
          background: #111118;
          border: 1px solid #2b2b34;
          padding: 10px 12px;
          border-radius: 8px;
          color: white;
          font-size: 15px;
        }

        .save-btn {
          margin-top: 10px;
          padding: 12px 16px;
          background: #4c8bf5;
          color: white;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          font-size: 15px;
        }

        .save-btn:hover {
          background: #3a72d5;
        }

        .msg {
          margin-top: 10px;
          color: #4c8bf5;
        }
      `}</style>
    </div>
  );
}
