package com.formsubmission.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class FormData {
    private String firstName;
    private String lastName;
    private String email;
    private String phone;
    private String location;
    private String yearsExperience;
    private List<String> softwareExpertise; // JSON array → List
    private String portfolioUrl;
    private String linkedinUrl;
    private List<String> editingStyles; // JSON array → List
    private String otherSkills;
    private String availability;
    private String startDate;
    private String coverLetter;
    private String heardFrom;
}
