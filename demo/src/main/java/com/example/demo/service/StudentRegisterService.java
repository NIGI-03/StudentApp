package com.example.demo.service;

import com.example.demo.entity.NewFormEntity;
import com.example.demo.entity.StudentRegisterEntity;
import com.example.demo.repository.NewFormRepository;
import com.example.demo.repository.StudentRegisterRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class StudentRegisterService
{
    @Autowired
    private StudentRegisterRepository studentRegisterRepository;
    @Autowired
    private NewFormRepository newFormRepository;
    public StudentRegisterEntity savaData(StudentRegisterEntity studentRegisterEntity)
    {
            return studentRegisterRepository.save(studentRegisterEntity);
    }

    public boolean validateLogin(Long regNo, String password) {

        if (regNo == null || password == null) {
            return false;
        }

        StudentRegisterEntity user =
                studentRegisterRepository.findByRegNo(regNo);

        if (user == null || user.getPassword() == null) {
            return false;
        }

        return user.getPassword().equals(password);
    }

    public StudentRegisterEntity getStudentDetails(Long regNo) {
        return studentRegisterRepository.findByRegNo(regNo);
    }


    public void updatePassword(long regNo, String newPassword) {
        StudentRegisterEntity student = studentRegisterRepository.findByRegNo(regNo);
        if (student != null) {
            student.setPassword(newPassword);
            studentRegisterRepository.save(student);
        } else {
            throw new RuntimeException("Student not found");
        }
    }

    public NewFormEntity newFormData(NewFormEntity newFormEntity)
    {
        return newFormRepository.save(newFormEntity);
    }
    public List<NewFormEntity> history(long regNo) {
        return newFormRepository.findByRegNo(regNo);
    }
}
