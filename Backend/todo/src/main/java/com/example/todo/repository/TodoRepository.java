package com.example.todo.repository;

import com.example.todo.entity.Todo;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.*;

@Repository
public interface TodoRepository extends JpaRepository<Todo, Long> {
    boolean existsByTitle(String title);
    /*List<Todo> findByCompleted(boolean completed);

    // Find todos containing title keyword
    List<Todo> findByTitleContaining(String keyword);*/
}

