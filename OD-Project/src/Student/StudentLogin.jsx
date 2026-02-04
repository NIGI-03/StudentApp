import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";

function StudentLogin() {
  const navigate = useNavigate();
  const [regNo, setRegNo] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      regNo: Number(regNo),
      password
    };

    try {
      const res = await fetch("http://localhost:9090/student/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const text = await res.text();

      if (res.status === 200) {
        alert(text);
        localStorage.setItem("studentRegNo", regNo);
        navigate("/student/studentdashboard");
      } else if (res.status === 401) {
        alert("Invalid register number or password");
      } else {
        alert("Server error");
      }
    } catch (err) {
      alert("Backend not running");
    }
  };

  return (
    <Container className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <Row className="w-100 justify-content-center">
        <Col xs={12} sm={8} md={6} lg={4}>
          <Card className="shadow-lg p-4 border-0 rounded-4">
            <Card.Body>
              <h3 className="text-center mb-4 text-primary fw-bold">Student Portal</h3>
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3" controlId="regNo">
                  <Form.Label className="fw-semibold">Register Number</Form.Label>
                  <Form.Control
                    type="number"
                    placeholder="Enter Register No"
                    value={regNo}
                    onChange={(e) => setRegNo(e.target.value)}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-4" controlId="password">
                  <Form.Label className="fw-semibold">Password</Form.Label>
                  <Form.Control
                    type="password"
                    placeholder="********"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </Form.Group>

                <Button variant="primary" type="submit" className="w-100 py-2 fw-bold shadow-sm mb-3">
                  Login
                </Button>
              </Form>

              <div className="text-center border-top pt-3">
                <Link to="/forgotpassword?type=student" className="text-decoration-none text-muted small">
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

export default StudentLogin;

