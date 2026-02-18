import { useState, useEffect } from "react";

const LAYERS = [
  { id: "capture", label: "01 Capture", icon: "⬇", title: "Capture Everything", subtitle: "Your memory is not a storage system" },
  { id: "triage", label: "02 Triage", icon: "⚡", title: "Triage & Prioritize", subtitle: "Not all tasks are created equal" },
  { id: "plan", label: "03 Plan", icon: "◈", title: "Plan Your Day", subtitle: "Outcome-first scheduling" },
  { id: "focus", label: "04 Focus", icon: "◎", title: "Deep Focus", subtitle: "Protect your attention" },
  { id: "review", label: "05 Review", icon: "↺", title: "Weekly Review", subtitle: "Close the loop" },
];

const EISENHOWER = [
  { q: "Urgent + Important", action: "DO IT NOW", color: "#e07b39", desc: "Deadlines, crises, urgent client needs", emoji: "🔥" },
  { q: "Not Urgent + Important", action: "SCHEDULE IT", color: "#6ab187", desc: "Strategy, health, relationships, learning", emoji: "📅" },
  { q: "Urgent + Not Important", action: "DELEGATE IT", color: "#5b8db8", desc: "Interruptions, some emails, some meetings", emoji: "➡️" },
  { q: "Not Urgent + Not Important", action: "DELETE IT", color: "#888", desc: "Busy work, time-wasters, low-value tasks", emoji: "🗑" },
];

const CAPTURE_TRIGGERS = [
  "Something is nagging at you mentally",
  "You say 'I should do that someday'",
  "You just thought of an idea",
  "After a meeting or call",
  "Before bed — do a brain dump",
  "When you feel overwhelmed",
];

const FOCUS_PROTOCOLS = [
  { name: "Pomodoro", rhythm: "25 min on / 5 min off", best: "Repetitive tasks, emails, admin", color: "#e07b39" },
  { name: "Deep Work Block", rhythm: "90–120 min uninterrupted", best: "Creative work, complex problem solving", color: "#6ab187" },
  { name: "Time Boxing", rhythm: "Fixed window per task", best: "Scope-creep prone work", color: "#5b8db8" },
  { name: "Flow Stacking", rhythm: "2–4 similar tasks together", best: "Reducing context switching", color: "#b08bd1" },
];

const REVIEW_ITEMS = [
  { category: "Capture", items: ["Clear inbox to zero", "Process all loose notes", "Capture anything still in your head"] },
  { category: "Triage", items: ["Review this week's incomplete tasks", "Archive or delete dead items", "Move evergreen items to someday list"] },
  { category: "Ahead", items: ["Define 3 outcomes for next week", "Schedule deep work blocks first", "Identify top 1 priority per day"] },
  { category: "Reflect", items: ["What moved the needle this week?", "Where did time leak?", "What will I do differently?"] },
];

const OUTCOME_TEMPLATE = [
  { label: "My #1 outcome this week is", placeholder: "e.g. Ship the landing page MVP" },
  { label: "It matters because", placeholder: "e.g. It unblocks the sales team" },
  { label: "My daily non-negotiables are", placeholder: "e.g. 2h deep work, exercise, 1 review" },
];

