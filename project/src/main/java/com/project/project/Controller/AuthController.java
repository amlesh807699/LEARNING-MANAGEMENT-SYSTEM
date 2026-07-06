package com.project.project.Controller;

import com.project.project.Entity.Role;
import com.project.project.Entity.User;
import com.project.project.Redis.UserCacheService;
import com.project.project.Repo.StudentRepo;
import com.project.project.Repo.TeacherRepo;
import com.project.project.Repo.UserRepo;
import com.project.project.Security.JwtUtils;

import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.scheduling.annotation.Async;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.Map;
import java.util.UUID;

@Slf4j
@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
public class AuthController {

    private final UserRepo userRepo;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtils jwtUtils;
    private final JavaMailSender mailSender;
    private final UserCacheService userCacheService;
    private final StudentRepo studentRepo;
    private final TeacherRepo teacherRepo;

    // ================= REGISTER =================
    @PostMapping("/register")
    public ResponseEntity<?> register(@Valid @RequestBody User user) {

        log.info("REGISTER API HIT | email: {}", user.getEmail());

        if (userRepo.findByEmail(user.getEmail()).isPresent()) {
            log.warn("REGISTER FAILED - Email exists: {}", user.getEmail());
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body("Email already exists");
        }

        if (user.getRole() == Role.ADMIN) {
            log.warn("REGISTER BLOCKED - Admin attempt: {}", user.getEmail());
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body("ADMIN cannot register");
        }

        if (user.getRole() != Role.STUDENT && user.getRole() != Role.TEACHER) {
            log.warn("REGISTER FAILED - Invalid role: {}", user.getRole());
            return ResponseEntity.badRequest().body("Invalid role");
        }

        user.setPassword(passwordEncoder.encode(user.getPassword()));
        user.setVerified(false);
        user.setProfileCompleted(false);

        String token = UUID.randomUUID().toString();
        user.setVerificationToken(token);
        user.setVerificationTokenExpiry(LocalDateTime.now().plusMinutes(15));

        userRepo.save(user);

        log.info("USER SAVED SUCCESSFULLY | email: {}", user.getEmail());

        String link = "http://localhost:5173/verify-email?token=" + token;

        sendVerificationEmail(user.getEmail(), user.getName(), link);

        log.info("VERIFICATION EMAIL SENT | email: {}", user.getEmail());

        return ResponseEntity.status(HttpStatus.CREATED)
                .body("Registered. Verify email.");
    }

    // ================= VERIFY EMAIL =================
    @GetMapping("/verify-email")
    public ResponseEntity<?> verifyEmail(@RequestParam String token) {

        log.info("EMAIL VERIFY REQUEST | token: {}", token);

        User user = userRepo.findByVerificationToken(token)
                .orElseThrow(() -> {
                    log.error("INVALID VERIFY TOKEN: {}", token);
                    return new RuntimeException("Invalid link");
                });

        if (Boolean.TRUE.equals(user.getVerified())) {
            log.warn("ALREADY VERIFIED | email: {}", user.getEmail());
            return ResponseEntity.badRequest().body("Already verified");
        }

        if (user.getVerificationTokenExpiry() == null ||
                user.getVerificationTokenExpiry().isBefore(LocalDateTime.now())) {

            log.warn("TOKEN EXPIRED | email: {}", user.getEmail());
            return ResponseEntity.badRequest().body("Link expired");
        }

        user.setVerified(true);
        user.setVerificationToken(null);
        user.setVerificationTokenExpiry(null);

        userRepo.save(user);

        log.info("EMAIL VERIFIED SUCCESS | email: {}", user.getEmail());

        return ResponseEntity.ok("Email verified");
    }

