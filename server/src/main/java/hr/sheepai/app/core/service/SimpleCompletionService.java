package hr.sheepai.app.core.service;

import hr.sheepai.app.core.entity.Article;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class SimpleCompletionService {

    private final ArticleService articleService;

    private static final int ARTICLE_COUNT = 20;

    public void query(String query) {
        List<Article> articles = articleService.getArticlesByPrompt(query, ARTICLE_COUNT);
        log.info("query: {}, articles {}", query, articles);
    }
}
