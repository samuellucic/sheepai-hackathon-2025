package hr.sheepai.app.core.port.web;

import hr.sheepai.app.api.ArticleSearchApiDelegate;
import hr.sheepai.app.api.model.ArticleResponseDto;
import hr.sheepai.app.api.model.ArticleSearchRequestDto;
import hr.sheepai.app.common.stereotype.Port;
import hr.sheepai.app.core.entity.Article;
import hr.sheepai.app.core.entity.User;
import hr.sheepai.app.core.service.ArticleService;
import hr.sheepai.app.core.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;

import java.util.List;

@Port
@RequiredArgsConstructor
public class ArticleSearchApiDelegateImpl implements ArticleSearchApiDelegate {

    private static final int ARTICLE_COUNT = 3;

    private final ArticleMapper articleMapper;

    private final ArticleService articleService;

    private final UserService userService;

    @Override
    public ResponseEntity<List<ArticleResponseDto>> searchArticle(ArticleSearchRequestDto articleSearchRequestDto) {
        String query = articleSearchRequestDto.getQuery();
        User user = userService.getUserByUsername(articleSearchRequestDto.getUsername());
        if (articleSearchRequestDto.getBias()) {
            query = query + " "  + String.join(" ", user.getInterests());
        }
        List<Article> articles = articleService.getArticlesByPrompt(query, ARTICLE_COUNT);
        return ResponseEntity.ok(articleMapper.toListOfArticleResponseDto(articles));
    }
}
