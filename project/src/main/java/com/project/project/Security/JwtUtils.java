package com.project.project.Security;

import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import org.springframework.stereotype.Component;

import java.security.Key;
import java.util.Date;

@Component
public class JwtUtils {

    private static final String SECRET =
            "ajbkjdbckhdhsdbhjdsbhjsdhjbsdchjcbhajbkjdbckhdhsdbhjdsbhjsdhjbsdchjcbh";

    private Key key() {
        return Keys.hmacShaKeyFor(SECRET.getBytes());
    }

    // ACCESS TOKEN (15 min)
    public String generateAccessToken(String email, String role) {
        return buildToken(email, role, "access", 15 * 60 * 1000);
    }

    // REFRESH TOKEN (7 days)
    public String generateRefreshToken(String email, String role) {
        return buildToken(email, role, "refresh", 7L * 24 * 60 * 60 * 1000);
    }

    private String buildToken(String email, String role, String type, long expMillis) {
        Date now = new Date();

        return Jwts.builder()
                .setSubject(email)
                .claim("role", role)
                .claim("type", type)
                .setIssuedAt(now)
                .setExpiration(new Date(now.getTime() + expMillis))
                .signWith(key(), SignatureAlgorithm.HS256)
                .compact();
    }

    private Claims getClaims(String token) {
        return Jwts.parserBuilder()
                .setSigningKey(key())
                .build()
                .parseClaimsJws(token)
                .getBody();
    }

    public String extractEmail(String token) {
        return getClaims(token).getSubject();
    }

    public String extractRole(String token) {
        return getClaims(token).get("role", String.class);
    }

    public String extractType(String token) {
        return getClaims(token).get("type", String.class);
    }

    public boolean validateToken(String token) {
        try {
            getClaims(token);
            return true;
        } catch (JwtException e) {
            return false;
        }
    }
}