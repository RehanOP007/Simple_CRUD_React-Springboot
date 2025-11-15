import React, { useEffect, useState } from "react";
import {
  TextField,
  Button,
  Container,
  Paper,
  MenuItem,
} from "@mui/material";
import EmployeeService from "../service/employeeService";
import { useNavigate, useParams } from "react-router-dom";

export default function EmployeeForm() {
  const [employee, setEmployee] = useState({
    name: "",
    designation: "",
    email: "",
    bday:"",
    address:"",
    joinDate: "",
    exitDate: "",
    status: "ACTIVE",
  });

  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      EmployeeService.getById(id).then((res) => setEmployee(res.data));
    }
  }, [id]);

  const handleChange = (e) => {
    setEmployee({ ...employee, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (id) {
      EmployeeService.update(id, employee).then(() => navigate("/"));
    } else {
      EmployeeService.create(employee).then(() => navigate("/"));
    }
  };

  return (
    <Container>
      <Paper style={{ padding: 20, marginTop: 20 }}>
        <h2>{id ? "Edit Employee" : "Add Employee"}</h2>

        <TextField
          label="Name"
          name="name"
          fullWidth
          margin="normal"
          value={employee.name}
          onChange={handleChange}
        />

        <TextField
          label="Designation"
          name="designation"
          fullWidth
          margin="normal"
          value={employee.designation}
          onChange={handleChange}
        />

        <TextField
          label="Email"
          name="email"
          fullWidth
          margin="normal"
          value={employee.email}
          onChange={handleChange}
        />

        <TextField
          label="Bday"
          name="bday"
          type="date"
          fullWidth
          margin="normal"
          value={employee.bday}
          onChange={handleChange}
        />

        <TextField
          label="Address"
          name="address"
          fullWidth
          margin="normal"
          value={employee.address}
          onChange={handleChange}
        />

        <TextField
          label="Join Date"
          name="joinDate"
          type="date"
          fullWidth
          margin="normal"
          value={employee.joinDate}
          onChange={handleChange}
          InputLabelProps={{ shrink: true }}
        />

        <TextField
          label="Exit Date"
          name="exitDate"
          type="date"
          fullWidth
          margin="normal"
          value={employee.exitDate}
          onChange={handleChange}
          InputLabelProps={{ shrink: true }}
        />

        <TextField
          select
          label="Status"
          name="status"
          fullWidth
          margin="normal"
          value={employee.status}
          onChange={handleChange}
        >
          <MenuItem value="ACTIVE">ACTIVE</MenuItem>
          <MenuItem value="INACTIVE">INACTIVE</MenuItem>
        </TextField>

        <Button variant="contained" onClick={handleSubmit}>
          Save
        </Button>
      </Paper>
    </Container>
  );
}
