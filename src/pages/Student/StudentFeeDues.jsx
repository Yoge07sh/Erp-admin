import React, { useEffect, useState } from "react";
import axios from "axios";

import {
  Card,
  Container,
  Row,
  Col,
  Spinner,
  Alert,
  Badge,
} from "react-bootstrap";

const apiurl = import.meta.env.VITE_API_URL;

const StudentFeeDues = () => {
  const [fee, setFee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const token = localStorage.getItem("token");
  useEffect(() => {
    fetchFeeDues();
  }, []);

  const fetchFeeDues = async () => {
    try {
      const response = await axios.get(`${apiurl}/my-dues`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setFee(response.data.data);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to fetch fee details");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <Spinner animation="border" />
        <p className="mt-2">Loading fee details...</p>
      </div>
    );
  }

  if (error) {
    return <Alert variant="danger">{error}</Alert>;
  }

  if (!fee) return null;

  return (
    <Container className="my-4">
      <Card className="shadow-sm border-0">
        <Card.Body className="p-4">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h4 className="mb-1">My Fee Details</h4>
              <small className="text-muted">Your outstanding college fee</small>
            </div>

            <Badge bg={fee.feeDues > 0 ? "danger" : "success"}>
              {fee.feeDues > 0 ? "Payment Pending" : "No Dues"}
            </Badge>
          </div>

          <Row className="g-3">
            <Col md={4}>
              <Card className="h-100 bg-light border-0">
                <Card.Body>
                  <p className="text-muted mb-2">Outstanding Fee</p>

                  <h3 className="text-danger">
                    ₹{Number(fee.feeDues).toLocaleString("en-IN")}
                  </h3>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="h-100 bg-light border-0">
                <Card.Body>
                  <p className="text-muted mb-2">File Number</p>

                  <h5>{fee.fileNumber || "-"}</h5>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="h-100 bg-light border-0">
                <Card.Body>
                  <p className="text-muted mb-2">Roll Number</p>

                  <h5>{fee.rollNumber || "-"}</h5>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          <hr />

          <div className="d-flex justify-content-between">
            <span className="text-muted">Academic Session</span>

            <strong>{fee.session || "-"}</strong>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default StudentFeeDues;
