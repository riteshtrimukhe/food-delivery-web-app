package com.ritesh.foodbackend.controller;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class HealthController {

    private static final Logger log = LoggerFactory.getLogger(HealthController.class);

    @Autowired
    private JdbcTemplate jdbcTemplate;

    @GetMapping("/health")
    public ResponseEntity<Map<String, Object>> healthCheck() {
        Map<String, Object> status = new HashMap<>();
        status.put("status", "UP");
        
        try {
            Integer val = jdbcTemplate.queryForObject("SELECT 1", Integer.class);
            if (val != null && val == 1) {
                status.put("database", "CONNECTED");
            } else {
                status.put("database", "UNEXPECTED_RESPONSE");
            }
            return ResponseEntity.ok(status);
        } catch (Exception e) {
            status.put("status", "DOWN");
            status.put("database", "DISCONNECTED");
            status.put("error", e.getMessage());
            return ResponseEntity.status(500).body(status);
        }
    }

    // Runs every 5 minutes (300,000 milliseconds) to keep database pool active
    @Scheduled(fixedRate = 300000)
    public void pingDatabase() {
        log.info("Checking database connection to keep database active...");
        try {
            Integer val = jdbcTemplate.queryForObject("SELECT 1", Integer.class);
            if (val != null && val == 1) {
                log.info("Database ping successful!");
            } else {
                log.warn("Database ping returned unexpected response.");
            }
        } catch (Exception e) {
            log.error("Database ping failed: " + e.getMessage());
        }
    }

    // Runs every 10 minutes (600,000 milliseconds) to keep the Render server active
    @Scheduled(fixedRate = 600000)
    public void pingSelf() {
        log.info("Pinging self to prevent Render inactivity shutdown...");
        try {
            String selfUrl = System.getenv("APP_SELF_URL");
            if (selfUrl == null || selfUrl.isEmpty()) {
                selfUrl = "https://food-delivery-web-app-mbmt.onrender.com";
            }
            String targetUrl = selfUrl + "/api/health";
            
            java.net.URL url = new java.net.URL(targetUrl);
            java.net.HttpURLConnection con = (java.net.HttpURLConnection) url.openConnection();
            con.setRequestMethod("GET");
            con.setConnectTimeout(10000);
            con.setReadTimeout(10000);
            int status = con.getResponseCode();
            log.info("Self-ping response code: " + status);
            con.disconnect();
        } catch (Exception e) {
            log.error("Self-ping failed: " + e.getMessage());
        }
    }
}
