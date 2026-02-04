package com.example.demo.controller;

import com.example.demo.dto.AdminLogin;
import com.example.demo.entity.AdminRegisterEntity;
import com.example.demo.entity.NewFormEntity;
import com.example.demo.entity.StudentRegisterEntity;
import com.example.demo.repository.AdminRegisterRepository;
import com.example.demo.service.AdminService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/admin")
@CrossOrigin(origins = "http://localhost:5173")
public class   AdminController {

    @Autowired
    private AdminService adminService;
    @Autowired
    private AdminRegisterRepository adminRegisterRepository;
    @PostMapping("/save")
    public ResponseEntity<String> saveAdmin(@RequestBody AdminRegisterEntity admin) {

        String[] roles = admin.getRole().split(",");

        if (roles.length > 2) {
            return ResponseEntity.badRequest()
                    .body("Maximum two roles allowed");
        }

        adminRegisterRepository.save(admin);
        return ResponseEntity.ok("Admin added successfully");
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody AdminLogin login) {

        AdminRegisterEntity user = adminService.validateAdminLogin(login);

        if (user == null) {
            return ResponseEntity
                    .status(HttpStatus.UNAUTHORIZED)
                    .body("Invalid email / password / role");
        }

        Map<String, String> response = new HashMap<>();
        response.put("name", user.getName());
        response.put("role", login.getRole()); // selected role

        return ResponseEntity.ok(response);
    }



    @GetMapping("/counts/{name}/{role}")
    public Map<String, Long> getCounts(
            @PathVariable String name,
            @PathVariable String role) {
        return adminService.getCounts(name, role);
    }

    @GetMapping("/pending/{name}/{role}")
    public List<NewFormEntity> getPending(
            @PathVariable String name,
            @PathVariable String role) {
        return adminService.getPendingForms(name, role);
    }

    @PutMapping("/update-status/{id}/{status}/{role}")
    public void updateStatus(
            @PathVariable Long id,
            @PathVariable String status,
            @PathVariable String role) {
        adminService.updateStatus(id, status, role);
    }

    @GetMapping("/forms/{name}/{role}/{status}")
    public List<NewFormEntity> getForms(
            @PathVariable String name,
            @PathVariable String role,
            @PathVariable String status) {
        return adminService.getFormsByStatus(name, role, status);
    }

    @GetMapping("/all-forms/{name}/{role}")
    public List<NewFormEntity> getAllForms(
            @PathVariable String name,
            @PathVariable String role) {
        return adminService.getAllForms(name, role);
    }

    @GetMapping("/search/student/{regNo}")
    public ResponseEntity<StudentRegisterEntity> searchStudent(@PathVariable Long regNo) {
        StudentRegisterEntity student = adminService.searchStudent(regNo);
        return student != null ? ResponseEntity.ok(student) : ResponseEntity.notFound().build();
    }

    @GetMapping("/search/admin/{email}")
    public ResponseEntity<AdminRegisterEntity> searchAdmin(@PathVariable String email) {
        AdminRegisterEntity admin = adminService.searchAdmin(email);
        return admin != null ? ResponseEntity.ok(admin) : ResponseEntity.notFound().build();
    }

    @PutMapping("/update/password")
    public ResponseEntity<String> updatePassword(@RequestBody AdminLogin login) {
        try {
            adminService.updatePassword(login.getEmail(), login.getPassword());
            return ResponseEntity.ok("Password updated successfully");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
        }
    }
}
