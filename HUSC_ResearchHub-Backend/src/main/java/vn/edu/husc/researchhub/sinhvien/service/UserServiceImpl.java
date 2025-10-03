package vn.edu.husc.researchhub.sinhvien.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import vn.edu.husc.researchhub.sinhvien.dto.UserProfileDTO;
import vn.edu.husc.researchhub.sinhvien.dto.UserProfilePatchReq;
import vn.edu.husc.researchhub.sinhvien.entity.UserModel;
import vn.edu.husc.researchhub.sinhvien.repository.UserRepo;

import java.util.NoSuchElementException;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

    private final UserRepo repo;

    private UserProfileDTO toDTO(UserModel u) {
        return UserProfileDTO.builder()
                .id(u.getId())
                .idUser(u.getIdUser())
                .fullName(u.getFullName())
                .dateBorn(u.getDateBorn())
                .placeOfBirth(u.getPlaceOfBirth())
                .sex(u.getSex())
                .email(u.getEmail())
                .phoneNumber(u.getPhoneNumber())
                .faculty(u.getFaculty())
                .major(u.getMajor())
                .role(u.getRole())
                .clazz(u.getClazz())
                .course(u.getCourse())
                .nationality(u.getNationality())
                .ethnicity(u.getEthnicity())
                .build();
    }

    private UserModel getEntityById(Long id) {
        return repo.findById(id).orElseThrow(
                () -> new NoSuchElementException("User not found with id=" + id));
    }

    private UserModel getEntityByIdUser(String idUser) {
        return repo.findByIdUser(idUser).orElseThrow(
                () -> new NoSuchElementException("User not found with id_user=" + idUser));
    }

    @Override
    public UserProfileDTO getById(Long id) {
        return toDTO(getEntityById(id));
    }

    @Override
    public UserProfileDTO getByIdUser(String idUser) {
        return toDTO(getEntityByIdUser(idUser));
    }

    @Override @Transactional
    public UserProfileDTO patchById(Long id, UserProfilePatchReq req) {
        UserModel u = getEntityById(id);
        applyPatch(u, req);
        if (req.getEmail() != null && repo.existsByEmailAndIdNot(req.getEmail(), id)) {
            throw new IllegalArgumentException("Email already used by another user");
        }
        return toDTO(repo.save(u));
    }

    @Override @Transactional
    public UserProfileDTO patchByIdUser(String idUser, UserProfilePatchReq req) {
        UserModel u = getEntityByIdUser(idUser);
        applyPatch(u, req);
        if (req.getEmail() != null && repo.existsByEmailAndIdNot(req.getEmail(), u.getId())) {
            throw new IllegalArgumentException("Email already used by another user");
        }
        return toDTO(repo.save(u));
    }

    private void applyPatch(UserModel u, UserProfilePatchReq r) {
        if (r.getFullName()    != null) u.setFullName(r.getFullName());
        if (r.getEmail()       != null) u.setEmail(r.getEmail());
        if (r.getPhoneNumber() != null) u.setPhoneNumber(r.getPhoneNumber());
        if (r.getSex()         != null) u.setSex(r.getSex());
        if (r.getPlaceOfBirth()!= null) u.setPlaceOfBirth(r.getPlaceOfBirth());
        if (r.getDateBorn()    != null) u.setDateBorn(r.getDateBorn());
        if (r.getFaculty()     != null) u.setFaculty(r.getFaculty());
        if (r.getMajor()       != null) u.setMajor(r.getMajor());
        if (r.getRole()        != null) u.setRole(r.getRole());
        if (r.getClazz()       != null) u.setClazz(r.getClazz());
        if (r.getCourse()      != null) u.setCourse(r.getCourse());
        if (r.getNationality() != null) u.setNationality(r.getNationality());
        if (r.getEthnicity()   != null) u.setEthnicity(r.getEthnicity());
    }
}
