import { Outlet, useNavigate } from "react-router-dom";
import { Container, Row, Col, Card, Button } from "react-bootstrap";

function Settings() {
  const navigate = useNavigate();

  const settingCards = [
    { label: "Add Student", icon: "bi-person-plus-fill", path: "addstudent", color: "primary" },
    { label: "Add Admin", icon: "bi-shield-lock-fill", path: "addadmin", color: "info" },
    { label: "Edit Students", icon: "bi-people-fill", path: "editstudent", color: "success" },
    { label: "Edit Admins", icon: "bi-person-badge-fill", path: "editadmin", color: "warning" },
  ];

  return (
    <Container className="py-4">
      <div className="mb-5 text-center">
        <h2 className="fw-bold text-primary mb-2">Portal Management</h2>
        <p className="text-muted">Manage user accounts and system configurations</p>
      </div>

      <Row className="g-4 mb-5 justify-content-center">
        {settingCards.map((card, idx) => (
          <Col key={idx} xs={12} sm={6} lg={3}>
            <Card 
              className="h-100 border-0 shadow-sm rounded-4 text-center p-3 management-card"
              onClick={() => navigate(card.path)}
              style={{ cursor: 'pointer', transition: 'transform 0.2s' }}
            >
              <Card.Body className="d-flex flex-column align-items-center justify-content-center">
                <div className={`bg-${card.color}-subtle text-${card.color} rounded-circle p-4 mb-3`}>
                  <i className={`bi ${card.icon} fs-1`}></i>
                </div>
                <h5 className="fw-bold mb-2">{card.label}</h5>
                <Button variant={`outline-${card.color}`} size="sm" className="rounded-pill mt-2 px-3">
                  Go to {card.label}
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <Card className="border-0 shadow-sm rounded-4 bg-light p-3">
        <Card.Body>
          <Outlet />
        </Card.Body>
      </Card>

      <style>{`
        .management-card:hover { border-bottom: 4px solid var(--bs-primary) !important; transform: translateY(-5px); }
      `}</style>
    </Container>
  );
}

export default Settings;