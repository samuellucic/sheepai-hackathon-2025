package hr.sheepai.app.core.port.web;

import hr.sheepai.app.api.ArticleApiDelegate;
import hr.sheepai.app.api.model.ArticleRequestDto;
import hr.sheepai.app.api.model.ArticleResponseDto;
import hr.sheepai.app.common.stereotype.Port;
import hr.sheepai.app.core.entity.Article;
import hr.sheepai.app.core.entity.User;
import hr.sheepai.app.core.service.ArticleService;
import hr.sheepai.app.core.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;

@Port
@RequiredArgsConstructor
@Transactional
public class ArticleApiDelegateImpl implements ArticleApiDelegate {

    private final ArticleService articleService;

    private final UserService userService;

    private final ArticleMapper articleMapper;

    private final UserMapper userMapper;

    @Override
    public ResponseEntity<ArticleResponseDto> getArticle(String articleId, ArticleRequestDto articleRequestDto) {
        Article article = articleService.getArticle(articleId);
        User user = userService.createUserIfNotExist(userMapper.toUser(articleRequestDto));
        userService.markArticleAsRead(user, articleId);
        return ResponseEntity.ok(articleMapper.toArticleResponseDto(article));
    }
}
