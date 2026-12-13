
const express = require("express");
const cors = require("cors");
const employees = require("./employees.json");

const app = express();

const PORT = process.env.PORT || 5000;
const APP_NAME = process.env.APP_NAME || "Employee Management Portal";
const APP_ENV = process.env.APP_ENV || "development";

// Middleware
app.use(cors());
app.use(express.json());

// Root route
app.get("/", (req, res) => {
  res.json({
    message: `${APP_NAME} Backend API is running`,
    environment: APP_ENV
  });
});

// Health check route
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "healthy",
    message: "Backend server is working properly"
  });
});

// Get all employees with search and department filters
app.get("/api/employees", (req, res) => {
  const { search, department } = req.query;

  let filteredEmployees = employees;

  if (search) {
    filteredEmployees = filteredEmployees.filter((employee) =>
      employee.name.toLowerCase().includes(search.toLowerCase()) ||
      employee.email.toLowerCase().includes(search.toLowerCase()) ||
      employee.position.toLowerCase().includes(search.toLowerCase())
    );
  }

  if (department) {
    filteredEmployees = filteredEmployees.filter(
      (employee) =>
        employee.department.toLowerCase() === department.toLowerCase()
    );
  }

  res.json({
    total: filteredEmployees.length,
    employees: filteredEmployees
  });
});

// Get employee by ID
app.get("/api/employees/:id", (req, res) => {
  const employee = employees.find(
    (emp) => emp.id === Number(req.params.id)
  );

  if (!employee) {
    return res.status(404).json({
      message: "Employee not found"
    });
  }

  res.json(employee);
});

// Get all departments
app.get("/api/departments", (req, res) => {
  const departments = [
    ...new Set(employees.map((employee) => employee.department))
  ];

  res.json(departments);
});

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({
    message: "Route not found"
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`${APP_NAME} running on port ${PORT}`);
  console.log(`Environment: ${APP_ENV}`);
});
