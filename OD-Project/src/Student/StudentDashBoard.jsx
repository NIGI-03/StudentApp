import SideNavBar from "../Components/SideNavBar";
import { Outlet, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Container } from "react-bootstrap";

export const studentLinks = [
  { path: "newform", label: "New Request", icon: "bi bi-plus-circle-fill" },
  { path: "history", label: "History", icon: "bi bi-clock-history" },
  { path: "status", label: "Status", icon: "bi bi-activity" },
];

function StudentDashboard() {
  const [studentName, setStudentName] = useState("");
  const navigate = useNavigate();
  const regNo = localStorage.getItem("studentRegNo");

  useEffect(() => {
    if (regNo) {
      fetch(`http://localhost:9090/student/details/${regNo}`)
        .then((res) => {
             if(res.ok) return res.json();
             throw new Error("Failed to fetch");
        })
        .then((data) => setStudentName(data.name))
        .catch((err) => console.error("Error fetching student details:", err));
    }
  }, [regNo]);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/student/login");
  };

  return (
    <div className="d-flex flex-column flex-lg-row">
      <SideNavBar 
          portalName="Student" 
          links={studentLinks} 
          userName={studentName} 
          onLogout={handleLogout}
      />
      <main className="flex-grow-1 p-3 p-lg-4">
        <Container fluid>
          <Outlet />
        </Container>
      </main>
    </div>
  );
}

export default StudentDashboard;
