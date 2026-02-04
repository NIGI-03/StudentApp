import { useEffect, useState } from "react";
import { Container, Row, Col, Card, Badge } from "react-bootstrap";

function Status() {
  const [history, setHistory] = useState([]);
  const regNo = localStorage.getItem("studentRegNo");

  useEffect(() => {
    if (regNo) {
      fetch("http://localhost:9090/student/history", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ regNo }),
      })
        .then((res) => res.json())
        .then((data) => {
             // LIFO
             const sortedData = [...data].reverse();
             setHistory(sortedData);
        })
        .catch((err) => console.error("Error fetching history:", err));
    }
  }, [regNo]);

  const getStatusBadge = (status) => {
    const s = status?.toUpperCase();
    if (s === "APPROVED") return <Badge bg="success" className="px-3"><i className="bi bi-check-circle me-1"></i>Approved</Badge>;
    if (s === "REJECTED") return <Badge bg="danger" className="px-3"><i className="bi bi-x-circle me-1"></i>Rejected</Badge>;
    return <Badge bg="warning" text="dark" className="px-3"><i className="bi bi-clock me-1"></i>Pending</Badge>;
  };

  return (
    <Container className="py-2 py-lg-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="text-primary fw-bold mb-0">My Applications</h3>
        <Badge bg="primary" pill className="px-3 py-2">Total: {history.length}</Badge>
      </div>
      
      {history.length === 0 ? (
        <Card className="text-center p-5 border-0 shadow-sm rounded-4">
          <div className="mb-3 text-muted">
            <i className="bi bi-file-earmark-text fs-1"></i>
          </div>
          <p className="text-muted">No active applications found.</p>
        </Card>
      ) : (
        <Row className="g-4">
          {history.map((item, index) => (
            <Col key={item.id || index} xs={12}>
              <Card className="shadow-sm border-0 rounded-4 overflow-hidden border-start border-4 border-primary">
                <Card.Body className="p-3 p-md-4">
                  <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
                    <div className="flex-grow-1">
                      <div className="d-flex align-items-center gap-2 mb-1">
                        <Badge bg="primary-subtle" text="primary" className="fw-bold">
                          #{history.length - index}
                        </Badge>
                        <h5 className="mb-0 fw-bold">{item.reason}</h5>
                      </div>
                      <div className="text-primary small fw-semibold">
                        <i className="bi bi-calendar3 me-2"></i>
                        {item.fromDate} <i className="bi bi-arrow-right mx-1"></i> {item.toDate}
                      </div>
                    </div>
                    
                    <div className="d-flex flex-wrap gap-2 justify-content-start justify-content-md-end align-items-center border-top border-md-top-0 pt-2 pt-md-0 mt-md-0">
                      <div className="text-center px-1 px-md-3 border-end border-md-end-1">
                        <small className="d-block text-muted mb-1 tiny-label">Mentor</small>
                        {getStatusBadge(item.mentorStatus)}
                      </div>
                      <div className="text-center px-1 px-md-3 border-end border-md-end-1">
                        <small className="d-block text-muted mb-1 tiny-label">Advisor</small>
                        {getStatusBadge(item.advisorStatus)}
                      </div>
                      <div className="text-center px-1 px-md-3">
                        <small className="d-block text-muted mb-1 tiny-label">HOD</small>
                        {getStatusBadge(item.hodStatus)}
                      </div>
                    </div>
                  </div>
                  
                  {item.overallStatus && (
                    <div className={`mt-3 pt-2 border-top text-center fw-bold ${item.overallStatus === "APPROVED" ? 'text-success' : item.overallStatus === "REJECTED" ? 'text-danger' : 'text-info'}`}>
                      {item.overallStatus === "APPROVED" ? <><i className="bi bi-check-all me-2"></i>Final Approval Received</> : 
                       item.overallStatus === "REJECTED" ? <><i className="bi bi-x-lg me-2"></i>Application Denied</> : 
                       <><i className="bi bi-gear-wide-connected me-2"></i>Processing...</>}
                    </div>
                  )}
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      )}
      <style>{`
        .tiny-label { font-size: 0.7rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; }
        @media (max-width: 768px) {
          .border-md-end-1 { border-right: none !important; }
        }
      `}</style>
    </Container>
  );
}

export default Status;