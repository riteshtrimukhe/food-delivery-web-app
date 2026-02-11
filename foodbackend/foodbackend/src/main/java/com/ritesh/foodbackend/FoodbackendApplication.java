package com.ritesh.foodbackend;

import io.github.cdimascio.dotenv.Dotenv;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class FoodbackendApplication {

	public static void main(String[] args) {
		// Load .env file FIRST before Spring Boot starts
		System.out.println("📁 Current working directory: " + System.getProperty("user.dir"));
		
		try {
			Dotenv dotenv = Dotenv.configure()
					.ignoreIfMissing()
					.load();
			
			if (dotenv.entries().isEmpty()) {
				System.err.println("⚠️ WARNING: No .env file found or it's empty!");
				System.err.println("Looking for .env in: " + new java.io.File(".env").getAbsolutePath());
			}
			
			// Set all .env variables as system properties  
			dotenv.entries().forEach(entry -> {
				System.setProperty(entry.getKey(), entry.getValue());
				System.out.println("✅ Loaded: " + entry.getKey() + " = " + 
					(entry.getValue().length() > 30 ? entry.getValue().substring(0, 30) + "..." : entry.getValue()));
			});
			
			System.out.println("✅ Total: " + dotenv.entries().size() + " environment variables loaded");
			
		} catch (Exception e) {
			System.err.println("❌ Error loading .env: " + e.getMessage());
			e.printStackTrace();
		}
		
		SpringApplication.run(FoodbackendApplication.class, args);
	}

}
