import React, { useEffect, useState } from "react";
import {
  Button,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Container,
  Paper,
} from "@mui/material";
import EmployeeService from "../service/employeeService";
import { useNavigate } from "react-router-dom";

export default function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = () => {
    EmployeeService.getAll().then((res) => setEmployees(res.data));
  };

  const deleteEmployee = (id) => {
    EmployeeService.delete(id).then(() => loadEmployees());
  };

  return (
    <Container>
      <Paper style={{ padding: 20, marginTop: 20 }}>
        <Button
          variant="contained"
          color="primary"
          onClick={() => navigate("/add")}
          style={{ marginBottom: 20 }}
        >
          Add Employee
        </Button>

        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Designation</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Bday</TableCell>
              <TableCell>Address</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Join Date</TableCell>
              <TableCell>Exit Date</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {employees.map((emp) => (
              <TableRow key={emp.id}>
                <TableCell>{emp.name}</TableCell>
                <TableCell>{emp.designation}</TableCell>
                <TableCell>{emp.email}</TableCell>
                <TableCell>{emp.bday}</TableCell>
                <TableCell>{emp.address}</TableCell>
                <TableCell>{emp.status}</TableCell>
                <TableCell>{emp.joinDate}</TableCell>
                <TableCell>{emp.exitDate || "-"}</TableCell>
                <TableCell>
                  <Button
                    variant="outlined"
                    onClick={() => navigate(`/edit/${emp.id}`)}
                    style={{ marginRight: 10 }}
                  >
                    Edit
                  </Button>
                  <Button variant="outlined" color="error" onClick={() => deleteEmployee(emp.id)}>
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>

      <Button
        variant="contained"
        color="success"
        style={{ marginTop: 20 }}
        onClick={() => navigate("/report")}
      >
        Download Monthly Report
      </Button>
    </Container>
  );
}
