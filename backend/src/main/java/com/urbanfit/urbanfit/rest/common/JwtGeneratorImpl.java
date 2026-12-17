package com.urbanfit.urbanfit.rest.common;

import java.nio.charset.StandardCharsets;
import java.security.Key;
import java.util.Date;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;

/**
 * Genera y valida los tokens JWT de la aplicación.
 *
 * <p>La clave de firma se lee de la propiedad {@code project.jwt.signKey}, que a su vez
 * se toma de la variable de entorno {@code JWT_SECRET}. HS512 exige una clave de al menos
 * 64 bytes.</p>
 */
@Component
public class JwtGeneratorImpl implements JwtGenerator {

    private static final int MIN_KEY_BYTES = 64;

    private final Key signKey;

    private final long expirationMillis;

    public JwtGeneratorImpl(@Value("${project.jwt.signKey}") String signKey,
            @Value("${project.jwt.expirationMinutes}") long expirationMinutes) {

        byte[] keyBytes = signKey.getBytes(StandardCharsets.UTF_8);

        if (keyBytes.length < MIN_KEY_BYTES) {
            throw new IllegalStateException(
                "La clave JWT (JWT_SECRET) debe tener al menos " + MIN_KEY_BYTES + " bytes");
        }

        this.signKey = Keys.hmacShaKeyFor(keyBytes);
        this.expirationMillis = expirationMinutes * 60 * 1000;

    }

    @Override
    public String generate(JwtInfo info) {

        Claims claims = Jwts.claims();

        claims.setSubject(info.getUserName())
                .setExpiration(new Date(System.currentTimeMillis() + expirationMillis));
        claims.put("userId", info.getUserId());
        claims.put("role", info.getRole());

        return Jwts.builder().setClaims(claims).signWith(signKey, SignatureAlgorithm.HS512).compact();

    }

    @Override
    public JwtInfo getInfo(String token) {

        Claims claims = Jwts.parserBuilder().setSigningKey(signKey).build().parseClaimsJws(token).getBody();

        return new JwtInfo(((Number) claims.get("userId")).longValue(), claims.getSubject(),
                (String) claims.get("role"));

    }

}
