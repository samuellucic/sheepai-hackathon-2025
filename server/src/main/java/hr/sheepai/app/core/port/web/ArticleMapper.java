package hr.sheepai.app.core.port.web;

import hr.sheepai.app.api.model.ArticleResponseDto;
import hr.sheepai.app.core.entity.Article;
import org.mapstruct.Mapper;

import java.util.List;

@Mapper
public interface ArticleMapper {

    List<ArticleResponseDto> toListOfArticleResponseDto(List<Article> article);

    ArticleResponseDto toArticleResponseDto(Article article);
}
