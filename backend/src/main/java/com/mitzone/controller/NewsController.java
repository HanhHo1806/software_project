package com.mitzone.controller;

import com.mitzone.dto.AdminNewsRequest;
import com.mitzone.dto.ApiResponseDTO;
import com.mitzone.dto.NewsDetailDTO;
import com.mitzone.dto.NewsPageDTO;
import com.mitzone.entity.News;
import com.mitzone.service.NewsService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/news")
@Tag(name = "News", description = "News listing for storefront")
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

    @GetMapping("/admin/all")
    @PreAuthorize("hasRole('ADMIN')")
    @SecurityRequirement(name = "bearer")
    @Operation(summary = "Get all news (admin)", description = "Retrieve all news articles with pagination")
    public ResponseEntity<ApiResponseDTO<Page<News>>> getAllNewsAdmin(Pageable pageable) {
        return ResponseEntity.ok(ApiResponseDTO.success(
                newsService.getAllNewsAdmin(pageable), "News retrieved successfully"));
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    @SecurityRequirement(name = "bearer")
    @Operation(summary = "Create news article (admin)")
    public ResponseEntity<ApiResponseDTO<News>> createNews(@RequestBody AdminNewsRequest req) {
        News created = newsService.createNews(req);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponseDTO.success(created, "News article created successfully"));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    @SecurityRequirement(name = "bearer")
    @Operation(summary = "Update news article (admin)")
    public ResponseEntity<ApiResponseDTO<News>> updateNews(
            @PathVariable Long id, @RequestBody AdminNewsRequest req) {
        return ResponseEntity.ok(ApiResponseDTO.success(
                newsService.updateNews(id, req), "News article updated successfully"));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    @SecurityRequirement(name = "bearer")
    @Operation(summary = "Delete news article (admin)")
    public ResponseEntity<ApiResponseDTO<Void>> deleteNews(@PathVariable Long id) {
        newsService.deleteNews(id);
        return ResponseEntity.ok(ApiResponseDTO.success(null, "News article deleted successfully"));
    }
}
