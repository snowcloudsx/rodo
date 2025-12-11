export default function TopRow({ stats, focusTask, loading }) {
  const { dueToday, overdue, upcoming } = stats ?? {};

  return (
    <div className="top-row">
      {/* Today stats */}
      <div className="card stats-box" style={{ animationDelay: ".2s" }}>
        <h3>Today</h3>

        {loading ? (
          <p>Loading…</p>
        ) : (
          <>
            <div className="stat">
              <span>{dueToday}</span> Due today
            </div>
            <div className="stat">
              <span style={{ color: "#ff5252" }}>{overdue}</span> Overdue
            </div>
            <div className="stat">
              <span>{upcoming}</span> Upcoming
            </div>
          </>
        )}
      </div>

      {/* Focus task */}
      <div className="card spotlight" style={{ animationDelay: ".3s" }}>
        <h3>Focus Task</h3>
        {loading ? (
          <p>Loading…</p>
        ) : focusTask ? (
          <>
            <div className="spot-title">{focusTask.title}</div>
            <div className="spot-meta">
              {focusTask.subject ? `${focusTask.subject} · ` : ""}
              {focusTask.priority && focusTask.priority !== "medium"
                ? `${focusTask.priority[0].toUpperCase() + focusTask.priority.slice(1)} priority · `
                : ""}
              {focusTask.due_date ? `Due ${focusTask.due_date}` : "No due date"}
            </div>
          </>
        ) : (
          <p>No upcoming tasks. Nice.</p>
        )}
      </div>

      {/* Quick tools */}
      <div className="card tools" style={{ animationDelay: ".4s" }}>
        <h3>Quick Tools</h3>
        <div className="tool-btn">Pomodoro Timer</div>
        <div className="tool-btn">Grade Calculator</div>
        <div className="tool-btn">Notes</div>
        <div className="tool-btn">Schedule</div>
      </div>
    </div>
  );
}
