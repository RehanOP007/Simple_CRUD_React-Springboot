package com.example.demo.model;

import java.time.LocalDate;

import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Employee {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String designation;
    private String email;
    private LocalDate bday;
    private String address;

    private LocalDate joinDate;
    private LocalDate exitDate;    // null = still working

    @Enumerated(EnumType.STRING)
    private Status status;         // ACTIVE / INACTIVE

    public enum Status {
        ACTIVE, INACTIVE
    }
}
