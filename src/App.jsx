import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [employees, setEmployees] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [error, setError] = useState(false);

  const rowsPerPage = 10;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(
          "https://geektrust.s3-ap-southeast-1.amazonaws.com/adminui-problem/members.json"
        );
        if (!res.ok) throw new Error("Network error");
        const data = await res.json();
        setEmployees(data);
      } catch (e) {
        setError(true);
        alert("failed to fetch data");
      }
    };
    fetchData();
  }, []);

  const totalPages = Math.ceil(employees.length / rowsPerPage);

  const startIndex = (currentPage - 1) * rowsPerPage;
  const currentData = employees.slice(startIndex, startIndex + rowsPerPage);

  const handlePrevious = () => {
    // extra guard ensures we never go below page 1
    setCurrentPage((prev) => (prev > 1 ? prev - 1 : prev));
  };

  const handleNext = () => {
    // extra guard ensures we never go beyond last page
    setCurrentPage((prev) => (prev < totalPages ? prev + 1 : prev));
  };

  return (
    <div className="App">
      <h2>Employee Data Table</h2>

      {error ? (
        <p>Failed to load data</p>
      ) : (
        <>
          <table border="1" cellPadding="10" cellSpacing="0">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
              </tr>
            </thead>
            <tbody>
              {currentData.map((emp) => (
                <tr key={emp.id}>
                  <td>{emp.id}</td>
                  <td>{emp.name}</td>
                  <td>{emp.email}</td>
                  <td>{emp.role}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="pagination">
            {/* Remove disabled attribute — just control clickability */}
            <button
              onClick={handlePrevious}
              style={{
                opacity: currentPage === 1 ? 0.5 : 1,
                pointerEvents: currentPage === 1 ? "none" : "auto",
              }}
            >
              Previous
            </button>

            <span className="page-info">{currentPage}</span>

            <button
              onClick={handleNext}
              style={{
                opacity: currentPage === totalPages ? 0.5 : 1,
                pointerEvents: currentPage === totalPages ? "none" : "auto",
              }}
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default App;
