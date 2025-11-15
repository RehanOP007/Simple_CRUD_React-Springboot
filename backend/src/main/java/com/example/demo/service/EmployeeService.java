package com.example.demo.service;

import com.example.demo.model.Employee;
import com.example.demo.repository.EmployeeRepository;

import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.stereotype.Service;

import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.time.LocalDate;
import java.time.YearMonth;
import java.util.List;

@Service
public class EmployeeService {

    private final EmployeeRepository repo;

    public EmployeeService(EmployeeRepository repo) {
        this.repo = repo;
    }

    // -------------------------------------------------------
    // CRUD METHODS
    // -------------------------------------------------------

    public List<Employee> getAllEmployees() {
        return repo.findAll();
    }

    public Employee getEmployee(Long id) {
        return repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Employee not found"));
    }

    public Employee addEmployee(Employee employee) {

        if (employee.getExitDate() == null) {
            employee.setStatus(Employee.Status.ACTIVE);
        } else {
            employee.setStatus(Employee.Status.INACTIVE);
        }

        return repo.save(employee);
    }

   
    public Employee getEmployeeById(Long id) {
        return repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Employee not found"));
    }

    public Employee updateEmployee(Long id, Employee updated) {

        Employee emp = getEmployee(id);

        emp.setName(updated.getName());
        emp.setDesignation(updated.getDesignation());
        emp.setEmail(updated.getEmail());
        emp.setAddress(updated.getAddress());
        emp.setBday(updated.getBday());
        emp.setJoinDate(updated.getJoinDate());
        emp.setExitDate(updated.getExitDate());

        if (emp.getExitDate() == null) {
            emp.setStatus(Employee.Status.ACTIVE);
        } else {
            emp.setStatus(Employee.Status.INACTIVE);
        }

        return repo.save(emp);
    }

    public void deleteEmployee(Long id) {
        repo.deleteById(id);
    }


    // -------------------------------------------------------
    // REPORT GENERATION
    // -------------------------------------------------------

    public List<Employee> getEmployeesActiveInMonth(YearMonth selectedMonth) {
        LocalDate start = selectedMonth.atDay(1);
        LocalDate end = selectedMonth.atEndOfMonth();

        return repo.findActiveEmployeesForMonth(start, end);
    }

    public ByteArrayInputStream generateMonthlyReport(int year, int month) {

        LocalDate start = LocalDate.of(year, month, 1);
        LocalDate end = start.withDayOfMonth(start.lengthOfMonth());

        List<Employee> employees = repo.findActiveEmployeesForMonth(start, end);

        try (Workbook workbook = new XSSFWorkbook()) {

            Sheet sheet = workbook.createSheet("Active Employees");

            Row header = sheet.createRow(0);
            header.createCell(0).setCellValue("ID");
            header.createCell(1).setCellValue("Name");
            header.createCell(2).setCellValue("Designation");
            header.createCell(3).setCellValue("Email");
            header.createCell(4).setCellValue("Join Date");
            header.createCell(5).setCellValue("Exit Date");
            header.createCell(6).setCellValue("Status");

            int rowIndex = 1;

            for (Employee e : employees) {
                Row row = sheet.createRow(rowIndex++);
                row.createCell(0).setCellValue(e.getId());
                row.createCell(1).setCellValue(e.getName());
                row.createCell(2).setCellValue(e.getDesignation());
                row.createCell(3).setCellValue(e.getEmail());
                row.createCell(4).setCellValue(e.getJoinDate().toString());
                row.createCell(5).setCellValue(e.getExitDate() == null ? "" : e.getExitDate().toString());
                row.createCell(6).setCellValue(e.getStatus().toString());
            }

            ByteArrayOutputStream out = new ByteArrayOutputStream();
            workbook.write(out);

            return new ByteArrayInputStream(out.toByteArray());

        } catch (Exception ex) {
            throw new RuntimeException("Error generating report", ex);
        }
    }
}
