package com.task.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.task.entity.Task;
import com.task.entity.User;
import com.task.repository.TaskRepository;
import com.task.service.TaskService;
import com.task.service.UserService;

@RestController
@RequestMapping("/admin")
@CrossOrigin(origins="*")
public class AdminController {

    @Autowired
    UserService userService;

    @Autowired
    TaskService taskService;

    @Autowired
    TaskRepository taskRepository;

    @GetMapping("/users")
    public List<User> users(){

        return userService.getUsers();

    }

    @GetMapping("/tasks")
    public List<Task> tasks(){

        return taskService.getAllTasks();

    }

    @PostMapping("/assignTask/{userId}")
    public String assignTask(@RequestBody Task task,
                             @PathVariable Integer userId) {

        if(userId == 0){

            List<User> users = userService.getUsers();

            for(User user : users){

                if(user.getRole().equalsIgnoreCase("USER")){

                    Task newTask = new Task();

                    newTask.setTitle(task.getTitle());
                    newTask.setDescription(task.getDescription());
                    newTask.setPriority(task.getPriority());
                    newTask.setAssignedDate(task.getAssignedDate());
                    newTask.setDueDate(task.getDueDate());
                    newTask.setStatus("PENDING");
                    newTask.setUser(user);

                    taskService.saveTask(newTask);

                }

            }

            return "Task Assigned To All Users";

        }

        taskService.assignTask(task, userId);

        return "Task Assigned Successfully";
    }

    @DeleteMapping("/deleteTask/{id}")
    public String deleteTask(@PathVariable Integer id){

        taskService.deleteTask(id);

        return "Deleted";

    }

    @PutMapping("/approve/{taskId}")
    public String approve(@PathVariable Integer taskId){

        Task task=taskRepository.findById(taskId).orElse(null);

        if(task==null){

            return "Task Not Found";

        }

        task.setStatus("APPROVED");

        taskRepository.save(task);

        return "Task Approved";

    }

    @PutMapping("/reject/{taskId}")
    public String reject(@PathVariable Integer taskId){

        Task task=taskRepository.findById(taskId).orElse(null);

        if(task==null){

            return "Task Not Found";

        }

        task.setStatus("REJECTED");

        taskRepository.save(task);

        return "Task Rejected";

    }

}