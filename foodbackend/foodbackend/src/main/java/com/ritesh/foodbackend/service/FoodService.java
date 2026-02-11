package com.ritesh.foodbackend.service;

import com.ritesh.foodbackend.entity.FoodEntity;
import com.ritesh.foodbackend.repo.FoodRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class FoodService {
    @Autowired
    private FoodRepo foodRepo;


    public FoodEntity addFood(FoodEntity food) {
        return foodRepo.save(food);
    }


    public List<FoodEntity> getFoodList() {
        return foodRepo.findAll();
    }

    public FoodEntity getFood(long id){
        return foodRepo.findById(id).orElseThrow(()-> new RuntimeException("food not found for id "+id));
    }

    @Autowired
    private ImageStorageService imageStorageService;

    public boolean deleteFood(long id) {
        Optional<FoodEntity> Optionalfood = foodRepo.findById(id);
        if(Optionalfood.isPresent()){
            FoodEntity food = Optionalfood.get();

            imageStorageService.deleteImage(food.getImageUrl());
            foodRepo.deleteById(id);
            return true;
        }
        return false;
    }
}
