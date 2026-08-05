package com.api.campushub.config.websocket;

import com.api.campushub.config.security.JwtUtils;
import io.jsonwebtoken.Claims;
import org.springframework.messaging.Message;
import org.springframework.messaging.MessageChannel;
import org.springframework.messaging.simp.stomp.StompCommand;
import org.springframework.messaging.simp.stomp.StompHeaderAccessor;
import org.springframework.messaging.support.ChannelInterceptor;
import org.springframework.messaging.support.MessageHeaderAccessor;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.stereotype.Component;

import java.util.Collections;

@Component
public class JwtChannelInterceptor implements ChannelInterceptor {

    @Override
    public Message<?> preSend(Message<?> message, MessageChannel channel) {
        StompHeaderAccessor accessor = MessageHeaderAccessor.getAccessor(message, StompHeaderAccessor.class);

        if (accessor != null && accessor.getCommand() != null) {
            StompCommand command = accessor.getCommand();

            if (StompCommand.CONNECT.equals(command) || StompCommand.SUBSCRIBE.equals(command)) {
                String authHeader = accessor.getFirstNativeHeader("Authorization");
                if (authHeader == null) {
                    authHeader = accessor.getFirstNativeHeader("token");
                }

                String jwt = null;
                if (authHeader != null) {
                    if (authHeader.startsWith("Bearer ")) {
                        jwt = authHeader.substring(7);
                    } else {
                        jwt = authHeader;
                    }
                }

                if (jwt != null) {
                    try {
                        Claims claims = JwtUtils.extractClaims(jwt);
                        String login = claims.getSubject();
                        if (login != null) {
                            UsernamePasswordAuthenticationToken auth =
                                    new UsernamePasswordAuthenticationToken(login, null, Collections.emptyList());
                            accessor.setUser(auth);
                        }
                    } catch (Exception e) {
                        throw new AccessDeniedException("Token JWT inválido ou expirado.");
                    }
                } else if (accessor.getUser() == null) {
                    throw new AccessDeniedException("Autenticação JWT necessária para conectar ou assinar tópicos.");
                }
            }
        }

        return message;
    }
}
