import { useEffect, useState } from "react";
import { Container, Row, Col, Card, Badge, Table } from "react-bootstrap";

function Analytics() {
  const [forms, setForms] = useState([]);
  const adminName = localStorage.getItem("adminName");
  const adminRole = localStorage.getItem("role");

  const fetchAll = () => {
    if (adminName && adminRole) {
      fetch(`http://localhost:9090/admin/all-forms/${adminName}/${adminRole}`)
        .then((res) => res.json())
        .then((data) => {
             const sortedData = [...data].reverse();
             setForms(sortedData);
        })
        .catch((err) => console.error("Error fetching forms:", err));
    }
  };

  useEffect(() => {
    fetchAll();
  }, [adminName, adminRole]);

  const getStatusBadge = (status) => {
    const s = status?.toUpperCase();
    if (s === "APPROVED") return <Badge bg="success" className="px-2 small"><i className="bi bi-check-circle me-1"></i>Approved</Badge>;
    if (s === "REJECTED") return <Badge bg="danger" className="px-2 small"><i className="bi bi-x-circle me-1"></i>Rejected</Badge>;
    return <Badge bg="warning" text="dark" className="px-2 small"><i className="bi bi-clock me-1"></i>Pending</Badge>;
  };

  return (
    <Container className="py-4">
      <h3 className="mb-4 text-primary fw-bold">Student Tracking & Analytics</h3>
      {forms.length === 0 ? (
        <Card className="text-center p-5 border-0 shadow-sm rounded-4">
          <div className="mb-3 text-muted">
            <i className="bi bi-search fs-1"></i>
          </div>
          <p className="text-muted">No records found.</p>
        </Card>
      ) : (
        <Row className="g-4">
           {forms.map((item, index) => (
            <Col key={item.sno || index} xs={12}>
              <Card className="shadow-sm border-0 rounded-4 overflow-hidden border-start border-4 border-info">
                <Card.Body className="p-3">
                  <Row className="align-items-center g-3">
                    <Col md={3}>
                      <div className="fw-bold text-dark">{item.name}</div>
                      <div className="small text-muted">{item.regNo}</div>
                    </Col>
                    <Col md={3}>
                      <div className="small text-muted text-uppercase fw-bold mb-1" style={{fontSize: '0.7rem'}}>Reason/Details</div>
                      <div className="small text-truncate" title={item.reason} style={{maxWidth: '200px'}}>
                        {item.reason}
                      </div>
                    </Col>
                    <Col md={2}>
                      <div className="small text-muted text-uppercase fw-bold mb-1" style={{fontSize: '0.7rem'}}>Duration</div>
                      <div className="small fw-bold text-primary">
                        {item.fromDate} <br /> to {item.toDate}
                      </div>
                    </Col>
                    <Col md={4}>
                      <div className="d-flex justify-content-between gap-2 text-center">
                        <div className="flex-fill">
                          <small className="d-block text-muted mb-1" style={{fontSize: '0.65rem'}}>Mentor</small>
                          {getStatusBadge(item.mentorStatus)}
                        </div>
                        <div className="flex-fill">
                          <small className="d-block text-muted mb-1" style={{fontSize: '0.65rem'}}>Advisor</small>
                          {getStatusBadge(item.advisorStatus)}
                        </div>
                        <div className="flex-fill">
                          <small className="d-block text-muted mb-1" style={{fontSize: '0.65rem'}}>HOD</small>
                          {getStatusBadge(item.hodStatus)}
                        </div>
                      </div>
                    </Col>
                  </Row>
                  
                  {item.overallStatus && (
                    <div className={`mt-3 pt-2 border-top text-center small fw-bold ${item.overallStatus === "APPROVED" ? 'text-success' : 'text-danger'}`}>
                      {item.overallStatus === "APPROVED" ? <><i className="bi bi-star-fill me-1"></i>Final Approval</> : 
                       item.overallStatus === "REJECTED" ? <><i className="bi bi-x-octagon-fill me-1"></i>Rejected</> : null}
                    </div>
                  )}
                </Card.Body>
              </Card>
            </Col>
           ))}
        </Row>
      )}
    </Container>
  );
}

export default Analytics;
