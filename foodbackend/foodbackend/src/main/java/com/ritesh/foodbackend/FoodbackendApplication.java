package com.ritesh.foodbackend;

import io.github.cdimascio.dotenv.Dotenv;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class FoodbackendApplication {

	static {
		try {
			Dotenv dotenv = Dotenv.configure()
					.ignoreIfMissing()
					.load();
			
			// Set all .env variables as system properties  
			dotenv.entries().forEach(entry -> {
				System.setProperty(entry.getKey(), entry.getValue());
			});
		} catch (Exception e) {
			System.err.println("❌ Error loading .env in static block: " + e.getMessage());
		}
	}

	public static void main(String[] args) {
		System.out.println("📁 Current working directory: " + System.getProperty("user.dir"));
		SpringApplication.run(FoodbackendApplication.class, args);
	}

}
