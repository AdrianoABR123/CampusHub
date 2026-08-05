package com.api.campushub.controller;

import com.api.campushub.controller.dtos.MensagemDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.handler.annotation.DestinationVariable;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;

@Controller
public class ChatWebSocketController {

    @Autowired
    private SimpMessagingTemplate messagingTemplate;

    // Tópico 1: primeiro periodo
    @MessageMapping("/topico1")
    @SendTo("/topic/topico1")
    public MensagemDTO enviarTopico1(@Payload MensagemDTO mensagem) {
        return mensagem;
    }

    // Tópico 2: Segundo periodo
    @MessageMapping("/topico2")
    @SendTo("/topic/topico2")
    public MensagemDTO enviarTopico2(@Payload MensagemDTO mensagem) {
        return mensagem;
    }

    // Tópico 3: Terceiro periodo
    @MessageMapping("/topico3")
    @SendTo("/topic/topico3")
    public MensagemDTO enviarTopico3(@Payload MensagemDTO mensagem) {
        return mensagem;
    }

    // Tópico 4: Quarto periodo
    @MessageMapping("/topico4")
    @SendTo("/topic/topico4")
    public MensagemDTO enviarTopico4(@Payload MensagemDTO mensagem) {
        return mensagem;
    }

    // Tópico 5: Quinto periodo
    @MessageMapping("/topico5")
    @SendTo("/topic/topico5")
    public MensagemDTO enviarTopico5(@Payload MensagemDTO mensagem) {
        return mensagem;
    }

    // Tópico 6: Sexto periodo
    @MessageMapping("/topico6")
    @SendTo("/topic/topico6")
    public MensagemDTO enviarTopico6(@Payload MensagemDTO mensagem) {
        return mensagem;
    }

}