    // ================= LOGIN =================
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> body,
                                   HttpServletResponse response) {

        String email = body.get("email");
        String password = body.get("password");

        log.info("LOGIN ATTEMPT | email: {}", email);

        User user = userCacheService.getUserByEmail(email);

        if (user == null) {
            log.warn("LOGIN FAILED - USER NOT FOUND | email: {}", email);
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body("User not found");
        }

        if (!Boolean.TRUE.equals(user.getVerified())) {
            log.warn("LOGIN FAILED - NOT VERIFIED | email: {}", email);
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body("Email not verified");
        }

        if (!passwordEncoder.matches(password, user.getPassword())) {
            log.warn("LOGIN FAILED - WRONG PASSWORD | email: {}", email);
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body("Invalid credentials");
        }

        String accessToken = jwtUtils.generateAccessToken(user.getEmail(), user.getRole().name());
        String refreshToken = jwtUtils.generateRefreshToken(user.getEmail(), user.getRole().name());

        Cookie accessCookie = new Cookie("token", accessToken);
        accessCookie.setHttpOnly(true);
        accessCookie.setPath("/");
        accessCookie.setMaxAge(15 * 60);

        Cookie refreshCookie = new Cookie("refreshToken", refreshToken);
        refreshCookie.setHttpOnly(true);
        refreshCookie.setPath("/");
        refreshCookie.setMaxAge(7 * 24 * 60 * 60);

        response.addCookie(accessCookie);
        response.addCookie(refreshCookie);

        log.info("LOGIN SUCCESS | email: {}, role: {}", email, user.getRole());

        return ResponseEntity.ok("Login success");
    }

    // ================= REFRESH =================
    @PostMapping("/refresh")
    public ResponseEntity<?> refresh(HttpServletRequest request,
                                     HttpServletResponse response) {

        log.info("REFRESH TOKEN REQUEST");

        String refreshToken = null;

        if (request.getCookies() != null) {
            for (Cookie c : request.getCookies()) {
                if ("refreshToken".equals(c.getName())) {
                    refreshToken = c.getValue();
                }
            }
        }

        if (refreshToken == null || !jwtUtils.validateToken(refreshToken)) {
            log.warn("REFRESH FAILED - INVALID TOKEN");
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body("Invalid refresh token");
        }

        String email = jwtUtils.extractEmail(refreshToken);
        String role = jwtUtils.extractRole(refreshToken);

        String newAccessToken = jwtUtils.generateAccessToken(email, role);

        Cookie accessCookie = new Cookie("token", newAccessToken);
        accessCookie.setHttpOnly(true);
        accessCookie.setPath("/");
        accessCookie.setMaxAge(15 * 60);

        response.addCookie(accessCookie);

        log.info("REFRESH SUCCESS | email: {}", email);

        return ResponseEntity.ok("Token refreshed");
    }

    // ================= ME =================
    @GetMapping("/me")
    public ResponseEntity<?> me(HttpServletRequest request) {

        String email = (String) request.getAttribute("email");

        log.info("ME API CALL | email: {}", email);

        if (email == null) {
            log.warn("ME FAILED - UNAUTHORIZED");
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        User user = userRepo.findByEmail(email)
                .orElseThrow(() -> {
                    log.error("USER NOT FOUND IN ME API | email: {}", email);
                    return new RuntimeException("User not found");
                });

        return ResponseEntity.ok(Map.of(
                "id", user.getId(),
                "name", user.getName(),
                "email", user.getEmail(),
                "role", user.getRole().name()
        ));
    }

    // ================= LOGOUT =================
    @PostMapping("/logout")
    public ResponseEntity<?> logout(HttpServletResponse response) {

        log.info("LOGOUT REQUEST");

        Cookie access = new Cookie("token", "");
        access.setHttpOnly(true);
        access.setPath("/");
        access.setMaxAge(0);

        Cookie refresh = new Cookie("refreshToken", "");
        refresh.setHttpOnly(true);
        refresh.setPath("/");
        refresh.setMaxAge(0);

        response.addCookie(access);
        response.addCookie(refresh);

        log.info("LOGOUT SUCCESS");

        return ResponseEntity.ok("Logged out");
    }

    // ================= EMAIL =================
    @Async
    private void sendVerificationEmail(String to, String name, String link) {

        log.info("SENDING EMAIL | to: {}", to);

        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(to);
        message.setSubject("Verify Account");
        message.setText("Hi " + name + "\nVerify here: " + link);

        mailSender.send(message);

        log.info("EMAIL SENT SUCCESS | to: {}", to);
    }
}