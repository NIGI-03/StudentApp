import { useEffect, useState } from "react";
import { Container, Row, Col, Card, Table, ButtonGroup, Button, Badge } from "react-bootstrap";
import FormInput from "../Components/FormInput";

function AdminHistory() {
  const [view, setView] = useState("ACCEPTED"); // ACCEPTED or REJECTED
  const [forms, setForms] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterSem, setFilterSem] = useState("");
  const adminName = localStorage.getItem("adminName");
  const adminRole = localStorage.getItem("role");

  useEffect(() => {
    if (adminName && adminRole) {
        const status = view === "ACCEPTED" ? "APPROVED" : "REJECTED";
        fetch(`http://localhost:9090/admin/forms/${adminName}/${adminRole}/${status}`)
         .then((res) => {
             if(!res.ok) throw new Error("API not found");
             return res.json();
         })
         .then((data) => setForms(data))
         .catch((err) => console.error(err));
    }
  }, [adminName, adminRole, view]);

  const filteredForms = forms.filter(f => {
    const matchesSearch = f.regNo?.toString().includes(searchTerm);
    const matchesSem = filterSem === "" || f.sem === filterSem;
    return matchesSearch && matchesSem;
  });

  const studentCountBySem = filterSem ? filteredForms.length : 0;

  return (
    <Container fluid className="py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold text-primary mb-1">Action History</h3>
          {filterSem && (
            <Badge bg="info" className="px-3 py-2 fs-6 shadow-sm">
              Total Students (Sem {filterSem}): {studentCountBySem}
            </Badge>
          )}
        </div>
        <ButtonGroup className="shadow-sm">
          <Button 
              variant={view === "ACCEPTED" ? "success" : "outline-success"}
              onClick={() => setView("ACCEPTED")}
              className="px-4 fw-bold"
          >
              <i className="bi bi-check-circle me-2"></i>Approved
          </Button>
          <Button 
              variant={view === "REJECTED" ? "danger" : "outline-danger"}
              onClick={() => setView("REJECTED")}
              className="px-4 fw-bold"
          >
              <i className="bi bi-x-circle me-2"></i>Rejected
          </Button>
        </ButtonGroup>
      </div>

      <Card className="border-0 shadow-sm rounded-4 overflow-hidden">
        <Card.Header className="bg-white py-4 border-bottom">
          <Row className="align-items-center g-3">
            <Col md={4}>
              <h5 className="mb-0 fw-bold">List of {view === "ACCEPTED" ? "Approved" : "Rejected"} Requests</h5>
            </Col>
            <Col md={4}>
              <FormInput
                type="text"
                placeholder="Search by Register Number..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="shadow-sm"
              />
            </Col>
            <Col md={4}>
              <select
                value={filterSem}
                onChange={(e) => setFilterSem(e.target.value)}
                className="shadow-sm"
              >
                <option value="">-- Filter by Semester --</option>
                {["I", "II", "III", "IV", "V", "VI", "VII", "VIII"].map(s => (
                  <option key={s} value={s}>Semester {s}</option>
                ))}
              </select>
            </Col>
          </Row>
        </Card.Header>
        <div className="table-responsive">
          <Table hover className="align-middle mb-0">
            <thead className="bg-light text-secondary small text-uppercase">
              <tr>
                <th className="ps-4">#</th>
                <th>Student Details</th>
                <th>Academic Info</th>
                <th>Reason</th>
                <th>Duration</th>
                <th className="text-center">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredForms.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-5 text-muted">
                    <i className="bi bi-clock-history fs-1 d-block mb-3 opacity-25"></i>
                    No history records found for this criteria.
                  </td>
                </tr>
              ) : (
                filteredForms.map((f, i) => (
                  <tr key={f.sno || i}>
                    <td className="ps-4 text-muted">{i + 1}</td>
                    <td>
                      <div className="fw-bold text-dark">{f.name}</div>
                      <small className="text-muted">Reg No: {f.regNo}</small>
                    </td>
                    <td>
                      <div>Year: <span className="fw-semibold">{f.year}</span></div>
                      <small className="text-muted text-uppercase">Sem: {f.sem}</small>
                    </td>
                    <td>
                      <div className="text-truncate" style={{maxWidth: '200px'}} title={f.reason}>
                        {f.reason}
                      </div>
                    </td>
                    <td>
                      <small className="text-muted fw-semibold d-block">
                        {f.fromDate}
                      </small>
                      <i className="bi bi-arrow-down text-info mx-1 small"></i>
                      <small className="text-muted fw-semibold d-block">
                        {f.toDate}
                      </small>
                    </td>
                    <td className="text-center">
                      <Badge bg={view === "ACCEPTED" ? "success" : "danger"} pill className="px-3">
                        {view === "ACCEPTED" ? "Approved" : "Rejected"}
                      </Badge>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </Table>
        </div>
      </Card>
    </Container>
  );
}

export default AdminHistory;
