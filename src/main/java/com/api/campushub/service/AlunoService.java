package com.api.campushub.service;

import com.api.campushub.config.security.JwtUtils;
import com.api.campushub.controller.dtos.AlunoDTO;
import com.api.campushub.controller.dtos.LoginDTO;
import com.api.campushub.model.entity.Aluno;
import com.api.campushub.model.repository.AlunoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class AlunoService
{
    @Autowired
    private AlunoRepository alunoRepository;

    @Autowired
    private PasswordEncoder encoder;

    public boolean createAluno(AlunoDTO dto)
    {

        if(this.alunoRepository.existsByLogin(dto.login())){
            return false;
        }

        Aluno alunoNovo = new Aluno();

        alunoNovo.setLogin(dto.login());
        alunoNovo.setPrimeiroNome(dto.primeiroNome());
        alunoNovo.setSobrenome(dto.sobrenome());
        alunoNovo.setSenha(encoder.encode(dto.senha()));

        this.alunoRepository.save(alunoNovo);

        return true;
    }

    public AlunoDTO readAluno(String login)
    {

        Optional<Aluno> optionalAluno = this.alunoRepository.findByLogin(login);

        if(optionalAluno.isPresent())
        {
            Aluno aluno = optionalAluno.get();

            return new AlunoDTO(
                    aluno.getPrimeiroNome(),
                    aluno.getSobrenome(),
                    aluno.getLogin(),
                    null
            );
        }

        return null;
    }

    public String loginAluno(LoginDTO login){

        Optional<Aluno> optionalAluno = this.alunoRepository.findByLogin(login.login());

        if(optionalAluno.isPresent())
        {
            Aluno aluno = optionalAluno.get();

            if(this.encoder.matches(login.password(), aluno.getSenha()))
            {
                return JwtUtils.generateToken(aluno.getLogin());
            }
        }

        return null;
    }
}
