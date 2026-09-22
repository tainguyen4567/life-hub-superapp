package com.lifehub.financial_service.repository;

import com.lifehub.financial_service.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<User, Long>{
} 
