package com.formsubmission.service;

import com.formsubmission.model.FormData;
import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.MailException;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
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
        try {
            MimeMessage message = emailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");

            helper.setTo(recipientEmail);
            helper.setSubject("📩 New Job Application - "
                    + safe(formData.getFirstName()) + " " + safe(formData.getLastName()));

            helper.setText(buildEmailBody(formData), true);

            emailSender.send(message);
            log.info("✅ Email sent successfully to {}", recipientEmail);
        }
        catch (MailException | MessagingException e) {
            log.error("❌ Error sending email: {}", e.getMessage(), e);
            throw new RuntimeException("Failed to send email", e);
        }
    }

    private String buildEmailBody(FormData formData) {

        return """
            <html>
            <body style="font-family: Arial, sans-serif; line-height: 1.6;">

                <h3>📩 New Job Application Submitted</h3>

                <h4>👤 Applicant Info</h4>
                <p>
                    <b>Name:</b> %s %s<br>
                    <b>Email:</b> %s<br>
                    <b>Phone:</b> %s<br>
                    <b>Location:</b> %s
                </p>

                <h4>💼 Professional Info</h4>
                <p>
                    <b>Experience:</b> %s years<br>
                    <b>Software Expertise:</b> %s<br>
                    <b>Editing Styles:</b> %s<br>
                    <b>Other Skills:</b> %s
                </p>

                <h4>📎 Links</h4>
                <p>
                    <b>Portfolio:</b>
                    <a href="%s" target="_blank">%s</a><br>

                    <b>LinkedIn:</b>
                    <a href="%s" target="_blank">%s</a>
                </p>

                <h4>📅 Availability</h4>
                <p>
                    <b>Availability:</b> %s<br>
                    <b>Start Date:</b> %s
                </p>

                <h4>📝 Cover Letter</h4>
                <p>%s</p>

                <h4>📢 Heard From</h4>
                <p>%s</p>

            </body>
            </html>
            """.formatted(
                safe(formData.getFirstName()),
                safe(formData.getLastName()),
                safe(formData.getEmail()),
                safe(formData.getPhone()),
                safe(formData.getLocation()),
                safe(formData.getYearsExperience()),
                joinList(formData.getSoftwareExpertise()),
                joinList(formData.getEditingStyles()),
                safe(formData.getOtherSkills()),
                safe(formData.getPortfolioUrl()),
                safe(formData.getPortfolioUrl()),
                safe(formData.getLinkedinUrl()),
                safe(formData.getLinkedinUrl()),
                safe(formData.getAvailability()),
                safe(formData.getStartDate()),
                safe(formData.getCoverLetter()),
                safe(formData.getHeardFrom())
        );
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
