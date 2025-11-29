package hr.sheepai.app.core.service;

import hr.sheepai.app.core.adapter.repository.ArticleRepository;
import hr.sheepai.app.core.entity.Article;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ArticleService {

    private final ArticleRepository articleRepository;

    public List<Article> getArticlesByPrompt(String query, int articleCount) {
        return articleRepository.searchByMultiMatch(query, Pageable.ofSize(articleCount));
    }

    public List<Article> getLatestArticles(int articleCount) {
        return articleRepository.findLatest(Pageable.ofSize(articleCount));
    }

    public Article getArticle(String articleId) {
        return articleRepository.findById(articleId).orElseThrow();
    }
}
