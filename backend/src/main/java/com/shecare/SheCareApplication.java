package com.shecare;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableAsync;

@SpringBootApplication
@EnableAsync
public class SheCareApplication {
    public static void main(String[] args) {
        SpringApplication.run(SheCareApplication.class, args);
    }
}