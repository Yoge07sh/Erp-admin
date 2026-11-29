import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Table } from "react-bootstrap";
import { useState, useEffect } from "react";
import axios from "axios";

const apiUrl = import.meta.env.VITE_API_URL;

function StudentAcademicHistory() {
  const [academicData, setAcademicData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAcademicHistory = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(`${apiUrl}/student/academic/history`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (res.data.success) {
          setAcademicData(res.data.data);
        }
      } catch (error) {
        console.log("Academic History Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAcademicHistory();
  }, []);

  return (
    <Container>
      <h3 className="text-center text-danger fw-bold">Academic History</h3>

      <div className="table-responsive">
        <Table className="table text-center table-hover align-middle mt-3">
          <thead>
            <tr>
              <th>Session</th>
              <th>Year</th>
              <th>Semester</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="4">Loading...</td>
              </tr>
            ) : academicData.length > 0 ? (
              academicData.map((item, index) => (
                <tr key={item.promotionId || index}>
                  <td>{item.session}</td>
                  <td>{item.year}</td>
                  <td>{item.semester}</td>
                  <td>{item.status}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4">No academic history found</td>
              </tr>
            )}
          </tbody>
        </Table>
      </div>
    </Container>
  );
}

export default StudentAcademicHistory;
