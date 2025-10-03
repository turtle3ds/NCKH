package vn.edu.husc.researchhub.sinhvien.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import vn.edu.husc.researchhub.sinhvien.entity.AnnouncementModel;
import java.util.List;

public interface AnnouncementRepo extends JpaRepository<AnnouncementModel, Long> {
    List<AnnouncementModel> findTop5ByOrderByPublishDatetimeDesc();
}
