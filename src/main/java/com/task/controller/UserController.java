package com.task.controller;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;
import java.nio.file.Path;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.task.entity.Task;
import com.task.entity.User;
import com.task.repository.TaskRepository;
import com.task.service.TaskService;

import jakarta.servlet.http.HttpSession;

@RestController
@RequestMapping("/user")
@CrossOrigin(origins = "*")
public class UserController {

    @Autowired
    private TaskService taskService;

    @Autowired
    private TaskRepository taskRepository;


    @GetMapping("/dashboard")
    public String dashboard(HttpSession session) {

        User user = (User) session.getAttribute("user");

        if (user == null) {
            return "Please Login";
        }

        return "Welcome " + user.getName();
    }

    @GetMapping("/todayTask")
    public List<Task> todayTask(HttpSession session) {

        User user = (User) session.getAttribute("user");

        return taskService.getTodayTasks(user.getId());
    }

    @GetMapping("/history")
    public List<Task> history(HttpSession session) {

        User user = (User) session.getAttribute("user");

        return taskService.getTaskHistory(user.getId());
    }

    @PostMapping(value="/submitTask/{taskId}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public String submitTask(@PathVariable Integer taskId,
                             @RequestParam("file") MultipartFile file) throws IOException {

        Task task = taskRepository.findById(taskId).orElse(null);

        if(task == null){
            return "Task Not Found";
        }

        String uploadDir = System.getProperty("user.dir") + File.separator + "uploads";

        File directory = new File(uploadDir);

        if(!directory.exists()){
            directory.mkdirs();
        }

        String fileName = UUID.randomUUID() + "_" + file.getOriginalFilename();

        Path path = Paths.get(uploadDir, fileName);

        Files.copy(
                file.getInputStream(),
                path,
                StandardCopyOption.REPLACE_EXISTING
        );

        task.setPdfFile(fileName);
        task.setSubmittedDate(LocalDate.now());
        task.setStatus("SUBMITTED");

        taskRepository.save(task);

        return "Task Submitted Successfully";
    }

}