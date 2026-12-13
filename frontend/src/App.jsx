
import { useEffect, useState } from "react";
import "./style.css";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

function App() {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch departments when the application loads
  useEffect(() => {
    fetch(`${API_URL}/api/departments`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to load departments");
        }
        return response.json();
      })
      .then(setDepartments)
      .catch(() => {
        setError("Unable to connect to the backend.");
      });
  }, []);

  // Fetch employees whenever search or department changes
  useEffect(() => {
    const fetchEmployees = async () => {
      setLoading(true);
      setError("");

      try {
        const params = new URLSearchParams();

        if (search.trim()) {
          params.append("search", search.trim());
        }

        if (department) {
          params.append("department", department);
        }

        const response = await fetch(
          `${API_URL}/api/employees?${params.toString()}`
        );

        if (!response.ok) {
          throw new Error("Failed to load employees");
        }

        const data = await response.json();
        setEmployees(data.employees);
      } catch {
        setError("Unable to load employees. Please check the backend.");
      } finally {
        setLoading(false);
      }
    };

    fetchEmployees();
  }, [search, department]);

  const engineeringCount = employees.filter(
    (employee) => employee.department === "Engineering"
  ).length;

  return (
    <div className="app-container">
      <header className="header">
        <div>
          <h1>Employee Management Portal</h1>
          <p>Manage your workforce in one place.</p>
        </div>
        <span className="status-badge">● System Online</span>
      </header>

      <main>
        <section className="stats-container">
          <div className="stat-card">
            <h3>Employees Found</h3>
            <p>{employees.length}</p>
          </div>

          <div className="stat-card">
            <h3>Engineering Employees</h3>
            <p>{engineeringCount}</p>
          </div>

          <div className="stat-card">
            <h3>Departments</h3>
            <p>{departments.length}</p>
          </div>
        </section>

        <section className="employee-section">
          <div className="section-heading">
            <h2>Our Employees</h2>
            <p>Browse and manage employee information.</p>
          </div>

          <div className="filters">
            <input
              type="text"
              placeholder="Search employees..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
            >
              <option value="">All Departments</option>

              {departments.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>

          {loading && <p className="message">Loading employees...</p>}

          {error && <p className="error-message">{error}</p>}

          {!loading && !error && employees.length === 0 && (
            <p className="message">No employees found.</p>
          )}

          {!loading && !error && (
            <div className="employee-grid">
              {employees.map((employee) => (
                <div className="employee-card" key={employee.id}>
                  <div className="employee-avatar">
                    {employee.name.charAt(0)}
                  </div>

                  <h3>{employee.name}</h3>
                  <p className="position">{employee.position}</p>

                  <p className="email">{employee.email}</p>

                  <span className="department-badge">
                    {employee.department}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      <footer>
        <p>Employee Management Portal | DevOps Capstone Project</p>
      </footer>
    </div>
  );
}

export default App;
