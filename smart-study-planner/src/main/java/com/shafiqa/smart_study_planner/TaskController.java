package com.shafiqa.smart_study_planner;

import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/tasks")
public class TaskController {

    private List<Task> tasks = new ArrayList<>();
    private int counter = 1;

    public TaskController() {
        tasks.add(new Task(counter++, "Study Java OOP", false));
        tasks.add(new Task(counter++, "Finish CSS UI", true));
    }

    @GetMapping
    public List<Task> getTasks() {
        return tasks;
    }

    @PostMapping
    public Task addTask(@RequestBody Task task) {
        task.setId(counter++);
        tasks.add(task);
        return task;
    }

    @PutMapping("/{id}")
    public Task toggleTask(@PathVariable int id) {
        for (Task task : tasks) {
            if (task.getId() == id) {
                task.setCompleted(!task.isCompleted());
                return task;
            }
        }
        return null;
    }

    @DeleteMapping("/{id}")
    public void deleteTask(@PathVariable int id) {
        tasks.removeIf(task -> task.getId() == id);
    }
}

//http://localhost:8080/tasks
