package vn.edu.husc.researchhub.sinhvien.service;

import vn.edu.husc.researchhub.sinhvien.dto.UserProfileDTO;
import vn.edu.husc.researchhub.sinhvien.dto.UserProfilePatchReq;

public interface UserService {
    UserProfileDTO getById(Long id);
    UserProfileDTO getByIdUser(String idUser);
    UserProfileDTO patchById(Long id, UserProfilePatchReq req);
    UserProfileDTO patchByIdUser(String idUser, UserProfilePatchReq req);
}
