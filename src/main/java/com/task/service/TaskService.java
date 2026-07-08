package com.task.service;

import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.task.entity.Task;
import com.task.entity.User;
import com.task.repository.TaskRepository;
import com.task.repository.UserRepository;

@Service
public class TaskService {

	@Autowired
	private TaskRepository taskRepository;

	@Autowired
	private UserRepository userRepository;

	// Assign Task to User
	public Task assignTask(Task task, Integer userId) {

		User user = userRepository.findById(userId).orElse(null);

		if (user != null) {
			task.setUser(user);
			return taskRepository.save(task);
		}

		return null;
	}

	public List<Task> getAllTasks() {
		return taskRepository.findAll();
	}

	public Task getTaskById(Integer id) {
		return taskRepository.findById(id).orElse(null);
	}

	public void deleteTask(Integer id) {
		taskRepository.deleteById(id);
	}

	public Task updateTask(Task task) {
		return taskRepository.save(task);
	}

	public List<Task> getTodayTasks(Integer userId) {

		LocalDate today = LocalDate.now();

		return taskRepository.findByUserIdAndAssignedDate(userId, today);
	}

	public List<Task> getTaskHistory(Integer userId) {

		return taskRepository.findByUserIdOrderByAssignedDateDesc(userId);
	}

	public List<Task> getPendingTasks() {

		return taskRepository.findByStatus("PENDING");
	}

	public List<Task> getCompletedTasks() {

		return taskRepository.findByStatus("COMPLETED");
	}

	public List<Task> getHighPriorityTasks() {

        return taskRepository.findByPriority("HIGH");
    }
	
	public Task saveTask(Task task){

	    return taskRepository.save(task);

	}
}
