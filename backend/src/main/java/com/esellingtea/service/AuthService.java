package com.esellingtea.service;

import com.esellingtea.dto.AuthRequest;
import com.esellingtea.dto.AuthResponse;
import com.esellingtea.dto.RegisterRequest;
import com.esellingtea.model.Role;
import com.esellingtea.model.User;
import com.esellingtea.repository.UserRepository;
import com.esellingtea.security.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository repository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;

    public AuthResponse register(RegisterRequest request) {
        if (repository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already taken");
        }

        var user = User.builder()
                .name(request.getName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(Role.USER) // By default user role
                .build();
        repository.save(user);

        var claims = new java.util.HashMap<String, Object>();
        claims.put("role", user.getRole().name());
        claims.put("name", user.getName());
        var jwtToken = jwtService.generateToken(
                claims,
                new org.springframework.security.core.userdetails.User(user.getEmail(), user.getPassword(), java.util.Collections.emptyList())
        );
        return AuthResponse.builder()
                .token(jwtToken)
                .email(user.getEmail())
                .name(user.getName())
                .role(user.getRole().name())
                .build();
    }

    public AuthResponse authenticate(AuthRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getEmail(),
                        request.getPassword()
                )
        );
        var user = repository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));
        var claims = new java.util.HashMap<String, Object>();
        claims.put("role", user.getRole().name());
        claims.put("name", user.getName());
        var jwtToken = jwtService.generateToken(
                 claims,
                 new org.springframework.security.core.userdetails.User(user.getEmail(), user.getPassword(), java.util.Collections.emptyList())
        );
        return AuthResponse.builder()
                .token(jwtToken)
                .email(user.getEmail())
                .name(user.getName())
                .role(user.getRole().name())
                .build();
    }
}
