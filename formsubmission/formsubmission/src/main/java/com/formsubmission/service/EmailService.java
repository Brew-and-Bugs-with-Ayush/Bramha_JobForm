package com.formsubmission.service;

import com.formsubmission.model.FormData;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.MailException;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
public class EmailService {

    private final JavaMailSender emailSender;

    @Value("${spring.mail.username}")
    private String recipientEmail;

    @Async
    public void sendEmail(FormData formData) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(recipientEmail);
        message.setSubject("📩 New Job Application - "
                + safe(formData.getFirstName()) + " " + safe(formData.getLastName()));
        message.setText(buildEmailBody(formData));

        try {
            emailSender.send(message);
            log.info("✅ Email sent successfully to {}", recipientEmail);
        } catch (MailException e) {
            log.error("❌ Error sending email: {}", e.getMessage(), e);
            throw new RuntimeException("Failed to send email", e);
        }
    }

    private String buildEmailBody(FormData formData) {

        return "A new job application has been submitted:\n\n" +
                "👤 Applicant Info\n" +
                "Name: " + safe(formData.getFirstName()) + " " +
                safe(formData.getLastName()) + "\n" +
                "Email: " + safe(formData.getEmail()) + "\n" +
                "Phone: " + safe(formData.getPhone()) + "\n" +
                "Location: " + safe(formData.getLocation()) + "\n\n" +
                "💼 Professional Info\n" +
                "Experience: " + safe(formData.getYearsExperience()) + " years\n" +
                "Software Expertise: " + joinList(formData.getSoftwareExpertise()) + "\n" +
                "Editing Styles: " + joinList(formData.getEditingStyles()) + "\n" +
                "Other Skills: " + safe(formData.getOtherSkills()) + "\n\n" +
                "📎 Links\n" +
                "Portfolio: " + safe(formData.getPortfolioUrl()) + "\n" +
                "LinkedIn: " + safe(formData.getLinkedinUrl()) + "\n\n" +
                "📅 Availability\n" +
                "Availability: " + safe(formData.getAvailability()) + "\n" +
                "Start Date: " + safe(formData.getStartDate()) + "\n\n" +
                "📝 Cover Letter\n" +
                safe(formData.getCoverLetter()) + "\n\n" +
                "📢 Heard From\n" +
                safe(formData.getHeardFrom()) + "\n";
    }

    private String safe(String value) {
        return (value == null || value.isBlank()) ? "N/A" : value.trim();
    }

    private String joinList(List<String> list) {
        return (list == null || list.isEmpty())
                ? "N/A"
                : list.stream().map(String::trim).collect(Collectors.joining(", "));
    }
}
