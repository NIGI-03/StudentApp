import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";

function AdminLogin({ setAdminName, setAdminRole }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [selectedRole, setSelectedRole] = useState("");
  const [roleError, setRoleError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedRole) {
      setRoleError("Select one role");
      return;
    }

    const data = { email, password, role: selectedRole };

    try {
      const res = await fetch("http://localhost:9090/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        alert(await res.text());
        return;
      }

      const result = await res.json();

      setAdminName(result.name);
      setAdminRole(result.role);

      localStorage.setItem("adminName", result.name);
      localStorage.setItem("role", result.role);

      navigate("/admin/outlet");
    } catch (err) {
      alert("Backend not running");
      console.error(err);
    }
  };

  return (
    <Container className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <Row className="w-100 justify-content-center">
        <Col xs={12} sm={8} md={6} lg={4}>
          <Card className="shadow-lg p-4 border-0 rounded-4">
            <Card.Body>
              <h3 className="text-center mb-4 text-primary fw-bold">Admin Portal</h3>
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3" controlId="email">
                  <Form.Label className="fw-semibold">Email Address</Form.Label>
                  <Form.Control
                    type="email"
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3" controlId="password">
                  <Form.Label className="fw-semibold">Password</Form.Label>
                  <Form.Control
                    type="password"
                    placeholder="********"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </Form.Group>

                <Form.Label className="fw-semibold mb-2">Select Role</Form.Label>
                <div className="mb-4">
                  {["ADVISOR", "MENTOR", "HOD"].map((r) => (
                    <Form.Check
                      inline
                      label={r}
                      name="role"
                      type="radio"
                      id={`role-${r}`}
                      key={r}
                      checked={selectedRole === r}
                      onChange={() => setSelectedRole(r)}
                      className="small"
                    />
                  ))}
                </div>

                {roleError && <div className="alert alert-danger py-2 small">{roleError}</div>}

                <Button variant="primary" type="submit" className="w-100 py-2 fw-bold shadow-sm mb-3">
                  Login
                </Button>
              </Form>

              <div className="text-center border-top pt-3">
                <Link to="/forgotpassword?type=admin" className="text-decoration-none text-muted small">
                  Forgot Password?
                </Link>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default AdminLogin;
