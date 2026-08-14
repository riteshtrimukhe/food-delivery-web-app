package com.ritesh.foodbackend.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;

@Service
public class ImageStorageService {

    @Value("${file.upload-dir}")
    private String uploadDir;

    public String saveImage(MultipartFile file) {
        String fileName = file.getOriginalFilename();

        try {
            File uploadFolder = new File(uploadDir).getAbsoluteFile();
            if (!uploadFolder.exists()) {
                uploadFolder.mkdirs();
            }

            File destination = new File(uploadFolder, fileName).getAbsoluteFile();
            file.transferTo(destination);

            return fileName;
        } catch (IOException e) {
            e.printStackTrace();
            return null;
        }
    }

    public boolean deleteImage(String imagePath) {
        if (imagePath == null || imagePath.isEmpty()) return false;

        File imageFile = new File(uploadDir, new File(imagePath).getName());
        if (imageFile.exists()) {
            return imageFile.delete();
        }
        return false;
    }
}

