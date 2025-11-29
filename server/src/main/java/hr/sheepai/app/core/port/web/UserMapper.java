package hr.sheepai.app.core.port.web;

import hr.sheepai.app.api.model.ArticleRequestDto;
import hr.sheepai.app.core.entity.User;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper
public interface UserMapper {

    @Mapping(source = "username", target = "id")
    @Mapping(target = "articleIds", expression = "java(new ArrayList<String>())")
    @Mapping(target = "lastNotifiedAt", expression = "java(null)")
    User toUser(ArticleRequestDto articleRequestDto);
}
