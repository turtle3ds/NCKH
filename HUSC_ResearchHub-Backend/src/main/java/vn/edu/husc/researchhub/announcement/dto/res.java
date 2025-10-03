package vn.edu.husc.researchhub.announcement.dto;

import java.time.LocalDateTime;

public record res(
        Long id,
        String title,
        String content,
        LocalDateTime publishDatetime
) {}
