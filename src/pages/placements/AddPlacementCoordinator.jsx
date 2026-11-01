import { Button, Col, Container, Form, Row, Modal } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
const apiUrl = import.meta.env.VITE_API_URL;
import { useState } from "react";
import axios from "axios";
function AddPlacementCoordinator() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    contactNumber: "",
    employeeId: "",
    designation: "placementCordinator",
  });
  const token = localStorage.getItem("token");
  const [show, setShow] = useState(false);
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const handleClose = () => {
    setShow(false);
  };
  const doAddPlacementCoordinator = () => {
    axios
      .post(apiUrl + "/add-placementcoordinator", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then(() => {
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          contactNumber: "",
          employeeId: "",
          designation: "placementCordinator",
        });
        setShow(true);
      })
      .catch((err) => {
        console.log(err);
      });
  };
  return (
    <Container>
      <h3 className="text-center text-danger">Add Placement Coordinator</h3>
      <Form>
        <Row>
          <Col>
            <Form.Group>
              <Form.Label>Enter the first Name</Form.Label>
              <Form.Control
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="eg: Ram"
                required
              ></Form.Control>
            </Form.Group>
          </Col>
          <Col>
            <Form.Group>
              <Form.Label>Enter Last Name</Form.Label>
              <Form.Control
                type="text"
                placeholder="eg: kumar"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                required
              ></Form.Control>
            </Form.Group>
          </Col>
        </Row>
        <Row>
          <Col>
            <Form.Group>
              <Form.Label>Enter Email</Form.Label>
              <Form.Control
                type="email"
                placeholder="eg: ps@gmail.com"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              ></Form.Control>
            </Form.Group>
          </Col>
          <Col>
            <Form.Group>
              <Form.Label>Contact Number</Form.Label>
              <Form.Control
                type="Number"
                name="contactNumber"
                value={formData.contactNumber}
                onChange={handleChange}
                required
              ></Form.Control>
            </Form.Group>
          </Col>
        </Row>
        <Row>
          <Col>
            <Form.Group>
              <Form.Label>Enter EmployeeId</Form.Label>
              <Form.Control
                type="text"
                placeholder="eg: Abc123"
                name="employeeId"
                value={formData.employeeId}
                onChange={handleChange}
                required
              ></Form.Control>
            </Form.Group>
          </Col>
          <Col>
            <Form.Group>
              <Form.Label>Enter Designation</Form.Label>
              <Form.Control
                type="text"
                name="designation"
                value={formData.designation}
                onChange={handleChange}
                required
              ></Form.Control>
            </Form.Group>
          </Col>
        </Row>
        <div className="d-flex justify-content-center gap-2 mt-4 ">
          <Button variant="danger">Cancel</Button>
          <Button variant="success" onClick={doAddPlacementCoordinator}>
            Submit
          </Button>
        </div>
      </Form>
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Success</Modal.Title>
        </Modal.Header>
        <Modal.Body>Coordinator Added successfully👍</Modal.Body>
        <Modal.Footer>
          <Button variant="danger" onClick={handleClose}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}

export default AddPlacementCoordinator;
