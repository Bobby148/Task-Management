package com.task.repository;


import java.time.LocalDate;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.task.entity.Task;

public interface TaskRepository extends JpaRepository<Task, Integer> {

    List<Task> findByUserId(Integer userId);

    List<Task> findByAssignedDate(LocalDate assignedDate);

    List<Task> findByUserIdAndAssignedDate(Integer userId, LocalDate assignedDate);

    List<Task> findByUserIdOrderByAssignedDateDesc(Integer userId);

    List<Task> findByStatus(String status);

    List<Task> findByPriority(String priority);
    




}