function TabBar({ active, setActive }) {
  return (
    <div style={{ display: "flex", gap: 0, borderBottom: "1px solid #2a2a2a", overflowX: "auto" }}>
      {LAYERS.map((l) => (
        <button
          key={l.id}
          onClick={() => setActive(l.id)}
          style={{
            background: "none",
            border: "none",
            borderBottom: active === l.id ? "2px solid #e07b39" : "2px solid transparent",
            color: active === l.id ? "#e07b39" : "#666",
            fontFamily: "'Courier New', monospace",
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: "0.12em",
            padding: "14px 20px",
            cursor: "pointer",
            whiteSpace: "nowrap",
            transition: "all 0.2s",
            textTransform: "uppercase",
          }}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
}

function SectionHeader({ layer }) {
  return (
    <div style={{ marginBottom: 32 }}>
      <div style={{ fontSize: 36, marginBottom: 8 }}>{layer.icon}</div>
      <h2 style={{ fontFamily: "'Georgia', serif", fontSize: 28, fontWeight: 700, color: "#f0e8d8", margin: 0, lineHeight: 1.2 }}>
        {layer.title}
      </h2>
      <p style={{ color: "#888", fontFamily: "'Courier New', monospace", fontSize: 12, letterSpacing: "0.1em", margin: "6px 0 0", textTransform: "uppercase" }}>
        {layer.subtitle}
      </p>
    </div>
  );
}

function CaptureSection() {
  const [items, setItems] = useState([]);
  const [input, setInput] = useState("");
  const [method, setMethod] = useState("inbox");

  const add = () => {
    if (!input.trim()) return;
    setItems([{ id: Date.now(), text: input, method }, ...items]);
    setInput("");
  };

  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginBottom: 32 }}>
        <Card title="The #1 Rule">
          <p style={bodyText}>Your brain is for <em>having</em> ideas, not <em>holding</em> them. Every open loop in your head costs cognitive rent. Get it out — into one trusted system.</p>
          <div style={{ marginTop: 16 }}>
            <p style={{ ...bodyText, color: "#e07b39", fontWeight: 700, marginBottom: 8 }}>Capture when:</p>
            {CAPTURE_TRIGGERS.map((t, i) => (
              <div key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start", marginBottom: 6 }}>
                <span style={{ color: "#e07b39", fontFamily: "monospace", fontSize: 11 }}>→</span>
                <span style={{ ...bodyText, fontSize: 12 }}>{t}</span>
              </div>
            ))}
          </div>
        </Card>
        <Card title="Capture Methods">
          {[
            { id: "inbox", label: "📥 Inbox (tasks)", hint: "Todoist, Notion, paper — pick ONE" },
            { id: "notes", label: "📝 Notes app", hint: "Apple Notes, Obsidian, Notion" },
            { id: "voice", label: "🎙 Voice memo", hint: "Fastest for on-the-go" },
            { id: "email", label: "📧 Email to self", hint: "Great failsafe" },
          ].map((m) => (
            <div
              key={m.id}
              onClick={() => setMethod(m.id)}
              style={{
                border: `1px solid ${method === m.id ? "#e07b39" : "#2a2a2a"}`,
                background: method === m.id ? "rgba(224,123,57,0.08)" : "#111",
                borderRadius: 6, padding: "10px 14px", marginBottom: 8, cursor: "pointer", transition: "all 0.2s"
              }}
            >
              <div style={{ color: "#f0e8d8", fontSize: 13, marginBottom: 2 }}>{m.label}</div>
              <div style={{ color: "#666", fontSize: 11, fontFamily: "monospace" }}>{m.hint}</div>
            </div>
          ))}
        </Card>
      </div>
      <Card title="Brain Dump — Try It Now">
        <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && add()}
            placeholder="What's on your mind? Dump it here…"
            style={{
              flex: 1, background: "#111", border: "1px solid #2a2a2a", borderRadius: 6,
              color: "#f0e8d8", fontFamily: "'Courier New', monospace", fontSize: 13, padding: "10px 14px", outline: "none"
            }}
          />
          <button onClick={add} style={btnStyle}>Capture →</button>
        </div>
        {items.length === 0 && (
          <p style={{ color: "#444", fontFamily: "monospace", fontSize: 12, textAlign: "center", padding: "20px 0" }}>
            Your captured items will appear here
          </p>
        )}
        {items.map((item) => (
          <div key={item.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #1a1a1a", padding: "10px 0" }}>
            <span style={{ color: "#f0e8d8", fontSize: 13 }}>{item.text}</span>
            <button
              onClick={() => setItems(items.filter((i) => i.id !== item.id))}
              style={{ background: "none", border: "none", color: "#444", cursor: "pointer", fontSize: 16 }}
            >×</button>
          </div>
        ))}
      </Card>
    </div>
  );
}

function TriageSection() {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Review Q1 strategy doc", quadrant: null },
    { id: 2, text: "Reply to client email", quadrant: null },
    { id: 3, text: "Fix bug on live site", quadrant: null },
  ]);
  const [input, setInput] = useState("");

  const add = () => {
    if (!input.trim()) return;
    setTasks([...tasks, { id: Date.now(), text: input, quadrant: null }]);
    setInput("");
  };

  const assign = (taskId, quadrant) => {
    setTasks(tasks.map((t) => (t.id === taskId ? { ...t, quadrant } : t)));
  };

  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginBottom: 24 }}>
        {EISENHOWER.map((q) => {
          const assigned = tasks.filter((t) => t.quadrant === q.action);
          return (
            <div key={q.action} style={{ border: `1px solid ${q.color}22`, borderTop: `3px solid ${q.color}`, background: "#0d0d0d", borderRadius: 8, padding: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                <div>
                  <span style={{ fontSize: 18 }}>{q.emoji}</span>
                  <span style={{ fontFamily: "monospace", fontSize: 10, fontWeight: 700, letterSpacing: "0.15em", color: q.color, marginLeft: 8, textTransform: "uppercase" }}>{q.action}</span>
                </div>
              </div>
              <p style={{ color: "#666", fontSize: 11, margin: "0 0 12px", fontFamily: "monospace" }}>{q.q} · {q.desc}</p>
              <div style={{ minHeight: 40 }}>
                {assigned.length === 0 && <p style={{ color: "#333", fontSize: 11, fontFamily: "monospace" }}>Drop tasks here</p>}
                {assigned.map((t) => (
                  <div key={t.id} style={{ background: "#1a1a1a", borderRadius: 4, padding: "6px 10px", marginBottom: 6, fontSize: 12, color: "#f0e8d8", display: "flex", justifyContent: "space-between" }}>
                    {t.text}
                    <button onClick={() => assign(t.id, null)} style={{ background: "none", border: "none", color: "#555", cursor: "pointer", fontSize: 12 }}>↩</button>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <Card title="Assign Tasks to Quadrants">
        <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && add()}
            placeholder="Add a task to triage…"
            style={{ flex: 1, background: "#111", border: "1px solid #2a2a2a", borderRadius: 6, color: "#f0e8d8", fontFamily: "monospace", fontSize: 13, padding: "10px 14px", outline: "none" }}
          />
          <button onClick={add} style={btnStyle}>Add</button>
        </div>
        {tasks.filter((t) => !t.quadrant).map((task) => (
          <div key={task.id} style={{ borderBottom: "1px solid #1a1a1a", padding: "10px 0" }}>
            <div style={{ color: "#f0e8d8", fontSize: 13, marginBottom: 8 }}>{task.text}</div>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {EISENHOWER.map((q) => (
                <button key={q.action} onClick={() => assign(task.id, q.action)} style={{ background: "none", border: `1px solid ${q.color}`, color: q.color, borderRadius: 4, padding: "3px 10px", fontSize: 10, fontFamily: "monospace", cursor: "pointer", letterSpacing: "0.1em" }}>
                  {q.action}
                </button>
              ))}
            </div>
          </div>
        ))}
        {tasks.filter((t) => !t.quadrant).length === 0 && (
          <p style={{ color: "#444", fontFamily: "monospace", fontSize: 12, textAlign: "center", padding: "12px 0" }}>All tasks assigned! ✓</p>
        )}
      </Card>
    </div>
  );
}

function PlanSection() {
  const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
  const [outcomes, setOutcomes] = useState({ weekly: "", daily: { Monday: "", Tuesday: "", Wednesday: "", Thursday: "", Friday: "" } });
  const [selectedDay, setSelectedDay] = useState("Monday");
  const [blocks, setBlocks] = useState({ Monday: [], Tuesday: [], Wednesday: [], Thursday: [], Friday: [] });
  const [newBlock, setNewBlock] = useState({ task: "", start: "09:00", type: "deep" });

  const addBlock = () => {
    if (!newBlock.task) return;
    setBlocks({ ...blocks, [selectedDay]: [...blocks[selectedDay], { ...newBlock, id: Date.now() }] });
    setNewBlock({ task: "", start: "09:00", type: "deep" });
  };

  const typeColor = { deep: "#e07b39", shallow: "#5b8db8", admin: "#888", personal: "#6ab187" };

  return (
    <div>
      <Card title="Weekly Outcome — Start Here">
        <p style={{ ...bodyText, marginBottom: 12 }}>Before scheduling anything, define what <em>winning</em> this week looks like. Work backward from outcomes, not tasks.</p>
        {OUTCOME_TEMPLATE.map((t, i) => (
          <div key={i} style={{ marginBottom: 14 }}>
            <label style={{ display: "block", color: "#e07b39", fontFamily: "monospace", fontSize: 11, letterSpacing: "0.1em", marginBottom: 6, textTransform: "uppercase" }}>{t.label}</label>
            <input
              placeholder={t.placeholder}
              style={{ width: "100%", background: "#111", border: "1px solid #2a2a2a", borderRadius: 6, color: "#f0e8d8", fontFamily: "monospace", fontSize: 13, padding: "10px 14px", outline: "none", boxSizing: "border-box" }}
            />
          </div>
        ))}
      </Card>

      <Card title="Time-Block Your Days" style={{ marginTop: 24 }}>
        <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
          {DAYS.map((d) => (
            <button key={d} onClick={() => setSelectedDay(d)} style={{
              background: selectedDay === d ? "#e07b39" : "none",
              border: `1px solid ${selectedDay === d ? "#e07b39" : "#2a2a2a"}`,
              color: selectedDay === d ? "#fff" : "#666",
              borderRadius: 4, padding: "6px 14px", fontFamily: "monospace", fontSize: 11, cursor: "pointer", letterSpacing: "0.1em"
            }}>{d.slice(0, 3)}</button>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr auto", gap: 8, marginBottom: 16 }}>
          <input
            value={newBlock.task}
            onChange={(e) => setNewBlock({ ...newBlock, task: e.target.value })}
            placeholder="Task / block name"
            style={{ background: "#111", border: "1px solid #2a2a2a", borderRadius: 6, color: "#f0e8d8", fontFamily: "monospace", fontSize: 12, padding: "8px 12px", outline: "none" }}
          />
          <input
            type="time"
            value={newBlock.start}
            onChange={(e) => setNewBlock({ ...newBlock, start: e.target.value })}
            style={{ background: "#111", border: "1px solid #2a2a2a", borderRadius: 6, color: "#f0e8d8", fontFamily: "monospace", fontSize: 12, padding: "8px 12px", outline: "none" }}
          />
          <select
            value={newBlock.type}
            onChange={(e) => setNewBlock({ ...newBlock, type: e.target.value })}
            style={{ background: "#111", border: "1px solid #2a2a2a", borderRadius: 6, color: "#f0e8d8", fontFamily: "monospace", fontSize: 12, padding: "8px 12px", outline: "none" }}
          >
            <option value="deep">🔶 Deep Work</option>
            <option value="shallow">🔷 Shallow</option>
            <option value="admin">⬜ Admin</option>
            <option value="personal">🟩 Personal</option>
          </select>
          <button onClick={addBlock} style={btnStyle}>Add</button>
        </div>

        <div style={{ minHeight: 60 }}>
          {blocks[selectedDay].length === 0 && <p style={{ color: "#333", fontFamily: "monospace", fontSize: 12 }}>No blocks yet for {selectedDay}</p>}
          {[...blocks[selectedDay]].sort((a, b) => a.start.localeCompare(b.start)).map((b) => (
            <div key={b.id} style={{ display: "flex", gap: 12, alignItems: "center", padding: "8px 0", borderBottom: "1px solid #1a1a1a" }}>
              <span style={{ fontFamily: "monospace", fontSize: 11, color: "#666", width: 48 }}>{b.start}</span>
              <div style={{ width: 4, height: 20, background: typeColor[b.type], borderRadius: 2 }} />
              <span style={{ color: "#f0e8d8", fontSize: 13, flex: 1 }}>{b.task}</span>
              <button onClick={() => setBlocks({ ...blocks, [selectedDay]: blocks[selectedDay].filter((x) => x.id !== b.id) })} style={{ background: "none", border: "none", color: "#444", cursor: "pointer" }}>×</button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function FocusSection() {
  const [active, setActive] = useState(null);
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const [selectedProtocol, setSelectedProtocol] = useState(null);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [running]);

  const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  const startTimer = (protocol) => {
    setSelectedProtocol(protocol);
    const duration = protocol.name === "Pomodoro" ? 25 * 60 : protocol.name === "Deep Work Block" ? 90 * 60 : 45 * 60;
    setSeconds(duration);
    setRunning(true);
  };

  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
        {FOCUS_PROTOCOLS.map((p) => (
          <div key={p.name} style={{ border: `1px solid ${p.color}33`, borderLeft: `3px solid ${p.color}`, background: "#0d0d0d", borderRadius: 8, padding: 16, cursor: "pointer" }}
            onClick={() => startTimer(p)}>
            <div style={{ fontFamily: "'Georgia', serif", fontSize: 16, color: "#f0e8d8", fontWeight: 700, marginBottom: 4 }}>{p.name}</div>
            <div style={{ fontFamily: "monospace", fontSize: 11, color: p.color, marginBottom: 8, letterSpacing: "0.08em" }}>{p.rhythm}</div>
            <div style={{ fontSize: 12, color: "#666" }}>Best for: {p.best}</div>
          </div>
        ))}
      </div>

      {selectedProtocol && (
        <Card title={`${selectedProtocol.name} Timer`}>
          <div style={{ textAlign: "center", padding: "20px 0" }}>
            <div style={{ fontFamily: "'Courier New', monospace", fontSize: 72, fontWeight: 700, color: selectedProtocol.color, letterSpacing: "0.05em", lineHeight: 1 }}>
              {fmt(seconds)}
            </div>
            <div style={{ color: "#666", fontFamily: "monospace", fontSize: 12, marginTop: 8, marginBottom: 24 }}>{selectedProtocol.rhythm}</div>
            <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
              <button onClick={() => setRunning(!running)} style={{ ...btnStyle, minWidth: 100 }}>{running ? "Pause" : "Resume"}</button>
              <button onClick={() => { setRunning(false); setSeconds(0); setSelectedProtocol(null); }} style={{ background: "none", border: "1px solid #2a2a2a", color: "#666", borderRadius: 6, padding: "10px 20px", fontFamily: "monospace", cursor: "pointer", fontSize: 12 }}>Reset</button>
            </div>
          </div>
        </Card>
      )}

      <Card title="Distraction Defense" style={{ marginTop: 24 }}>
        <p style={{ ...bodyText, marginBottom: 16 }}>Before a focus block, run this pre-flight:</p>
        {[
          "Phone on Do Not Disturb / face down",
          "Browser tabs closed except what's needed",
          "Headphones on (signal to others + block noise)",
          "Task defined as one clear sentence before starting",
          "Water/coffee ready — no excuse to get up",
          "Set intention: 'I will finish X by end of this block'",
        ].map((item, i) => <CheckItem key={i} text={item} />)}
      </Card>
    </div>
  );
}

function ReviewSection() {
  return (
    <div>
      <Card title="The Weekly Review — 45 mins, every Friday">
        <p style={{ ...bodyText, marginBottom: 20 }}>The review is the glue that holds your system together. Without it, captured tasks rot, priorities drift, and you lose sight of what actually matters.</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          {REVIEW_ITEMS.map((section) => (
            <div key={section.category} style={{ background: "#0d0d0d", border: "1px solid #1a1a1a", borderRadius: 8, padding: 16 }}>
              <div style={{ fontFamily: "monospace", fontSize: 10, fontWeight: 700, letterSpacing: "0.15em", color: "#e07b39", marginBottom: 12, textTransform: "uppercase" }}>{section.category}</div>
              {section.items.map((item, i) => <CheckItem key={i} text={item} />)}
            </div>
          ))}
        </div>
      </Card>

      <Card title="System Health Check" style={{ marginTop: 24 }}>
        <p style={{ ...bodyText, marginBottom: 16 }}>Ask yourself these monthly:</p>
        {[
          "Is my capture system frictionless enough that I actually use it?",
          "Are my tasks written as verbs + outcomes, not nouns? (\"Call Sarah re: contract\" not \"Sarah\")",
          "Is my calendar blocking my most important work first?",
          "Am I spending ≥60% of time on Quadrant 2 (important, not urgent)?",
          "Am I finishing what I start, or accumulating WIP (work in progress)?",
        ].map((item, i) => <CheckItem key={i} text={item} />)}
      </Card>
    </div>
  );
}

function CheckItem({ text }) {
  const [checked, setChecked] = useState(false);
  return (
    <div onClick={() => setChecked(!checked)} style={{ display: "flex", gap: 10, alignItems: "flex-start", marginBottom: 10, cursor: "pointer" }}>
      <div style={{ width: 16, height: 16, border: `1.5px solid ${checked ? "#6ab187" : "#333"}`, borderRadius: 3, background: checked ? "#6ab187" : "none", flexShrink: 0, marginTop: 1, display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s" }}>
        {checked && <span style={{ color: "#fff", fontSize: 10 }}>✓</span>}
      </div>
      <span style={{ fontSize: 13, color: checked ? "#555" : "#ccc", textDecoration: checked ? "line-through" : "none", lineHeight: 1.5, transition: "all 0.2s" }}>{text}</span>
    </div>
  );
}

function Card({ title, children, style = {} }) {
  return (
    <div style={{ background: "#0d0d0d", border: "1px solid #1e1e1e", borderRadius: 10, padding: 20, ...style }}>
      <div style={{ fontFamily: "monospace", fontSize: 10, fontWeight: 700, letterSpacing: "0.15em", color: "#e07b39", marginBottom: 14, textTransform: "uppercase" }}>{title}</div>
      {children}
    </div>
  );
}

const bodyText = { color: "#aaa", fontSize: 13, lineHeight: 1.7, margin: 0 };
const btnStyle = {
  background: "#e07b39", border: "none", color: "#fff", borderRadius: 6,
  padding: "10px 18px", fontFamily: "'Courier New', monospace", fontSize: 12,
  fontWeight: 700, cursor: "pointer", letterSpacing: "0.08em", whiteSpace: "nowrap"
};

const SECTION_COMPONENTS = {
  capture: CaptureSection,
  triage: TriageSection,
  plan: PlanSection,
  focus: FocusSection,
  review: ReviewSection,
};

export default function App() {
  const [activeTab, setActiveTab] = useState("capture");
  const layer = LAYERS.find((l) => l.id === activeTab);
  const SectionComponent = SECTION_COMPONENTS[activeTab];

  return (
    <div style={{ minHeight: "100vh", background: "#080808", color: "#f0e8d8", fontFamily: "'Georgia', serif" }}>
      {/* Header */}
      <div style={{ borderBottom: "1px solid #1a1a1a", padding: "24px 32px 20px" }}>
        <div style={{ maxWidth: 860, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 16, marginBottom: 4 }}>
            <h1 style={{ fontFamily: "'Georgia', serif", fontSize: 22, fontWeight: 700, margin: 0, color: "#f0e8d8", letterSpacing: "-0.02em" }}>
              Your Productivity System
            </h1>
            <span style={{ fontFamily: "monospace", fontSize: 10, color: "#444", letterSpacing: "0.15em", textTransform: "uppercase" }}>Builder v1</span>
          </div>
          <p style={{ fontFamily: "'Courier New', monospace", fontSize: 11, color: "#555", margin: 0, letterSpacing: "0.05em" }}>
            Five layers · Capture → Triage → Plan → Focus → Review
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ borderBottom: "1px solid #1a1a1a", paddingLeft: 32 }}>
        <div style={{ maxWidth: 860, margin: "0 auto" }}>
          <TabBar active={activeTab} setActive={setActiveTab} />
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: 860, margin: "0 auto", padding: "32px 32px 64px" }}>
        <SectionHeader layer={layer} />
        <SectionComponent />
      </div>
    </div>
  );
}
