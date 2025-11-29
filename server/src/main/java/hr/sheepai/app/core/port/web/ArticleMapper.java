package hr.sheepai.app.core.port.web;

import hr.sheepai.app.api.model.ArticleResponseDto;
import hr.sheepai.app.core.entity.Article;
import org.mapstruct.Mapper;

@Mapper
public interface ArticleMapper {

    ArticleResponseDto toArticleResponseDto(Article article);
}
