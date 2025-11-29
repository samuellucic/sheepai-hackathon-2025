package hr.sheepai.app.llm.service;

import hr.sheepai.app.llm.adapter.repository.ArticleRepository;
import hr.sheepai.app.llm.entity.Article;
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
}
