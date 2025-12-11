import { useEffect, useState } from "react";
import { supabase } from "../SupabaseClient";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";

export default function Settings() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (!data?.user) navigate("/");
      else setUser(data.user);
    });
  }, []);

  const deleteAccount = async () => {
    const confirmDelete = confirm(
      "Are you absolutely sure? This PERMANENTLY deletes your account and all data."
    );
    if (!confirmDelete) return;

    const { error } = await supabase.rpc("delete_current_user");

    if (error) {
      alert("Error deleting account: " + error.message);
      return;
    }

    await supabase.auth.signOut();
    navigate("/");
  };

  return (
    <div className="layout">
      <Sidebar />

      <main className="settings-main">
        <h1>Settings</h1>
        <p className="subtext">Manage your Covalent preferences.</p>

        <div className="card">
          <h2>Account</h2>
          <p>Email: <b>{user?.email}</b></p>
        </div>

        <div className="card">
          <h2>Appearance</h2>
          <div className="toggle-row">
            <span>Dark Mode</span>
            <input type="checkbox" defaultChecked />
          </div>
        </div>

        <div className="card danger">
          <h2>Danger Zone</h2>
          <p>This will permanently delete your account and all associated data.</p>
          <button className="delete-btn" onClick={deleteAccount}>
            Delete Account
          </button>
        </div>
      </main>

      <style>{`
        .settings-main {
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

        .card {
          background: #16161c;
          border: 1px solid #2b2b34;
          border-radius: 16px;
          padding: 24px;
          margin-bottom: 28px;
        }

        .card h2 {
          margin-bottom: 12px;
        }

        .toggle-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        input[type="checkbox"] {
          width: 22px;
          height: 22px;
          cursor: pointer;
        }

        .card.danger {
          border-color: #ff4b4b;
        }

        .delete-btn {
          margin-top: 12px;
          padding: 12px 16px;
          border-radius: 8px;
          background: #ff4b4b;
          color: white;
          border: none;
          cursor: pointer;
          font-size: 15px;
        }

        .delete-btn:hover {
          background: #e04444;
        }
      `}</style>
    </div>
  );
}
