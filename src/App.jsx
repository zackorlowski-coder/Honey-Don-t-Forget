import { useState, useEffect, useRef } from "react";

const STORAGE_KEY_SHORT = "honey-do-short";
const STORAGE_KEY_LONG = "honey-do-long";

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

function loadItems(key) {
  try {
    const result = window.storage?.get ? null : null; // fallback to localStorage alternative
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveItems(key, items) {
  try {
    localStorage.setItem(key, JSON.stringify(items));
  } catch {}
}

function TodoSection({ title, subtitle, icon, accentColor, storageKey }) {
  const [items, setItems] = useState(() => loadItems(storageKey));
  const [inputVal, setInputVal] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    saveItems(storageKey, items);
  }, [items, storageKey]);

  const addItem = () => {
    const text = inputVal.trim();
    if (!text) return;
    setItems(prev => [{ id: generateId(), text, done: false }, ...prev]);
    setInputVal("");
    inputRef.current?.focus();
  };

  const toggleItem = (id) => {
    setItems(prev =>
      prev.map(item => item.id === id ? { ...item, done: !item.done } : item)
    );
  };

  const deleteItem = (id) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  const clearDone = () => {
    setItems(prev => prev.filter(item => !item.done));
  };

  const doneCount = items.filter(i => i.done).length;

  return (
    <div style={{
      background: "#fff",
      borderRadius: "16px",
      padding: "24px",
      boxShadow: "0 2px 12px rgba(0,0,0,0.07)",
      display: "flex",
      flexDirection: "column",
      gap: "16px",
      flex: 1,
      minWidth: 0,
    }}>
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "4px" }}>
          <span style={{ fontSize: "22px" }}>{icon}</span>
          <h2 style={{
            margin: 0,
            fontSize: "18px",
            fontFamily: "'Georgia', serif",
            fontWeight: "700",
            color: "#1a1a1a",
            letterSpacing: "-0.3px",
          }}>{title}</h2>
        </div>
        <p style={{
          margin: "0 0 0 32px",
          fontSize: "12px",
          color: "#888",
          fontFamily: "'Georgia', serif",
          fontStyle: "italic",
        }}>{subtitle}</p>
      </div>

      <div style={{ display: "flex", gap: "8px" }}>
        <input
          ref={inputRef}
          value={inputVal}
          onChange={e => setInputVal(e.target.value)}
          onKeyDown={e => e.key === "Enter" && addItem()}
          placeholder="Add a task..."
          style={{
            flex: 1,
            padding: "10px 14px",
            borderRadius: "10px",
            border: `2px solid ${accentColor}22`,
            fontSize: "14px",
            fontFamily: "'Georgia', serif",
            outline: "none",
            background: `${accentColor}08`,
            color: "#1a1a1a",
            transition: "border-color 0.15s",
          }}
          onFocus={e => e.target.style.borderColor = accentColor}
          onBlur={e => e.target.style.borderColor = `${accentColor}22`}
        />
        <button
          onClick={addItem}
          style={{
            padding: "10px 16px",
            borderRadius: "10px",
            border: "none",
            background: accentColor,
            color: "#fff",
            fontSize: "18px",
            cursor: "pointer",
            lineHeight: 1,
            flexShrink: 0,
            transition: "opacity 0.15s",
          }}
          onMouseEnter={e => e.target.style.opacity = "0.85"}
          onMouseLeave={e => e.target.style.opacity = "1"}
        >+</button>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "6px", minHeight: "80px" }}>
        {items.length === 0 && (
          <div style={{
            textAlign: "center",
            color: "#ccc",
            fontSize: "13px",
            fontFamily: "'Georgia', serif",
            fontStyle: "italic",
            padding: "24px 0",
          }}>Nothing here yet</div>
        )}
        {items.map(item => (
          <div
            key={item.id}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 12px",
              borderRadius: "10px",
              background: item.done ? "#f7f7f7" : "#fafafa",
              border: `1px solid ${item.done ? "#eee" : "#f0f0f0"}`,
              transition: "all 0.15s",
            }}
          >
            <button
              onClick={() => toggleItem(item.id)}
              style={{
                width: "20px",
                height: "20px",
                borderRadius: "50%",
                border: `2px solid ${item.done ? accentColor : "#ccc"}`,
                background: item.done ? accentColor : "transparent",
                cursor: "pointer",
                flexShrink: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "all 0.15s",
                padding: 0,
              }}
            >
              {item.done && (
                <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                  <path d="M1 4l3 3 5-6" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </button>
            <span style={{
              flex: 1,
              fontSize: "14px",
              fontFamily: "'Georgia', serif",
              color: item.done ? "#aaa" : "#2a2a2a",
              textDecoration: item.done ? "line-through" : "none",
              transition: "all 0.15s",
              wordBreak: "break-word",
            }}>{item.text}</span>
            <button
              onClick={() => deleteItem(item.id)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "#ccc",
                fontSize: "16px",
                padding: "0 2px",
                lineHeight: 1,
                flexShrink: 0,
                transition: "color 0.15s",
              }}
              onMouseEnter={e => e.target.style.color = "#e05252"}
              onMouseLeave={e => e.target.style.color = "#ccc"}
            >×</button>
          </div>
        ))}
      </div>

      {doneCount > 0 && (
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "4px", borderTop: "1px solid #f0f0f0" }}>
          <span style={{ fontSize: "12px", color: "#aaa", fontFamily: "'Georgia', serif" }}>
            {doneCount} done
          </span>
          <button
            onClick={clearDone}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              fontSize: "12px",
              color: "#aaa",
              fontFamily: "'Georgia', serif",
              padding: 0,
              textDecoration: "underline",
              transition: "color 0.15s",
            }}
            onMouseEnter={e => e.target.style.color = "#e05252"}
            onMouseLeave={e => e.target.style.color = "#aaa"}
          >Clear done</button>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <div style={{
      minHeight: "100vh",
      background: "#f4f1ec",
      padding: "32px 20px",
      boxSizing: "border-box",
      fontFamily: "'Georgia', serif",
    }}>
      <div style={{ maxWidth: "800px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <h1 style={{
            margin: "0 0 6px",
            fontSize: "28px",
            fontFamily: "'Georgia', serif",
            fontWeight: "700",
            color: "#1a1a1a",
            letterSpacing: "-0.5px",
          }}>Honey, Don't Forget</h1>
          <p style={{
            margin: 0,
            fontSize: "14px",
            color: "#888",
            fontStyle: "italic",
          }}>Your personal to-do list</p>
        </div>

        <div style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
        }}>
          <div style={{ flex: "1 1 320px", minWidth: 0 }}>
            <TodoSection
              title="Short Term"
              subtitle="Today or this weekend"
              icon="⚡"
              accentColor="#3b82f6"
              storageKey={STORAGE_KEY_SHORT}
            />
          </div>
          <div style={{ flex: "1 1 320px", minWidth: 0 }}>
            <TodoSection
              title="Long Term"
              subtitle="On the horizon — when the time is right"
              icon="🗓"
              accentColor="#10b981"
              storageKey={STORAGE_KEY_LONG}
            />
          </div>
        </div>

        <p style={{
          textAlign: "center",
          marginTop: "28px",
          fontSize: "11px",
          color: "#bbb",
          fontStyle: "italic",
        }}>Items are saved in your browser automatically</p>
      </div>
    </div>
  );
}
