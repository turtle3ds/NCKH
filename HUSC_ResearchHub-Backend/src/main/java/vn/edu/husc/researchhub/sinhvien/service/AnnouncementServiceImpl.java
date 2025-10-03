package vn.edu.husc.researchhub.sinhvien.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import vn.edu.husc.researchhub.sinhvien.dto.AnnouncementDTO;
import vn.edu.husc.researchhub.sinhvien.entity.AnnouncementModel;
import vn.edu.husc.researchhub.sinhvien.repository.AnnouncementRepo;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AnnouncementServiceImpl implements AnnouncementService {

    private final AnnouncementRepo repo;

    @Override
    public List<AnnouncementDTO> getAll() {
        return repo.findAll().stream()
                .map(m -> new AnnouncementDTO(m.getId(), m.getTitle(), m.getContent(), m.getPublishDatetime()))
                .toList();
    }

    @Override
    public List<AnnouncementDTO> getLatest() {
        return repo.findTop5ByOrderByPublishDatetimeDesc().stream()
                .map(m -> new AnnouncementDTO(m.getId(), m.getTitle(), m.getContent(), m.getPublishDatetime()))
                .toList();
    }

    @Override
    public AnnouncementDTO getById(Long id) {
        AnnouncementModel m = repo.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Announcement not found: " + id));
        return new AnnouncementDTO(m.getId(), m.getTitle(), m.getContent(), m.getPublishDatetime());
    }
}
