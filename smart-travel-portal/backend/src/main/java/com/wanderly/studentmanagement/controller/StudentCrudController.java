
package com.wanderly.studentmanagement.controller;

import com.wanderly.studentmanagement.dto.StudentRequest;
import com.wanderly.studentmanagement.entity.Student;
import com.wanderly.studentmanagement.service.StudentService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/students")
@CrossOrigin(origins = "http://localhost:5173")
public class StudentCrudController {

    private final StudentService studentService;

    public StudentCrudController(StudentService studentService) {
        this.studentService = studentService;
    }

    // GET all students
    @GetMapping
    public ResponseEntity<List<Student>> getAllStudents() {
        return ResponseEntity.ok(studentService.getAllStudents());
    }

    // GET student by ID
    @GetMapping("/{id}")
    public ResponseEntity<Student> getStudentById(@PathVariable int id) {
        return ResponseEntity.ok(studentService.getStudentById(id));
    }

    // POST add student
    @PostMapping
    public ResponseEntity<Student> addStudent(
            @Valid @RequestBody StudentRequest request) {

        Student student = studentService.addStudent(request);

        return ResponseEntity.status(HttpStatus.CREATED).body(student);
    }

    // PUT update student
    @PutMapping("/{id}")
    public ResponseEntity<Student> updateStudent(
            @PathVariable int id,
            @Valid @RequestBody StudentRequest request) {

        Student student = studentService.updateStudent(id, request);

        return ResponseEntity.ok(student);
    }

    // DELETE student
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteStudent(@PathVariable int id) {

        studentService.deleteStudent(id);

        return ResponseEntity.ok("Student deleted successfully");
    }
}
