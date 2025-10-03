package vn.edu.husc.researchhub.sinhvien.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import vn.edu.husc.researchhub.sinhvien.dto.AnnouncementDTO;
import vn.edu.husc.researchhub.sinhvien.service.AnnouncementService;

import java.util.List;
@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/announcements")
@RequiredArgsConstructor
public class AnnouncementController {

    private final AnnouncementService svc;

    // Lấy 5 thông báo mới nhất
    @GetMapping("/latest")
    public List<AnnouncementDTO> latest() {
        return svc.getLatest();
    }

    // Lấy tất cả thông báo
    @GetMapping
    public List<AnnouncementDTO> list() {
        return svc.getAll();
    }

    // Lấy chi tiết 1 thông báo theo id
    @GetMapping("/{id}")
    public AnnouncementDTO get(@PathVariable Long id) {
        return svc.getById(id);
    }
}
