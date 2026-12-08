package com.celebrio.celebrio_backend;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication(scanBasePackages = "com.celebrio.celebrio_backend")
public class CelebrioBackendApplication {

    public static void main(String[] args) {
        SpringApplication.run(CelebrioBackendApplication.class, args);
    }
}
