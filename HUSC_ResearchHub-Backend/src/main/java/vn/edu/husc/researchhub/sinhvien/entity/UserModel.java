package vn.edu.husc.researchhub.sinhvien.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
@Entity
@Table(name = "`user`")
public class UserModel {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "id_user", length = 25, nullable = false, unique = true)
    private String idUser;

    @Column(name = "date_born")
    private LocalDate dateBorn;

    @Column(name = "place_of_birth", length = 255)
    private String placeOfBirth;

    // enum('Nữ','Nam') -> map String
    @Column(columnDefinition = "enum('Nữ','Nam')")
    private String sex;

    @Column(length = 255)
    private String email;

    @Column(name = "phone_number", length = 25)
    private String phoneNumber;

    @Column(name = "full_name", length = 255)
    private String fullName;

    @Column(length = 255)
    private String password;

    @Column(length = 25)
    private String faculty;

    @Column(length = 45)
    private String major;

    @Column(length = 45)
    private String role;

    @Column(name = "class", length = 25)
    private String clazz;

    @Column(length = 25)
    private String course;

    @Column(length = 100)
    private String nationality;

    @Column(length = 100)
    private String ethnicity;
}
