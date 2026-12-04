import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import {
  Container,
  Row,
  Col,
  Button,
  Card,
  Spinner,
  Image,
  Tabs,
  Tab,
  Alert,
} from "react-bootstrap";

import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

const apiurl = import.meta.env.VITE_API_URL;

function MyProfile() {
  const navigate = useNavigate();

  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMyProfile = async () => {
      try {
        const token = localStorage.getItem("token");

        const result = await axios.get(`${apiurl}/my-profile`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setStudent(result.data.data);
      } catch (err) {
        console.error(err);

        setError(err.response?.data?.message || "Unable to load your profile.");
      } finally {
        setLoading(false);
      }
    };

    fetchMyProfile();
  }, []);

  const Field = ({ label, value }) => (
    <Col sm={6} md={4} className="mb-3">
      <div className="text-muted small">{label}</div>
      <div className="fw-semibold">{value || "-"}</div>
    </Col>
  );

  if (loading) {
    return (
      <Container
        className="d-flex justify-content-center align-items-center"
        style={{ minHeight: "70vh" }}
      >
        <Spinner animation="border" variant="primary" />
      </Container>
    );
  }

  if (error || !student) {
    return (
      <Container className="mt-5">
        <Alert variant="danger">{error || "Student profile not found."}</Alert>
      </Container>
    );
  }

  return (
    <Container fluid className="p-3 p-md-4">
      {/* Page Heading */}
      <Row className="align-items-center mb-4">
        <Col>
          <h2 className="fw-bold text-primary mb-1">My Profile</h2>
          <p className="text-muted mb-0">
            View your personal and academic information
          </p>
        </Col>

        <Col xs="auto">
          <Button
            variant="primary"
            onClick={() => navigate("/edit-profile")}
          >
            <i className="bi bi-pencil-square me-2"></i>
            Edit Profile
          </Button>
        </Col>
      </Row>

      {/* Profile Header */}
      <Card className="border-0 shadow-sm rounded-4 mb-4">
        <Card.Body className="p-4">
          <Row className="align-items-center">
            <Col xs={12} md={2} className="text-center mb-3 mb-md-0">
              <Image
                src={student.image || "/profile.png"}
                roundedCircle
                style={{
                  width: "130px",
                  height: "130px",
                  objectFit: "cover",
                }}
              />
            </Col>

            <Col md={10}>
              <h3 className="fw-bold mb-1">
                {student.firstName} {student.lastName}
              </h3>

              <p className="text-muted mb-2">{student.collegeEmailId}</p>

              <Row>
                <Col sm={4}>
                  <small className="text-muted">Roll Number</small>
                  <div className="fw-semibold">{student.rollNumber || "-"}</div>
                </Col>

                <Col sm={4}>
                  <small className="text-muted">Course</small>
                  <div className="fw-semibold">
                    {student.course?.courseShortName || "-"}
                  </div>
                </Col>

                <Col sm={4}>
                  <small className="text-muted">Current Session</small>
                  <div className="fw-semibold">
                    {student.currentSession || "-"}
                  </div>
                </Col>
              </Row>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {/* Details */}
      <Card className="border-0 shadow-sm rounded-4">
        <Card.Body className="p-3 p-md-4">
          <Tabs defaultActiveKey="personal" className="mb-4" fill>
            {/* Personal Details */}
            <Tab eventKey="personal" title="Personal Details">
              <Row className="pt-3">
                <Field label="First Name" value={student.firstName} />
                <Field label="Last Name" value={student.lastName} />
                <Field
                  label="Date of Birth"
                  value={
                    student.dob
                      ? new Date(student.dob).toLocaleDateString("en-IN")
                      : "-"
                  }
                />
                <Field label="Gender" value={student.gender} />
                <Field
                  label="Category"
                  value={student.category?.toUpperCase()}
                />
                <Field label="Father's Name" value={student.fatherName} />
                <Field label="Mother's Name" value={student.motherName} />
              </Row>
            </Tab>

            {/* Contact */}
            <Tab eventKey="contact" title="Contact Details">
              <Row className="pt-3">
                <Field label="Personal Email" value={student.personalEmailId} />
                <Field label="College Email" value={student.collegeEmailId} />
                <Field label="Mobile Number" value={student.mobileNumber} />
                <Field
                  label="Emergency Number"
                  value={student.emergencyMobNumber}
                />
              </Row>
            </Tab>

            {/* Academic */}
            <Tab eventKey="academic" title="Academic Details">
              <Row className="pt-3">
                <Field
                  label="Enrollment Number"
                  value={student.enrollmentNumber}
                />
                <Field label="File Number" value={student.fileNumber} />
                <Field label="Roll Number" value={student.rollNumber} />

                <Field label="Course" value={student.course?.courseShortName} />

                <Field label="Branch" value={student.branch?.branchShortName} />

                <Field label="Section" value={student.section} />
                <Field label="Admission Year" value={student.admissionYear} />
                <Field label="Session" value={student.currentSession} />
                <Field label="Year" value={student.year} />
                <Field label="Semester" value={student.semester} />
                <Field label="Status" value={student.status} />
              </Row>
            </Tab>

            {/* Address */}
            <Tab eventKey="address" title="Address">
              <h5 className="text-primary mt-3">Local Address</h5>

              <Row>
                <Field
                  label="Address"
                  value={[student.localAddressLine1, student.localAddressLine2]
                    .filter(Boolean)
                    .join(", ")}
                />
                <Field label="City" value={student.localCity} />
                <Field label="State" value={student.localState} />
                <Field label="Pincode" value={student.localPincode} />
              </Row>

              <hr />

              <h5 className="text-primary">Permanent Address</h5>

              <Row>
                <Field
                  label="Address"
                  value={[
                    student.permanentAddressLine1,
                    student.permanentAddressLine2,
                  ]
                    .filter(Boolean)
                    .join(", ")}
                />
                <Field label="City" value={student.permanentcity} />
                <Field label="State" value={student.permanentState} />
                <Field label="Pincode" value={student.permanentPincode} />
              </Row>
            </Tab>
          </Tabs>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default MyProfile;
