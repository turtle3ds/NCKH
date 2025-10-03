package vn.edu.husc.researchhub.announcement.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import vn.edu.husc.researchhub.announcement.dto.res;
import vn.edu.husc.researchhub.announcement.service.service;

import java.util.List;
@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/announcements")
@RequiredArgsConstructor
public class controller {

    private final service svc;

    // Lấy 5 thông báo mới nhất
    @GetMapping("/latest")
    public List<res> latest() {
        return svc.getLatest();
    }

    // Lấy tất cả thông báo
    @GetMapping
    public List<res> list() {
        return svc.getAll();
    }

    // Lấy chi tiết 1 thông báo theo id
    @GetMapping("/{id}")
    public res get(@PathVariable Long id) {
        return svc.getById(id);
    }
}
