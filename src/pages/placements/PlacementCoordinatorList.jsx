import { Button, Container, Table } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { FaEdit, FaTrash } from "react-icons/fa";

const apiUrl = import.meta.env.VITE_API_URL;

function PlacementCoordinatorList() {
  const [placementManager, setPlacementManager] = useState([]);
  const [show, setShow] = useState(false);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const addPlacmentManager = () => {
    navigate("/add-placementcoordinator");
  };

  useEffect(() => {
    axios({
      url: apiUrl + "/placement-manager/list",
      method: "get",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => {
        setPlacementManager(res.data.data);
      })
      .catch((err) => {
        alert(err);
      });
  }, []);

  return (
    <Container>
      <h3 className="text-center text-danger">PlacementCoordinator List</h3>
      <Button
        className="btn btn-success ms-3 mt-2 float-end"
        onClick={addPlacmentManager}
      >
        +Add PlacmentManager
      </Button>
      <Table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Contact Number</th>
            <th>Designation</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {placementManager.length > 0 ? (
            placementManager.map((item) => (
              <tr key={item._id}>
                <td>
                  {item.firstName} {item.lastName}
                </td>
                <td>{item.email}</td>
                <td>{item.contactNumber}</td>
                <td>{item.designation}</td>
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
                No placement managers found
              </td>
            </tr>
          )}
        </tbody>
      </Table>
    </Container>
  );
}

export default PlacementCoordinatorList;
