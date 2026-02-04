package com.example.demo.entity;


import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
@Table(name="newform")
public class NewFormEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name="s_no")
    private Long sno;
    @Column(name="name")
    private String name;
    @Column(name="reg_no")
    private long regNo;
    @Column(name="dept")
    private String deptName;
    @Column(name="year")
    private String year;
    @Column(name="sem")
    private String sem;
    @Column(name="from_date")
    private String fromDate;
    @Column(name="to_date")
    private String toDate;
    @Column(name="reason")
    private String reason;

    @Column(name="advisor")
    private String advisorName;
    @Column(name="mentor")
    private String mentorName;
    @Column(name="hod")
    private String hodName;
    @Column(name="timestamp")
    public LocalDateTime value;
    @Column(name="mentor_status")
    private String mentorStatus;
    @Column(name="advisor_status")
    private String advisorStatus;
    @Column(name="hod_status")
    private String hodStatus;
    @Column(name="overall_status")
    private String overallStatus;
    @Column(name="status")// Replaces 'status' logic conceptually, but we can keep 'status' or just use this.
    private String status;

    @PrePersist
    public void prePersist() {
        // set timestamp
        value = LocalDateTime.now();

        // set default status
        if (status == null) status = "PENDING";
        if (mentorStatus == null) mentorStatus = "PENDING";
        if (advisorStatus == null) advisorStatus = "PENDING";
        if (hodStatus == null) hodStatus = "PENDING";
        if (overallStatus == null) overallStatus = "PENDING";
    }

    public NewFormEntity() {
        super();
    }

    public NewFormEntity(Long sno, String name, long regNo, String deptName,String year, String fromDate, String toDate, String reason, String advisorName, String mentorName, String hodName, LocalDateTime value,String status,String sem) {
        this.sno = sno;
        this.name = name;
        this.regNo = regNo;
        this.deptName = deptName;
        this.year=year;
        this.sem = sem;
        this.fromDate = fromDate;
        this.toDate = toDate;
        this.reason = reason;
        this.advisorName = advisorName;
        this.mentorName = mentorName;
        this.hodName = hodName;
        this.value = value;
        this.status = status;
    }

    public Long getSno() {
        return sno;
    }

    public void setSno(Long sno) {
        this.sno = sno;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public long getRegNo() {
        return regNo;
    }

    public void setRegNo(long regNo) {
        this.regNo = regNo;
    }

    public String getDeptName() {
        return deptName;
    }

    public void setDeptName(String deptName) {
        this.deptName = deptName;
    }

    public String getFromDate() {
        return fromDate;
    }

    public void setFromDate(String fromDate) {
        this.fromDate = fromDate;
    }

    public String getToDate() {
        return toDate;
    }

    public void setToDate(String toDate) {
        this.toDate = toDate;
    }

    public String getReason() {
        return reason;
    }

    public void setReason(String reason) {
        this.reason = reason;
    }

    public String getAdvisorName() {
        return advisorName;
    }

    public void setAdvisorName(String advisorName)
    {

        this.advisorName = advisorName;
    }

    public String getMentorName() {
        return mentorName;
    }

    public void setMentorName(String mentorName) {
        this.mentorName = mentorName;
    }

    public String getHodName() {
        return hodName;
    }

    public void setHodName(String hodName) {
        this.hodName = hodName;
    }

    public LocalDateTime getValue() {
        return value;
    }

    public void setValue(LocalDateTime value) {
        this.value = value;
    }

    public String getYear() {
        return year;
    }

    public void setYear(String year) {
        this.year = year;
    }

    public String getStatus() {
        return status;
    }
    public void setStatus(String status) {
        this.status = status;
    }

    public String getMentorStatus() {
        return mentorStatus;
    }

    public void setMentorStatus(String mentorStatus) {
        this.mentorStatus = mentorStatus;
    }

    public String getAdvisorStatus() {
        return advisorStatus;
    }

    public void setAdvisorStatus(String advisorStatus) {
        this.advisorStatus = advisorStatus;
    }

    public String getHodStatus() {
        return hodStatus;
    }

    public void setHodStatus(String hodStatus) {
        this.hodStatus = hodStatus;
    }

    public String getOverallStatus() {
        return overallStatus;
    }

    public void setOverallStatus(String overallStatus) {
        this.overallStatus = overallStatus;
    }

    public void setSem(String sem) {
        this.sem = sem;
    }
    public String getSem() {
        return sem;
    }
}
