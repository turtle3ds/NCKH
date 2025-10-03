package vn.edu.husc.researchhub.sinhvien.dto;

import lombok.*;
import java.time.LocalDate;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class UserProfileDTO {
    private Long id;
    private String idUser;
    private String fullName;
    private LocalDate dateBorn;
    private String placeOfBirth;
    private String sex;
    private String email;
    private String phoneNumber;
    private String faculty;
    private String major;
    private String role;
    private String clazz;
    private String course;
    private String nationality;
    private String ethnicity;
}
