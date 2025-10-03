package vn.edu.husc.researchhub.announcement.service;

import vn.edu.husc.researchhub.announcement.dto.res;
import java.util.List;

public interface service {
    List<res> getAll();          // lấy tất cả thông báo
    List<res> getLatest();       // lấy 5 thông báo mới nhất
    res getById(Long id);
}
