import { Button, Container, Table } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import { FaEdit, FaTrash } from "react-icons/fa";
const apiUrl = import.meta.env.VITE_API_URL;

function CompanyListForPlacement() {
  const [companyDetails, setCompanyDetails] = useState([]);
  const token = localStorage.getItem("token");
  useEffect(() => {
    axios({
      url: apiUrl + "/company-info",
      method: "get",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => {
        setCompanyDetails(res.data.data);
      })
      .catch((err) => {
        alert(err);
      });
  }, []);
  const navigate = useNavigate();
  const addCompanyDetails = () => {
    navigate("/add-placementinfo");
  };
  return (
    <Container>
      <h3 className="text-center text-danger">Company List For Placement</h3>
      <Button
        className="btn btn-success ms-3 mt-2 float-end"
        onClick={addCompanyDetails}
      >
        +Add CompanyDetails
      </Button>
      <Table>
        <thead>
          <tr>
            <th>Session</th>
            <th>Company Name</th>
            <th>Eligibilty</th>
            <th>Job Type</th>
            <th>Package</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {companyDetails.length > 0 ? (
            companyDetails.map((item) => (
              <tr key={item._id}>
                <td>{item.session}</td>
                <td>{item.companyName}</td>
                <td>{item.eligibility}</td>
                <td>{item.jobType}</td>
                <td>{item.package}</td>
                <td>{item.status}</td>
                <td>
                  <Button variant="outline-primary" title="Edit Course">
                    <FaEdit />
                  </Button>

                  <Button
                    variant="outline-danger"
                    title="Delete Course"
                    className="ms-2"
                  >
                    <FaTrash />
                  </Button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center py-4">
                No Details found
              </td>
            </tr>
          )}
        </tbody>
      </Table>
    </Container>
  );
}

export default CompanyListForPlacement;
