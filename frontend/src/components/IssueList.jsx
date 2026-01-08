export default function IssueList({ role, issues, refresh }) {
  const update = async (id, status) => {
    await fetch(`/issues/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    refresh();
  };

  const remove = async (id) => {
    await fetch(`/issues/${id}`, { method: "DELETE" });
    refresh();
  };

  return (
    <div className="space-y-4">
      {issues.map(i => (
        <div
          key={i.id}
          className="rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-5 flex justify-between"
        >
          <div>
            <p className="font-medium text-lg">Room {i.room}</p>
            <span className="inline-block mt-2 px-3 py-1 rounded-full text-xs bg-indigo-500/20 text-indigo-300">
              {i.type}
            </span>
            <p className="text-sm text-gray-400 mt-3">{i.description}</p>
            <span className="inline-block mt-3 px-3 py-1 rounded-full text-xs bg-emerald-500/20 text-emerald-300">
              {i.status}
            </span>
          </div>

          {role === "admin" && (
            <div className="flex items-center gap-3">
              <select
                defaultValue={i.status}
                onChange={e => update(i.id, e.target.value)}
                className="bg-white/10 border text-black border-white/10 rounded-xl px-3 py-2 text-sm"
              >
                <option>Pending</option>
                <option>In Progress</option>
                <option>Fixed</option>
              </select>

              <button
                onClick={() => remove(i.id)}
                className="text-red-400 hover:text-red-500 text-lg"
              >
                ✕
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
