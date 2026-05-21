package com.mitzone.dto;

import lombok.*;

import java.time.LocalDate;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class AdminNewsRequest {
    private String title;
    private String imageUrl;
    private LocalDate publishedAt;
    private Integer featuredRank;
    private String externalUrl;
    private String content;
    private String articleKey;
}
