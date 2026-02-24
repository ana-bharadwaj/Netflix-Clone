package com.example.netflix_clone.controllers;

import com.example.netflix_clone.config.JwtUtil;
import com.example.netflix_clone.models.User;
import com.example.netflix_clone.repositories.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/watchlist")
@CrossOrigin(origins = "http://localhost:5173")
public class WatchlistController{

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private JwtUtil jwtUtil;

    // Helper to extract email from token
    private String getEmailFromToken(String authHeader) {
        String token = authHeader.substring(7);
        return jwtUtil.extractEmail(token);
    }

    @PostMapping("/add")
    public Map<String, String> addToWatchlist(
            @RequestHeader("Authorization") String authHeader,
            @RequestBody Map<String, Integer> body) {

        String email = getEmailFromToken(authHeader);
        User user = userRepository.findByEmail(email);
        Integer movieId = body.get("movieId");

        if (!user.getWatchList().contains(movieId)) {
            user.getWatchList().add(movieId);
            userRepository.save(user);
            return Map.of("message", "Added to watchlist");
        }
        return Map.of("message", "Already in watchlist");
    }

    @DeleteMapping("/remove")
    public Map<String, String> removeFromWatchlist(
            @RequestHeader("Authorization") String authHeader,
            @RequestBody Map<String, Integer> body) {

        String email = getEmailFromToken(authHeader);
        User user = userRepository.findByEmail(email);
        user.getWatchList().remove(body.get("movieId"));
        userRepository.save(user);
        return Map.of("message", "Removed from watchlist");
    }

    @GetMapping("/all")
    public List<Integer> getWatchlist(
            @RequestHeader("Authorization") String authHeader) {

        String email = getEmailFromToken(authHeader);
        return userRepository.findByEmail(email).getWatchList();
    }
}