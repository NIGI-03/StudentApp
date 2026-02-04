package com.example.demo.service;

import com.example.demo.dto.AdminLogin;
import com.example.demo.entity.AdminRegisterEntity;
import com.example.demo.entity.NewFormEntity;
import com.example.demo.entity.StudentRegisterEntity;
import com.example.demo.repository.AdminRegisterRepository;
import com.example.demo.repository.NewFormRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class AdminService {

    @Autowired
    private AdminRegisterRepository adminRegisterRepository;
    @Autowired
    private NewFormRepository newFormRepository;
    public void saveAdmin(AdminRegisterEntity admin) {

        String[] roles = admin.getRole().split(",");

        if (roles.length > 2) {
            throw new RuntimeException("Maximum two roles allowed");
        }

        adminRegisterRepository.save(admin);
    }

    public AdminRegisterEntity validateAdminLogin(AdminLogin dto) {

        AdminRegisterEntity user =
                adminRegisterRepository.findByEmail(dto.getEmail());

        if (user == null) return null;

        if (!user.getPassword().equals(dto.getPassword())) {
            return null;
        }

        // stored roles: "ADVISOR,MENTOR"
        String[] roles = user.getRole().split(",");

        for (String r : roles) {
            if (r.trim().equalsIgnoreCase(dto.getRole())) {
                return user;
            }
        }

        return null;
    }

    public Map<String, Long> getCounts(String name, String role) {
        Map<String, Long> map = new HashMap<>();

        switch (role.toUpperCase()) {
            case "ADVISOR" -> {
                map.put("pending", newFormRepository.countByAdvisorNameAndAdvisorStatus(name, "PENDING"));
                map.put("approved", newFormRepository.countByAdvisorNameAndAdvisorStatus(name, "APPROVED"));
                map.put("rejected", newFormRepository.countByAdvisorNameAndAdvisorStatus(name, "REJECTED"));
            }
            case "MENTOR" -> {
                map.put("pending", newFormRepository.countByMentorNameAndMentorStatus(name, "PENDING"));
                map.put("approved", newFormRepository.countByMentorNameAndMentorStatus(name, "APPROVED"));
                map.put("rejected", newFormRepository.countByMentorNameAndMentorStatus(name, "REJECTED"));
            }
            case "HOD" -> {
                map.put("pending", newFormRepository.countByHodNameAndHodStatus(name, "PENDING"));
                map.put("approved", newFormRepository.countByHodNameAndHodStatus(name, "APPROVED"));
                map.put("rejected", newFormRepository.countByHodNameAndHodStatus(name, "REJECTED"));
            }
        }
        return map;
    }

    public List<NewFormEntity> getPendingForms(String name, String role) {
        return switch (role.toUpperCase()) {
            case "ADVISOR" -> newFormRepository.findByAdvisorNameAndAdvisorStatus(name, "PENDING");
            case "MENTOR" -> newFormRepository.findByMentorNameAndMentorStatus(name, "PENDING");
            case "HOD" -> newFormRepository.findByHodNameAndHodStatus(name, "PENDING");
            default -> List.of();
        };
    }

    public List<NewFormEntity> getFormsByStatus(String name, String role, String status) {
        return switch (role.toUpperCase()) {
            case "ADVISOR" -> newFormRepository.findByAdvisorNameAndAdvisorStatus(name, status);
            case "MENTOR" -> newFormRepository.findByMentorNameAndMentorStatus(name, status);
            case "HOD" -> newFormRepository.findByHodNameAndHodStatus(name, status);
            default -> List.of();
        };
    }

    public void updateStatus(Long id, String status, String role) {
        NewFormEntity form = newFormRepository.findById(id).orElseThrow();
        
        switch (role.toUpperCase()) {
            case "ADVISOR" -> form.setAdvisorStatus(status);
            case "MENTOR" -> form.setMentorStatus(status);
            case "HOD" -> form.setHodStatus(status);
        }

        // Logic for overall status
        if ("REJECTED".equalsIgnoreCase(status)) {
            form.setOverallStatus("REJECTED");
        } else if ("APPROVED".equalsIgnoreCase(status)) {
            // If all three agree, overall is approved? 
            // Or if just HOD approves? 
            // Usually it's a sequence: Mentor -> Advisor -> HOD.
            // If HOD approves, it's finally approved.
            if ("HOD".equalsIgnoreCase(role)) {
                form.setOverallStatus("APPROVED");
            }
        }
        
        newFormRepository.save(form);
    }

    @Autowired
    private com.example.demo.repository.StudentRegisterRepository studentRegisterRepository;

    public StudentRegisterEntity searchStudent(Long regNo) {
        return studentRegisterRepository.findByRegNo(regNo);
    }

    public AdminRegisterEntity searchAdmin(String email) {
        return adminRegisterRepository.findByEmail(email);
    }

    public void updatePassword(String email, String newPassword) {
        AdminRegisterEntity admin = adminRegisterRepository.findByEmail(email);
        if (admin != null) {
            admin.setPassword(newPassword);
            adminRegisterRepository.save(admin);
        } else {
            throw new RuntimeException("Admin not found");
        }
    }

    public List<NewFormEntity> getAllForms(String name, String role) {
        return switch (role.toUpperCase()) {
            case "ADVISOR" -> newFormRepository.findByAdvisorName(name); // Assuming this method exists or I need to use findByAdvisorNameAndAdvisorStatus for all statuses? 
            // Actually newFormRepository likely doesn't have findByAdvisorName. Let's check repository.
            // If not, I'll have to rely on existing or add new ones. 
            // For now, let's use the pattern from getPendingForms but remove status filter if possible, 
            // BUT getPendingForms uses specific method names. 
            // I'll check NewFormRepository first or just add the derived query methods.
            case "MENTOR" -> newFormRepository.findByMentorName(name);
            case "HOD" -> newFormRepository.findByHodName(name);
            default -> List.of();
        };
    }
}
