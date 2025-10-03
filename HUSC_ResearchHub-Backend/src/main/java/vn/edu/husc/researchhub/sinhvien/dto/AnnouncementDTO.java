package vn.edu.husc.researchhub.sinhvien.dto;

import java.time.LocalDateTime;

public record AnnouncementDTO(
        Long id,
        String title,
        String content,
        LocalDateTime publishDatetime
) {}
