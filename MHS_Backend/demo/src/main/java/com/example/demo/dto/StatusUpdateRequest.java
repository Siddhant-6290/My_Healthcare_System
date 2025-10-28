package com.example.demo.dto;

import lombok.Data;
import com.example.demo.model.ApprovalStatus;

@Data
public class StatusUpdateRequest {
    private ApprovalStatus status;
}