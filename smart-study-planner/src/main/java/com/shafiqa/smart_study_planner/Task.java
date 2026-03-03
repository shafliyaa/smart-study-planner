package com.shafiqa.smart_study_planner;

public class Task {
    private Integer id;
    private String task;
    private boolean completed;

    public Task() {}

    // Constructor
    public Task(Integer id, String task, boolean completed) {
        this.id = id;
        this.task = task;
        this.completed = completed;
    }

    // Getters (Required for the JSON to show up in the browser)
    public int getId(){ return id; }
    public void setId(Integer id){ this.id = id; } 

    public String getTask() { return task; }
    public void setTask(String task) { this.task = task; }

    public boolean isCompleted() { return completed; }
    public void setCompleted(boolean completed) { this.completed = completed; }
}