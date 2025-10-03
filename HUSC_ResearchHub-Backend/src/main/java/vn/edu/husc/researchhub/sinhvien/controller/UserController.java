package vn.edu.husc.researchhub.sinhvien.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import vn.edu.husc.researchhub.sinhvien.dto.UserProfileDTO;
import vn.edu.husc.researchhub.sinhvien.dto.UserProfilePatchReq;
import vn.edu.husc.researchhub.sinhvien.service.UserService;

@RestController
@RequestMapping("/api/profile")
@RequiredArgsConstructor
public class UserController {

    private final UserService service;

    // GET /api/profile/1
    @GetMapping("/{id}")
    public ResponseEntity<UserProfileDTO> getById(@PathVariable Long id) {
        return ResponseEntity.ok(service.getById(id));
    }

    // GET /api/profile/by-id-user/SV00123
    @GetMapping("/by-id-user/{idUser}")
    public ResponseEntity<UserProfileDTO> getByIdUser(@PathVariable String idUser) {
        return ResponseEntity.ok(service.getByIdUser(idUser));
    }

    // PATCH /api/profile/1
    @PatchMapping("/{id}")
    public ResponseEntity<UserProfileDTO> patchById(
            @PathVariable Long id, @RequestBody UserProfilePatchReq req) {
        return ResponseEntity.ok(service.patchById(id, req));
    }

    // PATCH /api/profile/by-id-user/SV00123
    @PatchMapping("/by-id-user/{idUser}")
    public ResponseEntity<UserProfileDTO> patchByIdUser(
            @PathVariable String idUser, @RequestBody UserProfilePatchReq req) {
        return ResponseEntity.ok(service.patchByIdUser(idUser, req));
    }
}
