package com.example.demo.repository;

import com.example.demo.entity.NewFormEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface NewFormRepository extends JpaRepository<NewFormEntity,Long> {
    List<NewFormEntity> findByAdvisorNameAndAdvisorStatus(String advisorName, String advisorStatus);
    List<NewFormEntity> findByMentorNameAndMentorStatus(String mentorName, String mentorStatus);
    List<NewFormEntity> findByHodNameAndHodStatus(String hodName, String hodStatus);

    long countByAdvisorNameAndAdvisorStatus(String advisorName, String advisorStatus);
    long countByMentorNameAndMentorStatus(String mentorName, String mentorStatus);
    long countByHodNameAndHodStatus(String hodName, String hodStatus);

    List<NewFormEntity> findByRegNo(long regNo);
    long countByAdvisorNameAndStatus(String advisorName, String status);
    long countByMentorNameAndStatus(String mentorName, String status);
    long countByHodNameAndStatus(String hodName, String status);

    List<NewFormEntity> findByAdvisorNameAndStatus(String advisorName, String status);
    List<NewFormEntity> findByMentorNameAndStatus(String mentorName, String status);
    List<NewFormEntity> findByHodNameAndStatus(String hodName, String status);

    List<NewFormEntity> findByAdvisorName(String advisorName);
    List<NewFormEntity> findByMentorName(String mentorName);
    List<NewFormEntity> findByHodName(String hodName);
}
