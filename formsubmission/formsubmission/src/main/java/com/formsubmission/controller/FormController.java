package com.formsubmission.controller;

import com.formsubmission.model.FormData;
import com.formsubmission.service.EmailService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/form")
@CrossOrigin(origins = "http://localhost:5173")
public class FormController {

    private final EmailService emailService;

    @Autowired
    public FormController(EmailService emailService) {
        this.emailService = emailService;
    }

    @PostMapping("/submit")
    public ResponseEntity<?> submitForm(@RequestBody FormData formData) {
        try {
            emailService.sendEmail(formData);

            return ResponseEntity.ok().body(
                    new ApiResponse(true, "✅ Form submitted successfully! Your application has been received.")
            );
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(
                    new ApiResponse(false, "❌ Failed to submit the form! Please try again later.")
            );
        }
    }

    record ApiResponse(boolean success, String message) {
    }
}