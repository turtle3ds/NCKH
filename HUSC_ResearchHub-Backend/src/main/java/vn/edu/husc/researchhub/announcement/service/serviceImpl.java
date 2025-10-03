package vn.edu.husc.researchhub.announcement.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import vn.edu.husc.researchhub.announcement.dto.res;
import vn.edu.husc.researchhub.announcement.entity.Model;
import vn.edu.husc.researchhub.announcement.repository.repo;

import java.util.List;

@Service
@RequiredArgsConstructor
public class serviceImpl implements service {

    private final repo repo;

    @Override
    public List<res> getAll() {
        return repo.findAll().stream()
                .map(m -> new res(m.getId(), m.getTitle(), m.getContent(), m.getPublishDatetime()))
                .toList();
    }

    @Override
    public List<res> getLatest() {
        return repo.findTop5ByOrderByPublishDatetimeDesc().stream()
                .map(m -> new res(m.getId(), m.getTitle(), m.getContent(), m.getPublishDatetime()))
                .toList();
    }

    @Override
    public res getById(Long id) {
        Model m = repo.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Announcement not found: " + id));
        return new res(m.getId(), m.getTitle(), m.getContent(), m.getPublishDatetime());
    }
}
