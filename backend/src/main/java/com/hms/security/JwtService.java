package com.hms.security;

import com.hms.entity.User;
import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import java.util.*;

/**
 * JwtService - handles all JWT token operations.
 *
 * JWT = JSON Web Token. It has 3 parts separated by dots:
 *   Header.Payload.Signature
 *
 * generateToken() - creates a signed token with user's email + role
 * validateToken() - checks if the token is valid and not expired
 * extractUsername() - reads email from inside the token
 */
@Service
public class JwtService {

    @Value("${jwt.secret}")
    private String jwtSecret;

    @Value("${jwt.expiry_time}")
    private Long expiryTime;

    // Converts the Base64 secret string into a cryptographic key
    private SecretKey signingKey() {
        return Keys.hmacShaKeyFor(Base64.getDecoder().decode(jwtSecret));
    }

    // Creates JWT token. The token contains: email (subject), role (claim), issued time, expiry time
    public String generateToken(User user) {
        Map<String, Object> claims = new HashMap<>();
        claims.put("role", user.getRole().name());
        claims.put("name", user.getFullName());

        return Jwts.builder()
                .setClaims(claims)
                .setSubject(user.getEmail())       // subject = email
                .setIssuedAt(new Date())
                .setExpiration(new Date(System.currentTimeMillis() + expiryTime))
                .signWith(signingKey(), SignatureAlgorithm.HS256)
                .compact();
    }

    // Returns true if token signature is valid and not expired
    public boolean validateToken(String token) {
        try {
            Jwts.parserBuilder().setSigningKey(signingKey()).build().parseClaimsJws(token);
            return true;
        } catch (Exception e) {
            return false;
        }
    }

    // Reads the email from inside the JWT payload
    public String extractUsername(String token) {
        return Jwts.parserBuilder()
                .setSigningKey(signingKey()).build()
                .parseClaimsJws(token)
                .getBody().getSubject();
    }

    // Reads the role from inside the JWT payload
    public String extractRole(String token) {
        return Jwts.parserBuilder()
                .setSigningKey(signingKey()).build()
                .parseClaimsJws(token)
                .getBody().get("role", String.class);
    }
}
