package com.api.campushub.config.security;


import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import org.springframework.security.core.context.SecurityContextHolder;

import javax.crypto.SecretKey;
import java.util.Date;
import java.util.Objects;

public class JwtUtils
{

    private static  final SecretKey KEY = Jwts.SIG.HS256.key().build();

    public static String generateToken(String login)
    {
        return Jwts.builder()
                .subject(login)
                .issuedAt(new Date())
                .expiration(new Date(System.currentTimeMillis()+ 18000000))
                .signWith(KEY)
                .compact();
    }

    public static Claims extractClaims(String token)
    {
        return Jwts.parser()
                .verifyWith(KEY)
                .build()
                .parseSignedClaims(token)
                .getPayload();
    }

    public static String getAuthorizedId() throws NullPointerException
    {
        return Objects.requireNonNull(SecurityContextHolder
                        .getContext()
                        .getAuthentication())
                .getName();
    }
}
