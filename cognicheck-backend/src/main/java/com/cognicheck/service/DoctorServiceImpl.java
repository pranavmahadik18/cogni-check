package com.cognicheck.service;

import com.cognicheck.dto.AuthResponse;
import com.cognicheck.dto.DoctorLoginRequest;
import com.cognicheck.dto.DoctorRegisterRequest;
import com.cognicheck.dto.DoctorResponse;
import com.cognicheck.exception.BadRequestException;
import com.cognicheck.exception.ResourceNotFoundException;
import com.cognicheck.model.Doctor;
import com.cognicheck.repository.DoctorRepository;
import com.cognicheck.security.JwtTokenProvider;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class DoctorServiceImpl implements DoctorService {

    private final DoctorRepository doctorRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider jwtTokenProvider;

    @Override
    public DoctorResponse registerDoctor(DoctorRegisterRequest request) {
        if (doctorRepository.existsByEmail(request.getEmail())) {
            throw new BadRequestException("A doctor account with email " + request.getEmail() + " already exists.");
        }

        Doctor doctor = Doctor.builder()
                .fullName(request.getFullName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .specialization(request.getSpecialization())
                .licenseNumber(request.getLicenseNumber())
                .hospitalAffiliation(request.getHospitalAffiliation())
                .experienceYears(request.getExperienceYears())
                .phone(request.getPhone())
                .consultationFee(request.getConsultationFee())
                .availableForBooking(true)
                .role("DOCTOR")
                .build();

        Doctor savedDoctor = doctorRepository.save(doctor);
        return mapToResponse(savedDoctor);
    }

    @Override
    public AuthResponse loginDoctor(DoctorLoginRequest request) {
        Doctor doctor = doctorRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new BadRequestException("Invalid doctor email or password."));

        if (!passwordEncoder.matches(request.getPassword(), doctor.getPassword())) {
            throw new BadRequestException("Invalid doctor email or password.");
        }

        String token = jwtTokenProvider.generateToken(doctor.getEmail(), doctor.getRole());

        return AuthResponse.builder()
                .token(token)
                .tokenType("Bearer")
                .user(mapToResponse(doctor))
                .build();
    }

    @Override
    public DoctorResponse getDoctorById(String id) {
        Doctor doctor = doctorRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Doctor not found with ID: " + id));
        return mapToResponse(doctor);
    }

    @Override
    public DoctorResponse updateDoctor(String id, DoctorRegisterRequest request) {
        Doctor doctor = doctorRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Doctor not found with ID: " + id));

        doctor.setFullName(request.getFullName());
        doctor.setSpecialization(request.getSpecialization());
        doctor.setLicenseNumber(request.getLicenseNumber());
        doctor.setHospitalAffiliation(request.getHospitalAffiliation());
        doctor.setExperienceYears(request.getExperienceYears());
        doctor.setPhone(request.getPhone());
        doctor.setConsultationFee(request.getConsultationFee());

        if (request.getPassword() != null && !request.getPassword().isBlank()) {
            doctor.setPassword(passwordEncoder.encode(request.getPassword()));
        }

        Doctor updated = doctorRepository.save(doctor);
        return mapToResponse(updated);
    }

    @Override
    public void deleteDoctor(String id) {
        if (!doctorRepository.existsById(id)) {
            throw new ResourceNotFoundException("Doctor not found with ID: " + id);
        }
        doctorRepository.deleteById(id);
    }

    @Override
    public List<DoctorResponse> getAllDoctors() {
        return doctorRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public List<DoctorResponse> getAvailableDoctors() {
        return doctorRepository.findByAvailableForBookingTrue()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    private DoctorResponse mapToResponse(Doctor doctor) {
        return DoctorResponse.builder()
                .id(doctor.getId())
                .fullName(doctor.getFullName())
                .email(doctor.getEmail())
                .specialization(doctor.getSpecialization())
                .licenseNumber(doctor.getLicenseNumber())
                .hospitalAffiliation(doctor.getHospitalAffiliation())
                .experienceYears(doctor.getExperienceYears())
                .phone(doctor.getPhone())
                .consultationFee(doctor.getConsultationFee())
                .availableForBooking(doctor.getAvailableForBooking())
                .role(doctor.getRole())
                .createdAt(doctor.getCreatedAt())
                .build();
    }
}
