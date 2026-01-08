import { useState } from "react";

export default function IssueForm({ onAdd }) {
  const [room, setRoom] = useState("");
  const [type, setType] = useState("");
  const [desc, setDesc] = useState("");

  const submit = async () => {
    if (!room || !type || !desc) return;

    await fetch("/issues", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ room, type, description: desc }),
    });

    window.location.reload();
  };

  return (
    <div className="rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-6 space-y-4">
      <input
        className="w-full bg-black/30 border border-white/10 rounded-xl p-3"
        placeholder="Room Number"
        value={room}
        onChange={(e) => setRoom(e.target.value)}
      />

      <select
        className="w-full bg-black/30 border  border-white/10 rounded-xl p-3"
        value={type}
        onChange={(e) => setType(e.target.value)}
      >
        <option value="">Select Issue Type</option>
        <option>Electrical</option>
        <option>Plumbing</option>
        <option>Cleaning</option>
        <option>Water</option>
        <option>Internet</option>
        <option>Furniture</option>
        <option>Food</option>
        <option>Security</option>
        <option>Other</option>
      </select>

      <textarea
        className="w-full bg-black/30 border border-white/10 rounded-xl p-3"
        rows="3"
        placeholder="Describe the issue"
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
      />

      <button
        onClick={submit}
        className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 py-3 rounded-xl font-semibold"
      >
        Submit Issue
      </button>
    </div>
  );
}
