package com.api.campushub.controller.dtos;

import com.fasterxml.jackson.annotation.JsonProperty;

public record MensagemDTO(
        @JsonProperty("primeiro_nome") String primeiroNome,
        @JsonProperty("segundo_nome") String segundoNome,
        @JsonProperty("data_envio") String dataEnvio,
        @JsonProperty("mensagem") String mensagem
) {
}
