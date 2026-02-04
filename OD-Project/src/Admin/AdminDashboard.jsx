import { useEffect, useState } from "react";
import { Container, Row, Col, Card, Table, Button, Badge } from "react-bootstrap";

function AdminDashboard({ adminName, adminRole }) {
  const [counts, setCounts] = useState({});
  const [pendingList, setPendingList] = useState([]);

  const loadData = () => {
    fetch(`http://localhost:9090/admin/counts/${adminName}/${adminRole}`)
      .then(res => res.json())
      .then(setCounts);

    fetch(`http://localhost:9090/admin/pending/${adminName}/${adminRole}`)
      .then(res => res.json())
      .then(setPendingList);
  };

  useEffect(() => {
    if (adminName && adminRole) loadData();
  }, [adminName, adminRole]);

  const updateStatus = (id, status) => {
    setPendingList(prev => prev.filter(item => item.sno !== id));
    
    fetch(`http://localhost:9090/admin/update-status/${id}/${status}/${adminRole}`, {
      method: "PUT"
    }).then(() => loadData());
  };

  return (
    <Container fluid className="py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold text-primary mb-0">Dashboard Overview</h3>
        <Badge bg="info" className="p-2 px-3 fs-6 rounded-pill">
          <i className="bi bi-person-badge me-2"></i>
          {adminRole}: {adminName}
        </Badge>
      </div>

      <Row className="g-3 mb-4">
        <Col md={4}>
          <Card className="border-0 shadow-sm rounded-4 bg-primary text-white text-center p-3 h-100">
            <h2 className="fw-bold mb-0">{counts.pending || 0}</h2>
            <div className="small opacity-75 fw-semibold">Pending Requests</div>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="border-0 shadow-sm rounded-4 bg-success text-white text-center p-3 h-100">
            <h2 className="fw-bold mb-0">{counts.approved || 0}</h2>
            <div className="small opacity-75 fw-semibold">Approved Requests</div>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="border-0 shadow-sm rounded-4 bg-danger text-white text-center p-3 h-100">
            <h2 className="fw-bold mb-0">{counts.rejected || 0}</h2>
            <div className="small opacity-75 fw-semibold">Rejected Requests</div>
          </Card>
        </Col>
      </Row>

      <Card className="border-0 shadow-sm rounded-4 overflow-hidden">
        <Card.Header className="bg-white py-3">
          <h5 className="mb-0 fw-bold">Pending Approval Requests</h5>
        </Card.Header>
        <div className="table-responsive">
          <Table hover className="align-middle mb-0">
            <thead className="bg-light text-secondary small text-uppercase">
              <tr>
                <th className="ps-4">Student</th>
                <th>Details</th>
                <th>Duration</th>
                <th>Department</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {pendingList.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center py-5 text-muted">
                    <i className="bi bi-inbox fs-1 d-block mb-3 opacity-25"></i>
                    No Pending Requests Found
                  </td>
                </tr>
              ) : (
                pendingList.map(item => (
                  <tr key={item.sno}>
                    <td className="ps-4">
                      <div className="fw-bold text-dark">{item.name}</div>
                      <div className="small text-muted">{item.regNo}</div>
                    </td>
                    <td>
                      <div className="text-truncate" style={{maxWidth: '250px'}} title={item.reason}>
                        {item.reason}
                      </div>
                    </td>
                    <td>
                      <Badge bg="light" text="dark" className="border">
                        {item.fromDate} <i className="bi bi-arrow-right mx-1"></i> {item.toDate}
                      </Badge>
                    </td>
                    <td>{item.deptName}</td>
                    <td className="text-center pe-4">
                      <div className="d-flex justify-content-center gap-2">
                        <Button
                          variant="success"
                          size="sm"
                          className="px-3 rounded-pill fw-bold"
                          onClick={() => updateStatus(item.sno, "APPROVED")}
                        >
                          Approve
                        </Button>
                        <Button
                          variant="outline-danger"
                          size="sm"
                          className="px-3 rounded-pill fw-bold"
                          onClick={() => updateStatus(item.sno, "REJECTED")}
                        >
                          Reject
                        </Button>
                      </div>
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

export default AdminDashboard;
