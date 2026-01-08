export default function Dashboard({ issues }) {
  const total = issues.length;
  const pending = issues.filter(i => i.status === "Pending").length;
  const progress = issues.filter(i => i.status === "In Progress").length;
  const fixed = issues.filter(i => i.status === "Fixed").length;

  const Card = ({ title, value }) => (
    <div className="rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-6">
      <p className="text-sm text-gray-400">{title}</p>
      <p className="text-3xl font-semibold mt-2">{value}</p>
    </div>
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      <Card title="Total Issues" value={total} />
      <Card title="Pending" value={pending} />
      <Card title="In Progress" value={progress} />
      <Card title="Fixed" value={fixed} />
    </div>
  );
}
