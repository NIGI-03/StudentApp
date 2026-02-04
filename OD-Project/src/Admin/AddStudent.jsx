import { useState } from "react";
import { Form, Button, Row, Col, Card, Container, InputGroup } from "react-bootstrap";

function AddStudent() {
  const [name, setName] = useState("");
  const [regNo, setRegNo] = useState("");
  const [email, setEmail] = useState("");
  const [year, setYear] = useState("");
  const [dept, setDept] = useState("");
  const [phone, setPhone] = useState("");
  const [createPassword, setCreatePassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [passwordError, setPasswordError] = useState("");
  const [regNoError, setRegNoError] = useState("");
  const [emailError, setEmailError] = useState("");

  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;
  const regNoRegex = /^6112\d+$/; 
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const validate = () => {
    let isValid = true;
    setPasswordError("");
    setRegNoError("");
    setEmailError("");

    if (!regNoRegex.test(regNo)) {
      setRegNoError("Register number must start with 6112");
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
      regNo: Number(regNo),
      phone,
      dept,
      year,
      email,
      password: createPassword,
    };

    fetch("http://localhost:9090/student/save", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(registerData),
    })
      .then((res) => res.text())
      .then(() => {
        alert("Student Added successfully");
        setName("");
        setRegNo("");
        setEmail("");
        setDept("");
        setPhone("");
        setYear("");
        setCreatePassword("");
        setConfirmPassword("");
      })
      .catch((err) => console.error(err));
  };

  return (
    <Container className="py-2">
      <Card className="border-0 shadow-sm rounded-4">
        <Card.Body className="p-4">
          <div className="d-flex align-items-center mb-4">
            <div className="bg-primary-subtle text-primary rounded-circle p-3 me-3">
              <i className="bi bi-person-plus-fill fs-4"></i>
            </div>
            <div>
              <h4 className="fw-bold mb-0">Register New Student</h4>
              <p className="text-muted small mb-0">Create a new student account in the portal</p>
            </div>
          </div>

          <Form onSubmit={handleSubmit}>
            <Row className="g-3">
              <Col md={6}>
                <Form.Group id="studentNameGroup">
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
              
              <Col md={6}>
                <Form.Group id="regNoGroup">
                  <Form.Label className="small fw-bold">Register Number</Form.Label>
                  <Form.Control 
                    type="number" 
                    placeholder="6112..." 
                    value={regNo} 
                    onChange={(e) => setRegNo(e.target.value)} 
                    isInvalid={!!regNoError}
                    required
                    className="rounded-3"
                  />
                  <Form.Control.Feedback type="invalid">{regNoError}</Form.Control.Feedback>
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group id="yearGroup">
                  <Form.Label className="small fw-bold">Year</Form.Label>
                  <Form.Select 
                    value={year} 
                    onChange={(e) => setYear(e.target.value)} 
                    required 
                    className="rounded-3"
                  >
                    <option value="">Select Year</option>
                    <option>I</option>
                    <option>II</option>
                    <option>III</option>
                    <option>IV</option>
                  </Form.Select>
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group id="deptGroup">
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
                <Form.Group id="emailGroup">
                  <Form.Label className="small fw-bold">Email Address</Form.Label>
                  <Form.Control 
                    type="email" 
                    placeholder="name@example.com" 
                    value={email} 
                    onChange={(e) => setEmail(e.target.value)} 
                    isInvalid={!!emailError}
                    required
                    className="rounded-3"
                  />
                  <Form.Control.Feedback type="invalid">{emailError}</Form.Control.Feedback>
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group id="phoneGroup">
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
                <Form.Group id="passwordGroup">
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
                <Form.Group id="confirmPasswordGroup">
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
              <Button type="submit" variant="primary" className="px-5 py-2 fw-bold rounded-pill">
                Register Student
              </Button>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default AddStudent;
