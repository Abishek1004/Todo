package com.example.todo.service;

import com.example.todo.entity.Todo;
import com.example.todo.repository.TodoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TodoServiceImpl implements TodoService {

    @Autowired
    private TodoRepository todoRepository;

    // ✅ Create
    @Override
    public Todo createTodo(Todo todo) {
        if(todoRepository.existsByTitle(todo.getTitle())){
            throw new RuntimeException("Todo already exists!");
        }
        return todoRepository.save(todo);
    }

    // ✅ Read All
    @Override
    public List<Todo> getAllTodos() {
        return todoRepository.findAll();
    }

    // ✅ Read One
    @Override
    public Todo getTodoById(Long id) {
        return todoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Todo not found"));
    }

    // ✅ Update
    @Override
    public Todo updateTodo(Long id, Todo todo) {

        Todo existingTodo = todoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Todo not found"));

        existingTodo.setTitle(todo.getTitle());
        existingTodo.setDescription(todo.getDescription());
        existingTodo.setStatus(todo.isStatus());

        return todoRepository.save(existingTodo);
    }

    // ✅ Delete
    @Override
    public void deleteTodo(Long id) {

        Todo existingTodo = todoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Todo not found"));

        todoRepository.delete(existingTodo);
    }
}
