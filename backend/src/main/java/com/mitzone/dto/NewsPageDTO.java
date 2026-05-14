package com.mitzone.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class NewsPageDTO {
    private NewsArticleDTO hero;
    private List<NewsArticleDTO> sidebar;
    private List<NewsArticleDTO> list;
    private boolean listHasNext;
}
