package com.project.project.Redis;

import com.project.project.Entity.User;
import com.project.project.Repo.UserRepo;
import lombok.RequiredArgsConstructor;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UserCacheService {

    private final UserRepo userRepo;

    @Cacheable(value = "users", key = "#email")
    public User getUserByEmail(String email) {

        System.out.println("🔥 DB HIT for: " + email);

        return userRepo.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }
}