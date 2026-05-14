package com.mitzone.controller;

import com.mitzone.dto.ApiResponseDTO;
import com.mitzone.dto.NewsDetailDTO;
import com.mitzone.dto.NewsPageDTO;
import com.mitzone.service.NewsService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/news")
@Tag(name = "News", description = "News listing for storefront")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:3000"})
public class NewsController {

    @Autowired
    private NewsService newsService;

    @GetMapping
    @Operation(summary = "Get news layout", description = "Hero, sidebar, and paginated list items")
    public ResponseEntity<ApiResponseDTO<NewsPageDTO>> getNews(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "6") int size) {
        Pageable pageable = PageRequest.of(Math.max(page, 0), Math.min(Math.max(size, 1), 50));
        NewsPageDTO payload = newsService.getNewsPage(pageable);
        return ResponseEntity.ok(ApiResponseDTO.success(payload, "News retrieved successfully"));
    }

    @GetMapping("/{newsId}")
    @Operation(summary = "Get news article", description = "Single article including HTML body when available")
    public ResponseEntity<ApiResponseDTO<NewsDetailDTO>> getNewsById(@PathVariable Long newsId) {
        NewsDetailDTO article = newsService.getNewsById(newsId);
        return ResponseEntity.ok(ApiResponseDTO.success(article, "News article retrieved successfully"));
    }
}
