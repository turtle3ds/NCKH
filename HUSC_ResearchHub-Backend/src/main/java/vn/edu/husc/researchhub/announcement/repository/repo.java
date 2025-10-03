package vn.edu.husc.researchhub.announcement.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import vn.edu.husc.researchhub.announcement.entity.Model;
import java.util.List;

public interface repo extends JpaRepository<Model, Long> {
    List<Model> findTop5ByOrderByPublishDatetimeDesc();
}
