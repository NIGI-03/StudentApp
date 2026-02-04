import SideNavBar from "../Components/SideNavBar";
import { Outlet, useNavigate } from "react-router-dom";
import { Container } from "react-bootstrap";

export const adminLinks = [
  { path: "dashboard", label: "Dashboard", icon: "bi bi-speedometer2" },
  { path: "history", label: "History", icon: "bi bi-clock-history" },
  { path: "analytics", label: "Analytics", icon: "bi bi-bar-chart-line" },
  { path: "settings", label: "Settings", icon: "bi bi-gear" },
];

function Outlets({ adminName }) {
  const navigate = useNavigate();

  const handleLogout = () => {
      localStorage.clear();
      navigate("/admin/login");
  };

  return (
    <div className="d-flex flex-column flex-lg-row">
      <SideNavBar 
        portalName="Admin" 
        links={adminLinks} 
        userName={adminName}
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

export default Outlets;
