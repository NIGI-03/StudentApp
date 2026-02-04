import { useState, useEffect } from "react";
import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";
import dept from "../object/departments";
import staff from "../object/staff";

function NewForm() {
  const [deptName, setDeptName] = useState("");
  const [advisorName, setAdvisorName] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [hodName, setHodName] = useState("");
  const [mentorName, setMetorName] = useState("");
  const [name, setName] = useState("");
  const [reason, setReason] = useState("");
  const [year, setYear] = useState("");
  const [sem,SetSem] = useState("");
  const [regNo, setRegNo] = useState("");

  useEffect(() => {
    const storedRegNo = localStorage.getItem("studentRegNo");
    if (storedRegNo) {
        setRegNo(storedRegNo);
        fetch(`http://localhost:9090/student/details/${storedRegNo}`)
            .then(res => res.json())
            .then(data => setName(data.name || ""))
            .catch(err => console.error(err));
    }
  }, []);

  function handle(e) {
    e.preventDefault(); 

    const newFormData = {
      name,
      advisorName,
      deptName,
      fromDate,
      toDate,
      mentorName,
      hodName,
      reason,
      regNo,
      sem,
      year,
    };

    fetch("http://localhost:9090/student/newform", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newFormData),
    })
      .then((res) => {
        if (!res.ok) throw new Error("HTTP error");
        return res.json();
      })
      .then(() => {
          alert("Form Submitted");
          setDeptName("");
          setAdvisorName("");
          setFromDate("");
          setToDate("");
          setHodName("");
          setMetorName("");
          setReason("");
          setYear("");
          setSem("");
      })
      .catch((err) => console.error("Fetch error:", err));
  }

  return (
    <Container className="py-4">
      <Card className="shadow-sm border-0 rounded-3 p-4">
        <h2 className="text-center mb-4 text-primary fw-bold">New On-Duty Application</h2>
        <Form onSubmit={handle}>
          <Row className="mb-3">
            <Col md={6} className="mb-3 mb-md-0">
              <Form.Group controlId="fullName">
                <Form.Label className="fw-semibold">Full Name</Form.Label>
                <Form.Control
                  type="text"
                  value={name}
                  readOnly
                  disabled
                  className="bg-light"
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group controlId="regNo">
                <Form.Label className="fw-semibold">Register Number</Form.Label>
                <Form.Control
                  type="number"
                  value={regNo}
                  readOnly
                  disabled
                  className="bg-light"
                />
              </Form.Group>
            </Col>
          </Row>

          <Row className="mb-3">
            <Col md={6} className="mb-3 mb-md-0">
              <Form.Group controlId="department">
                <Form.Label className="fw-semibold">Department</Form.Label>
                <Form.Select
                  value={deptName}
                  onChange={(e) => setDeptName(e.target.value)}
                  required
                >
                  <option value="">--Select Department--</option>
                  {dept.map((i) => (
                    <option key={i} value={i}>
                      {i}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group controlId="year">
                <Form.Label className="fw-semibold">Year</Form.Label>
                <Form.Select
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  required
                >
                  <option value="">--Select Year--</option>
                  <option value="I">I</option>
                  <option value="II">II</option>
                  <option value="III">III</option>
                  <option value="IV">IV</option>
                </Form.Select>
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group controlId="sem">
                <Form.Label className="fw-semibold">Sem</Form.Label>
                <Form.Select
                  value={sem}
                  onChange={(e) => SetSem(e.target.value)}
                  required
                >
                  <option value="">--Select Sem--</option>
                  <option value="I">I</option>
                  <option value="II">II</option>
                  <option value="III">III</option>
                  <option value="IV">IV</option>
                  <option value="V">V</option>
                  <option value="VI">VI</option>
                  <option value="VII">VII</option>
                  <option value="VIII">VIII</option>
                </Form.Select>
              </Form.Group>
            </Col>
          </Row>

          <div className="mt-4 mb-2">
            <h5 className="text-secondary border-bottom pb-2">REQUEST DETAILS</h5>
          </div>

          <Row className="mb-3">
            <Col md={6} className="mb-3 mb-md-0">
              <Form.Group controlId="fromDate">
                <Form.Label className="fw-semibold">From Date</Form.Label>
                <Form.Control
                  type="date"
                  onChange={(e) => setFromDate(e.target.value)}
                  required
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group controlId="toDate">
                <Form.Label className="fw-semibold">To Date</Form.Label>
                <Form.Control
                  type="date"
                  onChange={(e) => setToDate(e.target.value)}
                  required
                />
              </Form.Group>
            </Col>
          </Row>

          <Form.Group className="mb-4" controlId="reason">
            <Form.Label className="fw-semibold">Reason</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              placeholder="State the reason for OD..."
              onChange={(e) => setReason(e.target.value)}
              required
            />
          </Form.Group>
          
          <Row className="mb-4">
            <Col lg={4} md={6} className="mb-3">
              <Form.Group controlId="advisor">
                <Form.Label className="fw-semibold">Class Advisor</Form.Label>
                <Form.Select
                  value={advisorName}
                  onChange={(e) => setAdvisorName(e.target.value)}
                  disabled={!deptName}
                  required
                >
                  <option value="">--Select Advisor--</option>
                  {(staff[deptName]?.advisor || []).map((n, idx) => (
                    <option key={idx} value={n}>
                      {n}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>
            </Col>

            <Col lg={4} md={6} className="mb-3">
              <Form.Group controlId="mentor">
                <Form.Label className="fw-semibold">Mentor</Form.Label>
                <Form.Select
                  value={mentorName}
                  onChange={(e) => setMetorName(e.target.value)}
                  disabled={!deptName}
                  required
                >
                  <option value="">--Select Mentor--</option>
                  {(staff[deptName]?.mentor || []).map((n, i) => (
                    <option key={i} value={n}>
                      {n}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>
            </Col>

            <Col lg={4} md={6} className="mb-3">
              <Form.Group controlId="hod">
                <Form.Label className="fw-semibold">HOD</Form.Label>
                <Form.Select
                  value={hodName}
                  onChange={(e) => setHodName(e.target.value)}
                  disabled={!deptName}
                  required
                >
                  <option value="">--Select HOD--</option>
                  {(staff[deptName]?.hod || []).map((n, i) => (
                    <option key={i} value={n}>
                      {n}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>
            </Col>
          </Row>

          <div className="text-center">
            <Button variant="primary" type="submit" className="w-50 py-2 fw-bold shadow-sm">
              Submit Application
            </Button>
          </div>
        </Form>
      </Card>
    </Container>
  );
}

export default NewForm;
