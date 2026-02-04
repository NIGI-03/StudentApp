import { useEffect, useState } from "react";

function Status() {
  const [history, setHistory] = useState([]);
  const regNo = localStorage.getItem("studentRegNo");

  useEffect(() => {
    if (regNo) {
      fetch("http://localhost:9090/student/history", {
        method: "POST", // The controller uses @PostMapping("/history")
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ regNo }),
      })
        .then((res) => res.json())
        .then((data) => {
             // LIFO - Newest first
             // Assuming data is an array of objects with an ID or date.
             // If ID is auto-increment, sorting by ID desc is safest.
             // If we don't have ID, we rely on the order if DB returns insertion order, then reverse.
             const sortedData = [...data].reverse();
             setHistory(sortedData);
        })
        .catch((err) => console.error("Error fetching history:", err));
    }
  }, [regNo]);

  const getStatusBadge = (status) => {
    const s = status ? status.toUpperCase() : "PENDING";
    if (s === "APPROVED") return <span className="badge bg-success">Approved</span>;
    if (s === "REJECTED") return <span className="badge bg-danger">Rejected</span>;
    return <span className="badge bg-warning text-dark">Pending</span>; // or just bg-danger as user requested red button
  };

  // User requested: "three buttons namely advisor,mentor, hod in red button. if one of the is accept ... then particular person button should green"
  const StatusButton = ({ label, status }) => {
    const isApproved = status && status.toUpperCase() === "APPROVED";
    const colorClass = isApproved ? "btn-success" : "btn-danger"; // Green if approved, Red otherwise (Pending/Rejected)
    return (
      <button className={`btn ${colorClass} btn-sm me-1`} disabled>
        {label}
      </button>
    );
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">My Application History</h2>
      {history.length === 0 ? (
        <p>No history found.</p>
      ) : (
        <div className="table-responsive">
          <table className="table table-bordered table-hover">
            <thead className="table-light">
              <tr>
                <th>S.No</th>
                <th>Reason</th>
                <th>Dates</th>
                <th>Approval Status</th>
                <th>Overall</th>
              </tr>
            </thead>
            <tbody>
              {history.map((item, index) => (
                <tr key={item.sno || index}>
                  <td>{index + 1}</td>
                  <td>{item.reason}</td>
                  <td>
                    {item.fromDate} to {item.toDate}
                  </td>
                  <td>
                    <StatusButton label="Advisor" status={item.advisorStatus} />
                    <StatusButton label="Mentor" status={item.mentorStatus} />
                    <StatusButton label="HOD" status={item.hodStatus} />
                  </td>
                  <td>{getStatusBadge(item.overallStatus)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default Status;