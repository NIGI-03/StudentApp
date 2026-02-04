import { Link, useLocation } from "react-router-dom";
import { Navbar, Nav, Container, Offcanvas, Button } from "react-bootstrap";
import { useState } from "react";

function SideNavBar({ links, portalName, userName, onLogout }) {
  const [show, setShow] = useState(false);
  const location = useLocation();

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  return (
    <>
      {/* Top Navbar for Mobile/Small Screens */}
      <Navbar bg="primary" variant="dark" expand="lg" className="d-lg-none shadow-sm fixed-top">
        <Container fluid>
          <Navbar.Brand as={Link} to="#" className="fw-bold">
            {portalName} Portal
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="offcanvasNavbar" onClick={handleShow} />
        </Container>
      </Navbar>

      {/* Sidebar for Desktop */}
      <div className="d-none d-lg-flex flex-column p-3 vh-100 bg-white border-end shadow-sm" style={{ width: "260px", position: "fixed" }}>
        <h4 className="mb-4 text-primary fw-bold px-2">{portalName} Portal</h4>
        <Nav className="flex-column mb-auto">
          {links.map((link, idx) => (
            <Nav.Link
              key={idx}
              as={Link}
              to={link.path}
              active={location.pathname.includes(link.path)}
              className="mb-1 rounded-3 px-3 py-2"
            >
              <i className={`${link.icon} me-2`}></i> {link.label}
            </Nav.Link>
          ))}
        </Nav>
        <div className="mt-3 border-top pt-3 px-2">
          {userName && (
            <div className="mb-3 small text-muted">
              Logged in as: <br />
              <span className="text-dark fw-bold">{userName}</span>
            </div>
          )}
          <Button variant="outline-danger" className="w-100 d-flex align-items-center justify-content-center" onClick={onLogout}>
            <i className="bi bi-box-arrow-right me-2"></i> Logout
          </Button>
        </div>
      </div>

      {/* Offcanvas for Mobile */}
      <Offcanvas show={show} onHide={handleClose} placement="start" className="bg-white">
        <Offcanvas.Header closeButton className="border-bottom">
          <Offcanvas.Title className="text-primary fw-bold">
            {portalName} Portal
          </Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body className="d-flex flex-column">
          <Nav className="flex-column mb-auto">
            {links.map((link, idx) => (
              <Nav.Link
                key={idx}
                as={Link}
                to={link.path}
                onClick={handleClose}
                active={location.pathname.includes(link.path)}
                className="mb-2 rounded-3 fs-5 py-2 px-3"
              >
                <i className={`${link.icon} me-3`}></i> {link.label}
              </Nav.Link>
            ))}
          </Nav>
          <div className="mt-3 border-top pt-4 px-2 text-center">
            {userName && (
              <div className="mb-3 text-muted">
                User: <span className="text-dark fw-bold">{userName}</span>
              </div>
            )}
            <Button variant="danger" className="w-100 py-2 fs-5 fw-bold" onClick={onLogout}>
              <i className="bi bi-box-arrow-right me-2"></i> Logout
            </Button>
          </div>
        </Offcanvas.Body>
      </Offcanvas>

      {/* Spacer for Desktop Sidebar */}
      <div className="d-none d-lg-block" style={{ width: "260px", minWidth: "260px" }}></div>
      {/* Spacer for Mobile Navbar */}
      <div className="d-lg-none" style={{ height: "56px" }}></div>
    </>
  );
}

export default SideNavBar;
