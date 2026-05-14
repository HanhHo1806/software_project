package com.mitzone.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "news")
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class News {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 512)
    private String title;

    @Column(name = "image_url", nullable = false, length = 1024)
    private String imageUrl;

    @Column(name = "published_at", nullable = false)
    private LocalDate publishedAt;

    /**
     * 1 = main hero, 2–3 = sidebar stack order. Null = standard list item (sorted by published_at).
     */
    @Column(name = "featured_rank")
    private Integer featuredRank;

    @Column(name = "external_url", length = 1024)
    private String externalUrl;

    @Column(name = "content", columnDefinition = "LONGTEXT")
    private String content;

    @Column(name = "article_key", length = 64, unique = true)
    private String articleKey;

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
    }
}
