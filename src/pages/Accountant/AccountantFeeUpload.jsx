import React, { useState } from "react";
import axios from "axios";
import {
  Container,
  Card,
  Button,
  Table,
  Alert,
  Spinner,
} from "react-bootstrap";

const apiurl = import.meta.env.VITE_API_URL;

const AccountantFeeUpload = () => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const token = localStorage.getItem("token");
  const handleUpload = async () => {
    if (!file) {
      setError("Please select an Excel file");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);
      setError("");
      setResult(null);

      const response = await axios.post(`${apiurl}/upload`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setResult(response.data);
    } catch (err) {
      setError(err.response?.data?.message || "Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="py-4">
      <Card className="shadow-sm border-0">
        <Card.Body>
          <h4>Student Fee Dues Upload</h4>
          <p className="text-muted">
            Upload student fee dues through an Excel file.
          </p>

          <Alert variant="info">
            Required columns: fileNumber, rollNumber, feeDues
          </Alert>

          <input
            type="file"
            className="form-control mb-3"
            accept=".xlsx,.xls"
            onChange={(e) => {
              setFile(e.target.files[0]);
              setResult(null);
            }}
          />

          <Button onClick={handleUpload} disabled={loading || !file}>
            {loading ? (
              <>
                <Spinner size="sm" className="me-2" />
                Uploading...
              </>
            ) : (
              "Upload Excel"
            )}
          </Button>

          {error && (
            <Alert variant="danger" className="mt-3">
              {error}
            </Alert>
          )}

          {result && (
            <div className="mt-4">
              <Alert variant="success">
                Upload processing completed.
                <hr />
                Total: {result.summary.total} <br />
                Updated: {result.summary.updated} <br />
                Failed: {result.summary.failed}
              </Alert>

              <div className="table-responsive">
                <Table bordered hover>
                  <thead>
                    <tr>
                      <th>Excel Row</th>
                      <th>File Number</th>
                      <th>Roll Number</th>
                      <th>Fee Dues</th>
                      <th>Status</th>
                      <th>Message</th>
                    </tr>
                  </thead>

                  <tbody>
                    {result.results.map((item, index) => (
                      <tr key={index}>
                        <td>{item.row}</td>
                        <td>{item.fileNumber}</td>
                        <td>{item.rollNumber}</td>
                        <td>{item.feeDues ?? "-"}</td>
                        <td>
                          <span
                            className={
                              item.status === "Success"
                                ? "text-success"
                                : "text-danger"
                            }
                          >
                            {item.status}
                          </span>
                        </td>
                        <td>{item.message || "-"}</td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </div>
            </div>
          )}
        </Card.Body>
      </Card>
    </Container>
  );
};

export default AccountantFeeUpload;
