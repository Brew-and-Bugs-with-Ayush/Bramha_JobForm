package com.formsubmission;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableAsync;

@SpringBootApplication
@EnableAsync
public class FormsubmissionApplication {

	public static void main(String[] args) {
		SpringApplication.run(FormsubmissionApplication.class, args);
	}

}
