package vn.edu.husc.researchhub.sinhvien.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import vn.edu.husc.researchhub.sinhvien.entity.UserModel;

import java.util.Optional;

public interface UserRepo extends JpaRepository<UserModel, Long> {
    Optional<UserModel> findByIdUser(String idUser);
    boolean existsByEmailAndIdNot(String email, Long id);
}
