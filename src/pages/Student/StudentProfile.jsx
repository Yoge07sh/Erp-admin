import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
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
} from "react-bootstrap";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
const apiurl = import.meta.env.VITE_API_URL;
function StudentProfile() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(apiurl + "/student/" + id)
      .then((result) => {
        setStudent(result.data.data);
        setLoading(false);
      })
      .catch(() => {
        alert("Something went wrong!");
        setLoading(false);
      });
  }, [id]);

  function goToStudentList() {
    navigate("/students");
  }

  if (loading) {
    return (
      <Container
        className="d-flex justify-content-center align-items-center"
        style={{ height: "80vh" }}
      >
        <Spinner animation="border" variant="primary" />
      </Container>
    );
  }

  function goToEdit(id) {
    navigate("/edit/student/" + id);
  }

  const Field = ({ label, value }) => (
    <Col sm={6} className="mb-3">
      <div className="text-muted small">{label}</div>
      <div className="fw-semibold">{value || "-"}</div>
    </Col>
  );

  return (
    <>
      <h2 className="text-center mb-4 text-primary fw-bold pb-2">
        Student Details
      </h2>
      <Container className="my-5 p-4 bg-light rounded-4">
        {/* Top: photo + name + buttons */}
        <Row className="align-items-center mb-4">
          <Col md={3} className="text-center mb-3 mb-md-0">
            <Image
              src={student.image || "/profile.png"}
              alt="Student picture"
              thumbnail
              style={{ objectFit: "cover", height: "220px", width: "220px" }}
            />
          </Col>
          <Col md={9}>
            <h2 className="fw-bold mb-1">
              {student.firstName} {student.lastName}
            </h2>
            <div className="text-muted mb-3">
              {student.enrollmentNumber || "No enrollment number"}
            </div>
            <Button
              variant="primary"
              onClick={goToStudentList}
              className="me-2"
            >
              Back to List
            </Button>
            <Button
              variant="outline-secondary"
              onClick={() => goToEdit(student._id)}
            >
              Edit Profile
            </Button>
          </Col>
        </Row>

        {/* Tabs */}
        <Card className="shadow-sm border-0 rounded-4">
          <Card.Body>
            <Tabs
              defaultActiveKey="personal"
              id="student-tabs"
              className="mb-4"
              fill
            >
              <Tab eventKey="personal" title="Personal Details">
                <Row>
                  <Field label="First Name" value={student.firstName} />
                  <Field label="Last Name" value={student.lastName} />
                  <Field
                    label="Date of Birth"
                    value={
                      student.dob &&
                      new Date(student.dob).toLocaleDateString("en-IN")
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

              <Tab eventKey="contact" title="Contact">
                <Row>
                  <Field
                    label="Personal Email"
                    value={student.personalEmailId}
                  />
                  <Field label="College Email" value={student.collegeEmailId} />
                  <Field label="Mobile Number" value={student.mobileNumber} />
                  <Field
                    label="Emergency Number"
                    value={student.emergencyMobNumber}
                  />
                </Row>
              </Tab>

              <Tab eventKey="academic" title="Educational Details">
                <Row>
                  <Field
                    label="Enrollment Number"
                    value={student.enrollmentNumber}
                  />
                  <Field label="File Number" value={student.fileNumber} />
                  <Field label="Roll Number" value={student.rollNumber} />
                  <Field
                    label="Course"
                    value={student.course?.name || student.course}
                  />
                  <Field
                    label="Branch"
                    value={student.branch?.name || student.branch}
                  />
                  <Field label="Section" value={student.section} />
                  <Field label="Admission Year" value={student.admissionYear} />
                  <Field
                    label="Current Session"
                    value={student.currentSession}
                  />
                  <Field label="Year" value={student.year} />
                  <Field label="Semester" value={student.semester} />
                  <Field label="Status" value={student.status} />
                </Row>
              </Tab>

              <Tab eventKey="address" title="Address">
                <h5 className="text-primary">Local Address</h5>
                <Row className="mb-3">
                  <Field
                    label="Address"
                    value={[
                      student.localAddressLine1,
                      student.localAddressLine2,
                    ]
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
    </>
  );
}

export default StudentProfile;
