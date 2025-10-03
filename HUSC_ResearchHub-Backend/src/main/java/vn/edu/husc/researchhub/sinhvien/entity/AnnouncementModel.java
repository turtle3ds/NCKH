package vn.edu.husc.researchhub.sinhvien.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "announcement")
public class AnnouncementModel {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;

    @Lob
    private String content;

    @Column(name = "id_creator")
    private Long idCreator;

    @Column(name = "publish_datetime")
    private LocalDateTime publishDatetime;

    // Getter & Setter
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }

    public Long getIdCreator() { return idCreator; }
    public void setIdCreator(Long idCreator) { this.idCreator = idCreator; }

    public LocalDateTime getPublishDatetime() { return publishDatetime; }
    public void setPublishDatetime(LocalDateTime publishDatetime) { this.publishDatetime = publishDatetime; }
}
