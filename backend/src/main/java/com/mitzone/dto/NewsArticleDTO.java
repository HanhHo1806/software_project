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
public class NewsArticleDTO {
    private Long id;
    private String title;
    private String imageUrl;
    private LocalDate publishedAt;
    private String externalUrl;
    /** True when a detail page can show long-form HTML */
    private boolean hasContent;
}
