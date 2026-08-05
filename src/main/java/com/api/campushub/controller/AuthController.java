package com.api.campushub.controller;


import com.api.campushub.controller.dtos.AlunoDTO;
import com.api.campushub.controller.dtos.LoginDTO;
import com.api.campushub.service.AlunoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/auth")
public class AuthController
{

    @Autowired
    private AlunoService service;

    @PostMapping("/save")
    public ResponseEntity<?> save(@RequestBody AlunoDTO dto)
    {
        Map<String,Object> json = new HashMap<>();
        if(this.service.createAluno(dto))
        {
            json.put("status", "sucesso");
            return ResponseEntity.ok(json);
        }

        json.put("status", "falha");

        return ResponseEntity.status(HttpStatus.UNPROCESSABLE_CONTENT).body(json);
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginDTO dto)
    {
        String token = this.service.loginAluno(dto);
        Map<String, Object> json = new HashMap<>();

        if(token != null){

            json.put("status", "sucesso");
            json.put("token", token);

            return ResponseEntity.ok(json);
        }

        json.put("status", "falha");

        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(json);
    }

    @GetMapping("/me")
    public ResponseEntity<?> me()
    {
        try {
            String login = com.api.campushub.config.security.JwtUtils.getAuthorizedId();
            AlunoDTO aluno = this.service.readAluno(login);
            if (aluno != null) {
                return ResponseEntity.ok(aluno);
            }
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }
        return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
    }
}
