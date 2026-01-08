import { useEffect, useState } from "react";
import IssueForm from "./components/IssueForm.jsx";
import IssueList from "./components/IssueList.jsx";
import Dashboard from "./components/Dashboard.jsx";
import RoleToggle from "./components/RoleToggle.jsx";

export default function App() {
  const [issues, setIssues] = useState([]);
  const [role, setRole] = useState("student");

  const loadIssues = async () => {
    const res = await fetch("/issues");
    const data = await res.json();
    setIssues(data);
  };

  useEffect(() => {
    loadIssues();
  }, []);

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-[#0f0f14] via-[#16161d] to-[#0b0b10] text-white">
      <div className="max-w-7xl mx-auto px-8 py-6 space-y-8">
        <RoleToggle role={role} setRole={setRole} />

        <Dashboard issues={issues} />

        {/* STUDENT VIEW */}
        {role === "student" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <IssueForm onAdd={loadIssues} />
            </div>

            <div>
              <IssueList
                role="student"
                issues={issues}
                refresh={loadIssues}
              />
            </div>
          </div>
        )}

        {/* ADMIN VIEW */}
        {role === "admin" && (
          <IssueList
            role="admin"
            issues={issues}
            refresh={loadIssues}
          />
        )}
      </div>
    </div>
  );
}
