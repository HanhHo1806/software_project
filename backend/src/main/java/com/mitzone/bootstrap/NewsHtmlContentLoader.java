package com.mitzone.bootstrap;

import com.mitzone.repository.NewsRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StreamUtils;
import org.springframework.util.StringUtils;

import java.io.IOException;
import java.nio.charset.StandardCharsets;

/**
 * Loads long-form HTML from classpath into seeded news rows (avoids huge SQL dumps).
 */
@Component
public class NewsHtmlContentLoader implements ApplicationRunner {

    private static final Logger log = LoggerFactory.getLogger(NewsHtmlContentLoader.class);

    private static final String ARTICLE_KEY = "iphone_buying_guide";

    @Autowired
    private NewsRepository newsRepository;

    @Override
    @Transactional
    public void run(ApplicationArguments args) throws IOException {
        newsRepository.findByArticleKey(ARTICLE_KEY).ifPresent(news -> {
            if (StringUtils.hasText(news.getContent())) {
                return;
            }
            try {
                String html = loadBundledHtml();
                news.setContent(html);
                newsRepository.save(news);
                log.info("Loaded HTML body for news article_key={}", ARTICLE_KEY);
            } catch (IOException e) {
                log.error("Could not load news HTML for {}", ARTICLE_KEY, e);
            }
        });
    }

    private String loadBundledHtml() throws IOException {
        ClassPathResource p1 = new ClassPathResource("news-articles/iphone-buying-guide-part1.html");
        ClassPathResource p2 = new ClassPathResource("news-articles/iphone-buying-guide-part2.html");
        if (!p1.exists() || !p2.exists()) {
            throw new IOException("Missing classpath news-articles iphone-buying-guide-part*.html");
        }
        String a = StreamUtils.copyToString(p1.getInputStream(), StandardCharsets.UTF_8);
        String b = StreamUtils.copyToString(p2.getInputStream(), StandardCharsets.UTF_8);
        return a + b;
    }
}
