package com.mitzone.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class NewsDetailDTO {
    private Long id;
    private String title;
    private String imageUrl;
    private LocalDate publishedAt;
    private String externalUrl;
    /** Sanitized HTML from trusted CMS / seed; empty means no long-form body yet */
    private String content;
}
