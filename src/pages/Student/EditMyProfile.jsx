import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Container,
  Card,
  Row,
  Col,
  Form,
  Button,
  Spinner,
  Alert,
} from "react-bootstrap";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

const apiurl = import.meta.env.VITE_API_URL;
const InputField = ({ label, name, type = "text", value, onChange }) => (
  <Col md={6} className="mb-3">
    <Form.Group>
      <Form.Label className="fw-semibold">{label}</Form.Label>

      <Form.Control
        type={type}
        name={name}
        value={value ?? ""}
        onChange={onChange}
      />
    </Form.Group>
  </Col>
);

function EditMyProfile() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [formData, setFormData] = useState({
    personalEmailId: "",
    mobileNumber: "",
    emergencyMobNumber: "",
    fatherName: "",
    motherName: "",
    dob: "",
    localAddressLine1: "",
    localAddressLine2: "",
    localCity: "",
    localState: "",
    localPincode: "",
    permanentAddressLine1: "",
    permanentAddressLine2: "",
    permanentcity: "",
    permanentState: "",
    permanentPincode: "",
  });

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");

        const result = await axios.get(`${apiurl}/my-profile`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const student = result.data.data;

        setFormData((prev) => ({
          ...prev,
          ...Object.fromEntries(
            Object.keys(prev).map((key) => [
              key,
              key === "dob" && student[key]
                ? new Date(student[key]).toISOString().split("T")[0]
                : (student[key] ?? ""),
            ]),
          ),
        }));
      } catch (err) {
        console.error(err);
        setError(err.response?.data?.message || "Unable to load profile");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const token = localStorage.getItem("token");

      await axios.put(`${apiurl}/my-profile`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setSuccess("Your profile has been updated successfully.");

      setTimeout(() => {
        navigate("/my-profile");
      }, 1000);
    } catch (err) {
      console.error(err);

      setError(err.response?.data?.message || "Unable to update profile");
    } finally {
      setSaving(false);
    }
  };

  
  if (loading) {
    return (
      <Container className="text-center mt-5">
        <Spinner animation="border" variant="primary" />
      </Container>
    );
  }

  return (
    <Container fluid className="p-3 p-md-4">
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
        <div>
          <h2 className="fw-bold text-primary mb-1">Edit My Profile</h2>
          <p className="text-muted mb-0">
            Update your personal and contact information
          </p>
        </div>

        <Button
          variant="outline-secondary"
          onClick={() => navigate("/my-profile")}
        >
          <i className="bi bi-arrow-left me-2"></i>
          Back to Profile
        </Button>
      </div>

      {error && <Alert variant="danger">{error}</Alert>}
      {success && <Alert variant="success">{success}</Alert>}

      <Form onSubmit={handleSubmit}>
        {/* Personal Information */}
        <Card className="border-0 shadow-sm rounded-4 mb-4">
          <Card.Body className="p-4">
            <h5 className="fw-bold text-primary mb-4">Personal Information</h5>

            <Row>
              <InputField
                label="Date of Birth"
                name="dob"
                type="date"
                value={formData.dob}
                onChange={handleChange}
              />

              <InputField
                label="Father's Name"
                name="fatherName"
                value={formData.fatherName}
                onChange={handleChange}
              />

              <InputField
                label="Mother's Name"
                name="motherName"
                value={formData.motherName}
                onChange={handleChange}
              />
            </Row>
          </Card.Body>
        </Card>

        {/* Contact Information */}
        <Card className="border-0 shadow-sm rounded-4 mb-4">
          <Card.Body className="p-4">
            <h5 className="fw-bold text-primary mb-4">Contact Information</h5>

            <Row>
              <InputField
                label="Personal Email"
                name="personalEmailId"
                type="email"
                value={formData.personalEmailId}
                onChange={handleChange}
              />

              <InputField
                label="Mobile Number"
                name="mobileNumber"
                value={formData.mobileNumber}
                onChange={handleChange}
              />

              <InputField
                label="Emergency Mobile Number"
                name="emergencyMobNumber"
                value={formData.emergencyMobNumber}
                onChange={handleChange}
              />
            </Row>
          </Card.Body>
        </Card>

        {/* Local Address */}
        <Card className="border-0 shadow-sm rounded-4 mb-4">
          <Card.Body className="p-4">
            <h5 className="fw-bold text-primary mb-4">Local Address</h5>

            <Row>
              <InputField
                label="Address Line 1"
                name="localAddressLine1"
                value={formData.localAddressLine1}
                onChange={handleChange}
              />

              <InputField
                label="Address Line 2"
                name="localAddressLine2"
                value={formData.localAddressLine2}
                onChange={handleChange}
              />

              <InputField
                label="City"
                name="localCity"
                value={formData.localCity}
                onChange={handleChange}
              />
              <InputField
                label="State"
                name="localState"
                value={formData.localState}
                onChange={handleChange}
              />
              <InputField
                label="Pincode"
                name="localPincode"
                value={formData.localPincode}
                onChange={handleChange}
              />
            </Row>
          </Card.Body>
        </Card>

        {/* Permanent Address */}
        <Card className="border-0 shadow-sm rounded-4 mb-4">
          <Card.Body className="p-4">
            <h5 className="fw-bold text-primary mb-4">Permanent Address</h5>

            <Row>
              <InputField
                label="Address Line 1"
                name="permanentAddressLine1"
                value={formData.permanentAddressLine1}
                onChange={handleChange}
              />

              <InputField
                label="Address Line 2"
                name="permanentAddressLine2"
                value={formData.permanentAddressLine2}
                onChange={handleChange}
              />

              <InputField
                label="City"
                name="permanentcity"
                value={formData.permanentcity}
                onChange={handleChange}
              />

              <InputField
                label="State"
                name="permanentState"
                value={formData.permanentState}
                onChange={handleChange}
              />

              <InputField
                label="Pincode"
                name="permanentPincode"
                value={formData.permanentPincode}
                onChange={handleChange}
              />
            </Row>
          </Card.Body>
        </Card>

        {/* Buttons */}
        <div className="d-flex justify-content-end gap-2 mb-4">
          <Button
            variant="outline-secondary"
            type="button"
            onClick={() => navigate("/student/my-profile")}
            disabled={saving}
          >
            Cancel
          </Button>

          <Button variant="primary" type="submit" disabled={saving}>
            {saving ? (
              <>
                <Spinner size="sm" className="me-2" />
                Saving...
              </>
            ) : (
              <>
                <i className="bi bi-check-circle me-2"></i>
                Save Changes
              </>
            )}
          </Button>
        </div>
      </Form>
    </Container>
  );
}

export default EditMyProfile;
