package vn.edu.husc.researchhub.sinhvien.dto;

import lombok.*;
import java.time.LocalDate;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class UserProfilePatchReq {
    private String fullName;
    private String email;
    private String phoneNumber;
    private String sex;              // "Nữ" | "Nam"
    private String placeOfBirth;
    private LocalDate dateBorn;
    private String faculty;
    private String major;
    private String role;
    private String clazz;            // map cột `class`
    private String course;
    private String nationality;
    private String ethnicity;
}
