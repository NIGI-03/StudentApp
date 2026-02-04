package com.example.demo.repository;

import com.example.demo.entity.AdminRegisterEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface AdminRegisterRepository extends JpaRepository<AdminRegisterEntity,Long> {
    AdminRegisterEntity findByEmail(String email);

}
