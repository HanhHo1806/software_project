package com.mitzone.repository;

import com.mitzone.entity.News;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface NewsRepository extends JpaRepository<News, Long> {

    Optional<News> findByArticleKey(String articleKey);

    Optional<News> findByFeaturedRank(Integer featuredRank);

    List<News> findByFeaturedRankBetweenOrderByFeaturedRankAsc(int low, int high);

    Page<News> findByFeaturedRankIsNullOrderByPublishedAtDesc(Pageable pageable);
}
