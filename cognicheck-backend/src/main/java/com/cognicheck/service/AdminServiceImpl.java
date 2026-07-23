package com.cognicheck.service;

import com.cognicheck.dto.AdminLoginRequest;
import com.cognicheck.dto.AdminStatsResponse;
import com.cognicheck.dto.AuthResponse;
import com.cognicheck.exception.BadRequestException;
import com.cognicheck.repository.AppointmentRepository;
import com.cognicheck.repository.DoctorRepository;
import com.cognicheck.repository.PatientRepository;
import com.cognicheck.repository.ScreeningRepository;
import com.cognicheck.security.JwtTokenProvider;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class AdminServiceImpl implements AdminService {

    private final PatientRepository patientRepository;
    private final DoctorRepository doctorRepository;
    private final AppointmentRepository appointmentRepository;
    private final ScreeningRepository screeningRepository;
    private final JwtTokenProvider tokenProvider;

    @Override
    public AuthResponse loginAdmin(AdminLoginRequest request) {
        if (!"admin@cognicheck.com".equalsIgnoreCase(request.getEmail()) || !"admin123".equals(request.getPassword())) {
            throw new BadRequestException("Invalid administrator credentials");
        }

        String token = tokenProvider.generateToken(request.getEmail(), "ADMIN");

        Map<String, Object> adminUser = new HashMap<>();
        adminUser.put("id", "admin-001");
        adminUser.put("fullName", "System Administrator");
        adminUser.put("email", request.getEmail());
        adminUser.put("role", "ADMIN");

        return AuthResponse.builder()
                .token(token)
                .tokenType("Bearer")
                .user(adminUser)
                .build();
    }

    @Override
    public AdminStatsResponse getDashboardStats() {
        long totalPatients = patientRepository.count();
        long totalDoctors = doctorRepository.count();
        long totalAppointments = appointmentRepository.count();
        long totalScreenings = screeningRepository.count();

        long highRiskCount = screeningRepository.findByRiskLevel("HIGH_RISK").size();
        long mildImpairmentCount = screeningRepository.findByRiskLevel("MILD_COGNITIVE_IMPAIRMENT").size();
        long lowRiskCount = screeningRepository.findByRiskLevel("LOW_RISK").size();

        return AdminStatsResponse.builder()
                .totalPatients(totalPatients)
                .totalDoctors(totalDoctors)
                .totalAppointments(totalAppointments)
                .totalScreenings(totalScreenings)
                .highRiskCount(highRiskCount)
                .mildImpairmentCount(mildImpairmentCount)
                .lowRiskCount(lowRiskCount)
                .build();
    }
}
