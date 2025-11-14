import axios from "axios";

const API_URL = "http://localhost:8080/api/employees";

class EmployeeService {
  getAll() {
    return axios.get(API_URL);
  }

  getById(id) {
    return axios.get(`${API_URL}/${id}`);
  }

  create(employee) {
    return axios.post(API_URL, employee);
  }

  update(id, employee) {
    return axios.put(`${API_URL}/${id}`, employee);
  }

  delete(id) {
    return axios.delete(`${API_URL}/${id}`);
  }

  downloadReport(year, month) {
    return axios.get(`${API_URL}/report/${year}/${month}`, {
      responseType: "blob",
    });
  }
}

export default new EmployeeService();
