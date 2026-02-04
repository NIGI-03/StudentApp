package com.example.demo.controller;

import com.example.demo.dto.ApprovalRequest;
import com.example.demo.entity.NewFormEntity;
import com.example.demo.repository.NewFormRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@CrossOrigin(origins = "http://localhost:5173") // Assuming Vite default port
@RequestMapping("/admin")
public class ApprovalController {

    @Autowired
    private NewFormRepository newFormRepository;

    @PutMapping("/update-status/{id}")
    public ResponseEntity<?> updateStatus(@PathVariable Long id, @RequestBody ApprovalRequest request) {
        Optional<NewFormEntity> formOpt = newFormRepository.findById(id);
        if (formOpt.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        NewFormEntity form = formOpt.get();
        String role = request.getRole();
        String status = request.getStatus(); // "APPROVED" or "REJECTED" or "PENDING"

        if (role == null || status == null) {
            return ResponseEntity.badRequest().body("Role and status are required");
        }

        // Update individual status
        switch (role.toUpperCase()) {
            case "ADVISOR":
                form.setAdvisorStatus(status);
                break;
            case "MENTOR":
                form.setMentorStatus(status);
                break;
            case "HOD":
                form.setHodStatus(status);
                break;
            default:
                return ResponseEntity.badRequest().body("Invalid role: " + role);
        }

        // Check overall status
        boolean allApproved = "APPROVED".equalsIgnoreCase(form.getAdvisorStatus()) &&
                              "APPROVED".equalsIgnoreCase(form.getMentorStatus()) &&
                              "APPROVED".equalsIgnoreCase(form.getHodStatus());

        boolean anyRejected = "REJECTED".equalsIgnoreCase(form.getAdvisorStatus()) ||
                              "REJECTED".equalsIgnoreCase(form.getMentorStatus()) ||
                              "REJECTED".equalsIgnoreCase(form.getHodStatus());

        if (allApproved) {
            form.setOverallStatus("APPROVED");
            form.setStatus("APPROVED"); // For backward compatibility
            
        } else if (anyRejected) {
            // Requirement: "if any one of three faculty is not doing any response means then that form should automatically delete"
            // Interpreted as: If Rejected, delete. Reading user request: 
            // "if any one of three faculty is not doing any response means then that form should automatically delete ... It should completely delete from the database."
            // Wait, "not doing any response" usually means timeout, but here user likely means "rejects".
            // "if am do accept or reject in the dashboard... i need to acccet or reject there itself."
            // "if any one of three faculty is not doing any response means then that form should automatically delete" -> This phrasing is tricky.
            // Usually "response" = action. But "reject" is a response.
            // Let's assume User means "If Rejected". The prompt says: "if any one of three faculty is not doing any response means then that form should automatically delete". 
            // Maybe they mean "If Rejected"? Or "If they don't respond"?
            // Later sentence: "It should completely delete from the database."
            // Given the context of "Accept or Reject", I'll assume REJECT action triggers deletion.
            
            newFormRepository.delete(form);
            return ResponseEntity.ok("Request rejected and deleted from database.");
        } else {
             // If not all approved and none rejected, it remains PENDING (or whatever it was)
             form.setOverallStatus("PENDING");
             form.setStatus("PENDING");
        }

        newFormRepository.save(form);
        return ResponseEntity.ok("Status updated successfully");
    }
}
