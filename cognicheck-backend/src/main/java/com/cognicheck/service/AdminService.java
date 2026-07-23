package com.cognicheck.service;

import com.cognicheck.dto.AdminLoginRequest;
import com.cognicheck.dto.AdminStatsResponse;
import com.cognicheck.dto.AuthResponse;

public interface AdminService {

    AuthResponse loginAdmin(AdminLoginRequest request);

    AdminStatsResponse getDashboardStats();
}
