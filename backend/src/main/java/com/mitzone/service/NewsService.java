package com.mitzone.service;

import com.mitzone.dto.NewsArticleDTO;
import com.mitzone.dto.NewsDetailDTO;
import com.mitzone.dto.NewsPageDTO;
import com.mitzone.entity.News;
import com.mitzone.exception.ResourceNotFoundException;
import com.mitzone.repository.NewsRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class NewsService {

    private static final Logger logger = LoggerFactory.getLogger(NewsService.class);

    @Autowired
    private NewsRepository newsRepository;

    @Transactional(readOnly = true)
    public NewsPageDTO getNewsPage(Pageable listPageable) {
        logger.debug("Building news page, list pageable={}", listPageable);

        NewsArticleDTO hero = newsRepository.findByFeaturedRank(1)
                .map(this::toDto)
                .orElse(null);

        List<NewsArticleDTO> sidebar = newsRepository.findByFeaturedRankBetweenOrderByFeaturedRankAsc(2, 3)
                .stream()
                .map(this::toDto)
                .collect(Collectors.toList());

        Page<News> listPage = newsRepository.findByFeaturedRankIsNullOrderByPublishedAtDesc(listPageable);
        List<NewsArticleDTO> list = listPage.getContent().stream()
                .map(this::toDto)
                .collect(Collectors.toList());

        return NewsPageDTO.builder()
                .hero(hero)
                .sidebar(sidebar)
                .list(list)
                .listHasNext(listPage.hasNext())
                .build();
    }

    @Transactional(readOnly = true)
    public NewsDetailDTO getNewsById(Long id) {
        News n = newsRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("News not found with ID: " + id));
        return toDetailDto(n);
    }

    private NewsArticleDTO toDto(News n) {
        return NewsArticleDTO.builder()
                .id(n.getId())
                .title(n.getTitle())
                .imageUrl(n.getImageUrl())
                .publishedAt(n.getPublishedAt())
                .externalUrl(n.getExternalUrl())
                .hasContent(StringUtils.hasText(n.getContent()))
                .build();
    }

    private NewsDetailDTO toDetailDto(News n) {
        return NewsDetailDTO.builder()
                .id(n.getId())
                .title(n.getTitle())
                .imageUrl(n.getImageUrl())
                .publishedAt(n.getPublishedAt())
                .externalUrl(n.getExternalUrl())
                .content(n.getContent())
                .build();
    }
}
