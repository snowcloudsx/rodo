import { useState } from "react";
import "../assets/css/shortcuts.css";


export default function Shortcuts() {
  const [items, setItems] = useState([
    { icon: "https://www.gstatic.com/classroom/favicon.ico", label: "Classroom", url: "https://classroom.google.com" },
    { icon: "https://canvas.instructure.com/favicon.ico", label: "Canvas", url: "https://canvas.instructure.com" },
    { icon: "https://mail.google.com/favicon.ico", label: "Email", url: "https://mail.google.com" },
    { icon: "https://ssl.gstatic.com/docs/documents/images/kix-favicon7.ico", label: "Docs", url: "https://docs.google.com" },
    { icon: "https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg", label: "ChatGPT", url: "https://chat.openai.com" },
  ]);

  const [popupOpen, setPopupOpen] = useState(false);
  const [newItem, setNewItem] = useState({ label: "", url: "", icon: "" });

  const [draggingIndex, setDraggingIndex] = useState(null);
  const [shiftHeld, setShiftHeld] = useState(false);

  // Detect SHIFT key
  document.onkeydown = (e) => setShiftHeld(e.shiftKey);
  document.onkeyup = (e) => setShiftHeld(e.shiftKey);

  const addItem = () => {
    if (!newItem.label || !newItem.url) return;
    setItems([...items, newItem]);
    setNewItem({ label: "", url: "", icon: "" });
    setPopupOpen(false);
  };

  const startDrag = (index) => {
    if (!shiftHeld) return;
    setDraggingIndex(index);
  };

  const dragEnter = (index) => {
    if (draggingIndex === null || draggingIndex === index) return;

    const newOrder = [...items];
    const dragged = newOrder.splice(draggingIndex, 1)[0];
    newOrder.splice(index, 0, dragged);

    setItems(newOrder);
    setDraggingIndex(index);
  };

  const stopDrag = () => {
    setDraggingIndex(null);
  };

  const deleteItem = (index) => {
    const newArr = items.filter((_, i) => i !== index);
    setItems(newArr);
  };

  return (
    <>
      {/* POPUP */}
      {popupOpen && (
        <div className="popup-overlay" onClick={() => setPopupOpen(false)}>
          <div className="popup" onClick={(e) => e.stopPropagation()}>
            <h2>Add Shortcut</h2>

            <input
              placeholder="Name"
              value={newItem.label}
              onChange={(e) => setNewItem({ ...newItem, label: e.target.value })}
            />

            <input
              placeholder="URL"
              value={newItem.url}
              onChange={(e) => setNewItem({ ...newItem, url: e.target.value })}
            />

            <input
              placeholder="Icon URL (optional)"
              value={newItem.icon}
              onChange={(e) => setNewItem({ ...newItem, icon: e.target.value })}
            />

            <button onClick={addItem}>Add</button>
          </div>
        </div>
      )}

      {/* DOCK */}
      <div className="shortcut-dock">
        {items.map((item, i) => (
          <div
            key={i}
            className="shortcut-bubble"
            draggable={shiftHeld}
            onDragStart={() => startDrag(i)}
            onDragEnter={() => dragEnter(i)}
            onDragEnd={stopDrag}
            title={item.label}
            onClick={() => !shiftHeld && window.open(item.url, "_blank")}
          >
            {/* DELETE BUTTON WHEN SHIFT IS HELD */}
            {shiftHeld && (
              <div className="delete-x" onClick={(e) => { e.stopPropagation(); deleteItem(i); }}>
                ×
              </div>
            )}

            <img src={item.icon} alt={item.label} />
          </div>
        ))}

        <div className="shortcut-bubble add-btn" onClick={() => setPopupOpen(true)}>
          +
        </div>
      </div>
    </>
  );
}
