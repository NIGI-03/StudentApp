import { useState } from "react";
import { Form, Button, Row, Col, Card, Container, Badge } from "react-bootstrap";

function AddAdmin() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [dept, setDept] = useState("");
  const [phone, setPhone] = useState("");
  const [createPassword, setCreatePassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [roles, setRoles] = useState([]);

  const [passwordError, setPasswordError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [roleError, setRoleError] = useState("");

  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const handleRoleChange = (role) => {
    if (roles.includes(role)) {
      setRoles(roles.filter((r) => r !== role));
      setRoleError("");
    } else {
      if (roles.length >= 2) {
        setRoleError("Maximum two roles can be assigned");
        return;
      }
      setRoles([...roles, role]);
      setRoleError("");
    }
  };

  const validate = () => {
    let isValid = true;
    setPasswordError("");
    setEmailError("");
    setRoleError("");

    if (roles.length === 0) {
      setRoleError("Select at least one role");
      isValid = false;
    }

    if (!emailRegex.test(email)) {
      setEmailError("Enter a valid email address");
      isValid = false;
    }

    if (!passwordRegex.test(createPassword)) {
      setPasswordError("Password must be at least 8 chars with upper, lower, digit & special char");
      isValid = false;
    } else if (createPassword !== confirmPassword) {
      setPasswordError("Passwords do not match");
      isValid = false;
    }

    return isValid;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const registerData = {
      name,
      phone,
      dept,
      email,
      password: createPassword,
      role: roles.join(","),
    };

    fetch("http://localhost:9090/admin/save", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(registerData),
    })
      .then((res) => res.text())
      .then(() => {
        alert("Admin Added successfully");
        setName("");
        setEmail("");
        setDept("");
        setPhone("");
        setCreatePassword("");
        setConfirmPassword("");
        setRoles([]);
      })
      .catch((err) => console.error(err));
  };

  return (
    <Container className="py-2">
      <Card className="border-0 shadow-sm rounded-4">
        <Card.Body className="p-4">
          <div className="d-flex align-items-center mb-4">
            <div className="bg-info-subtle text-info rounded-circle p-3 me-3">
              <i className="bi bi-shield-lock-fill fs-4"></i>
            </div>
            <div>
              <h4 className="fw-bold mb-0">Add New Administrator</h4>
              <p className="text-muted small mb-0">Create a new admin account with specific portal roles</p>
            </div>
          </div>

          <Form onSubmit={handleSubmit}>
            <Row className="g-3">
              <Col md={12}>
                <Form.Group id="adminNameGroup">
                  <Form.Label className="small fw-bold">Full Name</Form.Label>
                  <Form.Control 
                    type="text" 
                    placeholder="Enter full name" 
                    value={name} 
                    onChange={(e) => setName(e.target.value)} 
                    required 
                    className="rounded-3"
                  />
                </Form.Group>
              </Col>

              <Col md={12}>
                <Form.Group id="roleGroup" className="p-3 bg-light rounded-3">
                  <Form.Label className="small fw-bold mb-3 d-block italic">Assign Roles (Max 2)</Form.Label>
                  <div className="d-flex flex-wrap gap-4">
                    {["ADVISOR", "MENTOR", "HOD"].map((role) => (
                      <Form.Check 
                        key={role}
                        type="checkbox"
                        id={`role-${role}`}
                        label={role}
                        checked={roles.includes(role)}
                        onChange={() => handleRoleChange(role)}
                        className="fw-semibold"
                      />
                    ))}
                  </div>
                  {roleError && <div className="text-danger small mt-2 fw-bold"><i className="bi bi-exclamation-triangle me-1"></i>{roleError}</div>}
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group id="adminDeptGroup">
                  <Form.Label className="small fw-bold">Department</Form.Label>
                  <Form.Select 
                    value={dept} 
                    onChange={(e) => setDept(e.target.value)} 
                    required 
                    className="rounded-3"
                  >
                    <option value="">Select Department</option>
                    <option value="CSE">CSE</option>
                    <option value="IT">IT</option>
                    <option value="CSBS">CSBS</option>
                    <option value="AIDS">AIDS</option>
                    <option value="EEE">EEE</option>
                  </Form.Select>
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group id="adminEmailGroup">
                  <Form.Label className="small fw-bold">Email Address</Form.Label>
                  <Form.Control 
                    type="email" 
                    placeholder="admin@example.com" 
                    value={email} 
                    onChange={(e) => setEmail(e.target.value)} 
                    isInvalid={!!emailError}
                    required
                    className="rounded-3"
                  />
                  <Form.Control.Feedback type="invalid">{emailError}</Form.Control.Feedback>
                </Form.Group>
              </Col>

              <Col md={12}>
                <Form.Group id="adminPhoneGroup">
                  <Form.Label className="small fw-bold">Phone Number</Form.Label>
                  <Form.Control 
                    type="number" 
                    placeholder="Enter phone number" 
                    value={phone} 
                    onChange={(e) => setPhone(e.target.value)} 
                    required
                    className="rounded-3"
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group id="adminPassGroup">
                  <Form.Label className="small fw-bold">Create Password</Form.Label>
                  <Form.Control 
                    type="password" 
                    placeholder="Min. 8 characters" 
                    value={createPassword} 
                    onChange={(e) => setCreatePassword(e.target.value)} 
                    isInvalid={!!passwordError}
                    required
                    className="rounded-3"
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group id="adminConfirmPassGroup">
                  <Form.Label className="small fw-bold">Confirm Password</Form.Label>
                  <Form.Control 
                    type="password" 
                    placeholder="Repeat password" 
                    value={confirmPassword} 
                    onChange={(e) => setConfirmPassword(e.target.value)} 
                    isInvalid={!!passwordError}
                    required
                    className="rounded-3"
                  />
                  <Form.Control.Feedback type="invalid">{passwordError}</Form.Control.Feedback>
                </Form.Group>
              </Col>
            </Row>

            <div className="mt-4 pt-3 border-top">
              <Button type="submit" variant="info" className="px-5 py-2 fw-bold rounded-pill text-white">
                Register Admin
              </Button>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default AddAdmin;
