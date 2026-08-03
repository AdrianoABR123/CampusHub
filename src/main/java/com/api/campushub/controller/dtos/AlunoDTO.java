package com.api.campushub.controller.dtos;

public record AlunoDTO(
        String primeiroNome,
        String sobrenome,
        String login,
        String senha
) {
}
