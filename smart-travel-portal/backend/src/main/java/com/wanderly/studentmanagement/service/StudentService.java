
package com.wanderly.studentmanagement.service;

import com.wanderly.studentmanagement.dto.StudentRequest;
import com.wanderly.studentmanagement.entity.Student;
import com.wanderly.studentmanagement.exception.ResourceNotFoundException;
import com.wanderly.studentmanagement.repository.StudentRepository;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StudentService {

    private final StudentRepository studentRepository;

    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    public Student getStudentById(int id) {
        return studentRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Student not found with ID: " + id));
    }

    public Student addStudent(StudentRequest request) {

        Student student = new Student();
        student.setName(request.getName());
        student.setEmail(request.getEmail());

        return studentRepository.save(student);
    }

    public Student updateStudent(int id, StudentRequest request) {

        Student student = getStudentById(id);

        student.setName(request.getName());
        student.setEmail(request.getEmail());

        return studentRepository.save(student);
    }

    public void deleteStudent(int id) {

        Student student = getStudentById(id);
        studentRepository.delete(student);
    }
}
