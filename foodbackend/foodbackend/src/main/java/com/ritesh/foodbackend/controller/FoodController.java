package com.ritesh.foodbackend.controller;

import com.ritesh.foodbackend.entity.FoodEntity;
import com.ritesh.foodbackend.service.FoodService;
import com.ritesh.foodbackend.service.ImageStorageService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/food")
@CrossOrigin("*")
public class FoodController {
    @Autowired
    private FoodService foodService;

    @Autowired
    private ImageStorageService imageStorageService;

    @PostMapping(value = "/add", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<FoodEntity> addFood(@RequestPart("food") FoodEntity food,
                                              @RequestPart("image") MultipartFile imageFile){

        String fileName = imageStorageService.saveImage(imageFile);
        food.setImageUrl("uploads/"+fileName);

        FoodEntity saved = foodService.addFood(food);
        return ResponseEntity.ok(saved);
    }

    @GetMapping("/getfoods")
    public ResponseEntity<List<FoodEntity>> getFoodList(){
        List<FoodEntity> foods = foodService.getFoodList();
        return ResponseEntity.ok(foods);
    }

    @GetMapping("/{id}")
    public ResponseEntity<FoodEntity> getFood(@PathVariable long id){
        FoodEntity food = foodService.getFood(id);
        return ResponseEntity.ok(food);
    }

    @DeleteMapping("delete/{id}")
    public ResponseEntity<String> deleteById(@PathVariable long id){
        boolean deleted = foodService.deleteFood(id);
        if(deleted){
            return ResponseEntity.ok("food deleted Successfully");
        }
        else {
            return ResponseEntity.status(404).body("Food item not found.");
        }
    }

}
