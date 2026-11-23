import { useState, useEffect } from "react";
import { Button, Col, Container, Form, Row, Modal } from "react-bootstrap";

import "bootstrap/dist/css/bootstrap.min.css";
import axios from "axios";

const apiUrl = import.meta.env.VITE_API_URL;

function AddPlacementInformation() {
  const token = localStorage.getItem("token");

  const [branch, setBranch] = useState([]);
  const [jobDescription, setJobDescription] = useState(null);
  const [show, setShow] = useState(false);

  const initialFormData = {
    session: "",
    companyName: "",
    addressLine1: "",
    addressLine2: "",
    City: "",
    State: "",
    Pincode: "",
    hrName: "",
    hrEmail: "",
    noOfRequirement: "",
    jobRole: "",
    eligibility: "",
    jobType: "",
    package: "",
    branch: "",
    lastDateToApply: "",
    driveDate: "",
  };

  const [formData, setFormData] = useState(initialFormData);

  const handleClose = () => {
    setShow(false);
  };

  // Fetch branches
  useEffect(() => {
    const fetchBranches = async () => {
      try {
        const res = await axios.get(`${apiUrl}/branches`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setBranch(res.data.data || []);
      } catch (err) {
        console.log(err);
        alert("Unable to fetch branches");
      }
    };

    fetchBranches();
  }, []);

  // Handle form changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle file upload
  const handleFileChange = (e) => {
    setJobDescription(e.target.files[0] || null);
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!jobDescription) {
      alert("Please upload Job Description");
      return;
    }

    if (new Date(formData.lastDateToApply) > new Date(formData.driveDate)) {
      alert("Last date to apply cannot be after drive date");
      return;
    }

    try {
      const data = new FormData();

      Object.keys(formData).forEach((key) => {
        data.append(key, formData[key]);
      });

      data.append("jobDescription", jobDescription);

      const response = await axios.post(`${apiUrl}/add-placement`, data, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.data.success) {
        setFormData(initialFormData);
        setJobDescription(null);

        // Reset file input
        document.getElementById("jobDescription").value = "";

        setShow(true);
      }
    } catch (err) {
      console.log(err);
      alert(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <Container className="py-4">
      <h3 className="text-center text-danger mb-4">Add Placement Drive</h3>

      <Form onSubmit={handleSubmit}>
        {/* Company Information */}
        <h5 className="mb-3">Company Information</h5>

        <Row className="mb-3">
          <Col md={6}>
            <Form.Group>
              <Form.Label>Session</Form.Label>
              <Form.Control
                type="text"
                name="session"
                value={formData.session}
                onChange={handleChange}
                placeholder="e.g. 2026-27"
                required
              />
            </Form.Group>
          </Col>

          <Col md={6}>
            <Form.Group>
              <Form.Label>Company Name</Form.Label>
              <Form.Control
                type="text"
                name="companyName"
                value={formData.companyName}
                onChange={handleChange}
                placeholder="Enter company name"
                required
              />
            </Form.Group>
          </Col>
        </Row>

        {/* Company Address */}
        <h5 className="mb-3 mt-4">Company Address</h5>

        <Row className="mb-3">
          <Col md={6}>
            <Form.Group>
              <Form.Label>Address Line 1</Form.Label>
              <Form.Control
                type="text"
                name="addressLine1"
                value={formData.addressLine1}
                onChange={handleChange}
                placeholder="Enter address line 1"
              />
            </Form.Group>
          </Col>

          <Col md={6}>
            <Form.Group>
              <Form.Label>Address Line 2</Form.Label>
              <Form.Control
                type="text"
                name="addressLine2"
                value={formData.addressLine2}
                onChange={handleChange}
                placeholder="Enter address line 2"
              />
            </Form.Group>
          </Col>
        </Row>

        <Row className="mb-3">
          <Col md={4}>
            <Form.Group>
              <Form.Label>City</Form.Label>
              <Form.Control
                type="text"
                name="City"
                value={formData.City}
                onChange={handleChange}
                placeholder="Enter city"
              />
            </Form.Group>
          </Col>

          <Col md={4}>
            <Form.Group>
              <Form.Label>State</Form.Label>
              <Form.Control
                type="text"
                name="State"
                value={formData.State}
                onChange={handleChange}
                placeholder="Enter state"
              />
            </Form.Group>
          </Col>

          <Col md={4}>
            <Form.Group>
              <Form.Label>Pincode</Form.Label>
              <Form.Control
                type="text"
                name="Pincode"
                value={formData.Pincode}
                onChange={handleChange}
                placeholder="Enter pincode"
                maxLength={6}
              />
            </Form.Group>
          </Col>
        </Row>

        {/* HR Details */}
        <h5 className="mb-3 mt-4">HR Details</h5>

        <Row className="mb-3">
          <Col md={6}>
            <Form.Group>
              <Form.Label>HR Name</Form.Label>
              <Form.Control
                type="text"
                name="hrName"
                value={formData.hrName}
                onChange={handleChange}
                required
              />
            </Form.Group>
          </Col>

          <Col md={6}>
            <Form.Group>
              <Form.Label>HR Email</Form.Label>
              <Form.Control
                type="email"
                name="hrEmail"
                value={formData.hrEmail}
                onChange={handleChange}
                required
              />
            </Form.Group>
          </Col>
        </Row>

        {/* Job Details */}
        <h5 className="mb-3 mt-4">Job Details</h5>

        <Row className="mb-3">
          <Col md={4}>
            <Form.Group>
              <Form.Label>Number of Requirements</Form.Label>
              <Form.Control
                type="number"
                name="noOfRequirement"
                value={formData.noOfRequirement}
                onChange={handleChange}
                min="1"
                required
              />
            </Form.Group>
          </Col>

          <Col md={4}>
            <Form.Group>
              <Form.Label>Job Role</Form.Label>
              <Form.Control
                type="text"
                name="jobRole"
                value={formData.jobRole}
                onChange={handleChange}
                required
              />
            </Form.Group>
          </Col>

          <Col md={4}>
            <Form.Group>
              <Form.Label>Job Type</Form.Label>
              <Form.Select
                name="jobType"
                value={formData.jobType}
                onChange={handleChange}
                required
              >
                <option value="">Select Job Type</option>
                <option value="Full Time">Full Time</option>
                <option value="Part Time">Part Time</option>
                <option value="Internship">Internship</option>
              </Form.Select>
            </Form.Group>
          </Col>
        </Row>

        <Row className="mb-3">
          <Col md={4}>
            <Form.Group>
              <Form.Label>Branch</Form.Label>
              <Form.Select
                name="branch"
                value={formData.branch}
                onChange={handleChange}
                required
              >
                <option value="">Select Branch</option>

                {branch.map((item) => (
                  <option key={item._id} value={item._id}>
                    {item.branchFullName}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>
          </Col>

          <Col md={4}>
            <Form.Group>
              <Form.Label>Package</Form.Label>
              <Form.Control
                type="text"
                name="package"
                value={formData.package}
                onChange={handleChange}
                placeholder="e.g. 6 LPA"
                required
              />
            </Form.Group>
          </Col>

          <Col md={4}>
            <Form.Group>
              <Form.Label>Eligibility</Form.Label>
              <Form.Control
                type="text"
                name="eligibility"
                value={formData.eligibility}
                onChange={handleChange}
                placeholder="Enter eligibility criteria"
                required
              />
            </Form.Group>
          </Col>
        </Row>

        {/* Drive Schedule */}
        <h5 className="mb-3 mt-4">Drive Schedule</h5>

        <Row className="mb-3">
          <Col md={6}>
            <Form.Group>
              <Form.Label>Last Date to Apply</Form.Label>
              <Form.Control
                type="date"
                name="lastDateToApply"
                value={formData.lastDateToApply}
                onChange={handleChange}
                required
              />
            </Form.Group>
          </Col>

          <Col md={6}>
            <Form.Group>
              <Form.Label>Drive Date</Form.Label>
              <Form.Control
                type="date"
                name="driveDate"
                value={formData.driveDate}
                onChange={handleChange}
                min={formData.lastDateToApply || undefined}
                required
              />
            </Form.Group>
          </Col>
        </Row>

        {/* Job Description */}
        <h5 className="mb-3 mt-4">Job Description</h5>

        <Form.Group className="mb-4">
          <Form.Label>Upload Job Description</Form.Label>
          <Form.Control
            id="jobDescription"
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={handleFileChange}
            required
          />

          <Form.Text className="text-muted">
            Upload the Job Description document.
          </Form.Text>
        </Form.Group>

        <div className="text-center">
          <Button type="submit" variant="success">
            Add Placement Drive
          </Button>
        </div>
      </Form>

      {/* Success Modal */}
      <Modal show={show} onHide={handleClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>Success</Modal.Title>
        </Modal.Header>

        <Modal.Body>Placement Drive Added Successfully 👍</Modal.Body>

        <Modal.Footer>
          <Button variant="danger" onClick={handleClose}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}

export default AddPlacementInformation;
