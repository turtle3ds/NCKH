package vn.edu.husc.researchhub.sinhvien.service;

import vn.edu.husc.researchhub.sinhvien.dto.AnnouncementDTO;
import java.util.List;

public interface AnnouncementService {
    List<AnnouncementDTO> getAll();          // lấy tất cả thông báo
    List<AnnouncementDTO> getLatest();       // lấy 5 thông báo mới nhất
    AnnouncementDTO getById(Long id);
}
