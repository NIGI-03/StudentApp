import { useState } from "react";
import { Form, Button, Row, Col, Card, Container, InputGroup, Badge } from "react-bootstrap";

function EditAdmin() {
  const [searchEmail, setSearchEmail] = useState("");
  const [found, setFound] = useState(false);
  const [adminData, setAdminData] = useState(null);

  // Form states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [dept, setDept] = useState("");
  const [phone, setPhone] = useState("");
  const [roles, setRoles] = useState([]);
  const [roleError, setRoleError] = useState("");

  const handleSearch = () => {
    fetch(`http://localhost:9090/admin/search/admin/${searchEmail}`)
      .then((res) => {
        if (res.ok) return res.json();
        throw new Error("Administrator not found. Please verify the email.");
      })
      .then((data) => {
        setAdminData(data);
        setFound(true);
        setName(data.name);
        setEmail(data.email);
        setDept(data.dept);
        setPhone(data.phone);
        if (data.role) {
            setRoles(data.role.split(","));
        } else {
            setRoles([]);
        }
      })
      .catch((err) => {
        alert(err.message);
        setFound(false);
        setAdminData(null);
      });
  };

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

  const handleUpdate = (e) => {
    e.preventDefault();
    if (roles.length === 0) {
      setRoleError("Select at least one role");
      return;
    }

    const updateData = {
      ...adminData,
      name,
      phone,
      dept,
      email,
      role: roles.join(","),
      password: adminData.password 
    };

    fetch("http://localhost:9090/admin/save", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updateData),
    })
      .then((res) => res.text())
      .then(() => {
        alert("Admin Updated successfully");
      })
      .catch((err) => console.error(err));
  };

  return (
    <Container className="py-2">
      <Card className="border-0 shadow-sm rounded-4 mb-4">
        <Card.Body className="p-4">
          <div className="mb-4">
            <h4 className="fw-bold text-info mb-3">Manage Administrator</h4>
            <Form.Group id="searchAdminGroup">
              <Form.Label className="small fw-bold text-muted">Enter Admin Email</Form.Label>
              <InputGroup className="shadow-sm rounded-3">
                <InputGroup.Text className="bg-white border-end-0">
                  <i className="bi bi-envelope-at text-info"></i>
                </InputGroup.Text>
                <Form.Control
                  type="email"
                  placeholder="admin@example.com"
                  value={searchEmail}
                  onChange={(e) => setSearchEmail(e.target.value)}
                  className="border-start-0 ps-0 py-2"
                />
                <Button variant="info" onClick={handleSearch} className="px-4 fw-bold text-white">
                  Find Admin
                </Button>
              </InputGroup>
            </Form.Group>
          </div>
        </Card.Body>
      </Card>

      {found && (
        <Card className="border-0 shadow-sm rounded-4 border-top border-4 border-info">
          <Card.Body className="p-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h5 className="fw-bold mb-0">Admin Profile: {name}</h5>
              <Badge bg="info-subtle" text="info" pill className="px-3">Admin Found</Badge>
            </div>

            <Form onSubmit={handleUpdate}>
              <Row className="g-3">
                <Col md={12}>
                  <Form.Group id="editAdminNameGroup">
                    <Form.Label className="small fw-bold">Full Name</Form.Label>
                    <Form.Control 
                      type="text" 
                      value={name} 
                      onChange={(e) => setName(e.target.value)} 
                      required 
                      className="rounded-3"
                    />
                  </Form.Group>
                </Col>

                <Col md={12}>
                  <Form.Group id="editRoleGroup" className="p-3 bg-light rounded-3">
                    <Form.Label className="small fw-bold mb-3 d-block italic">Update Roles (Max 2)</Form.Label>
                    <div className="d-flex flex-wrap gap-4">
                      {["ADVISOR", "MENTOR", "HOD"].map((role) => (
                        <Form.Check 
                          key={role}
                          type="checkbox"
                          id={`edit-role-${role}`}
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
                  <Form.Group id="editAdminDeptGroup">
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
                  <Form.Group id="editAdminEmailGroup">
                    <Form.Label className="small fw-bold text-muted italic">Email Address (Fixed)</Form.Label>
                    <Form.Control 
                      type="email" 
                      value={email} 
                      readOnly 
                      className="rounded-3 bg-light opacity-75"
                    />
                  </Form.Group>
                </Col>

                <Col md={12}>
                  <Form.Group id="editAdminPhoneGroup">
                    <Form.Label className="small fw-bold">Phone Number</Form.Label>
                    <Form.Control 
                      type="number" 
                      value={phone} 
                      onChange={(e) => setPhone(e.target.value)} 
                      required
                      className="rounded-3"
                    />
                  </Form.Group>
                </Col>
              </Row>

              <div className="mt-4 pt-3 border-top">
                <Button type="submit" variant="info" className="px-5 py-2 fw-bold rounded-pill text-white">
                  <i className="bi bi-check-circle me-2"></i>Update Admin Profile
                </Button>
              </div>
            </Form>
          </Card.Body>
        </Card>
      )}
    </Container>
  );
}

export default EditAdmin;
