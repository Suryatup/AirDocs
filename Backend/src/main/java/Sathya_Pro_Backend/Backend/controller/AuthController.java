package Sathya_Pro_Backend.Backend.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import Sathya_Pro_Backend.Backend.service.AuthService;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private AuthService authService;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestParam String username, @RequestParam String password) {
        String result = authService.login(username, password);

        if (result.startsWith("Login success")) {
            return ResponseEntity.ok(result); // 200 OK
        } else if (result.startsWith("Wrong password")) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(result); // 401 Unauthorized
        } else if (result.startsWith("New user created")) {
            return ResponseEntity.status(HttpStatus.CREATED).body(result); // 201 Created
        } else {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Unexpected response"); // 400 Bad Request
        }
    }
}
