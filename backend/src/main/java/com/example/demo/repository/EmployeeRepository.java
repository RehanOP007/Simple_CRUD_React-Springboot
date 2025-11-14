package com.example.demo.repository;

import java.time.LocalDate;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.example.demo.model.Employee;

public interface EmployeeRepository extends JpaRepository<Employee, Long> {

    @Query("SELECT e FROM Employee e WHERE " +
            "e.joinDate <= :endOfMonth AND " +
            "(e.exitDate IS NULL OR e.exitDate >= :startOfMonth)")
    List<Employee> findActiveEmployeesForMonth(LocalDate startOfMonth, LocalDate endOfMonth);
}

