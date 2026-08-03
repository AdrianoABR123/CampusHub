package com.api.campushub.model.repository;

import com.api.campushub.model.entity.Aluno;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface AlunoRepository extends JpaRepository<Aluno, Integer>
{
    Optional<Aluno> findByLogin(String login);

    boolean existsByLogin(String login);
}
