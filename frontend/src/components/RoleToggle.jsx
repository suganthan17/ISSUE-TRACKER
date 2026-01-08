export default function RoleToggle({ role, setRole }) {
  return (
    <div className="flex bg-white/5 backdrop-blur-lg border border-white/10 rounded-full p-1">
      <button
        onClick={() => setRole("student")}
        className={`px-5 py-2 rounded-full text-sm cursor-pointer transition
          ${role === "student"
            ? "bg-white text-black"
            : "text-gray-400 hover:text-white"}`}
      >
        Student
      </button>

      <button
        onClick={() => setRole("admin")}
        className={`px-5 py-2 rounded-full text-sm cursor-pointer transition
          ${role === "admin"
            ? "bg-white text-black"
            : "text-gray-400 hover:text-white"}`}
      >
        Admin
      </button>
    </div>
  );
}
