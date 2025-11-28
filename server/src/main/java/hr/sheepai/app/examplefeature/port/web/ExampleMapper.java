package hr.sheepai.app.examplefeature.port.web;

import hr.sheepai.app.api.model.ExampleResponseDto;
import hr.sheepai.app.examplefeature.entity.Example;
import org.mapstruct.Mapper;

import java.util.List;

@Mapper
public interface ExampleMapper {

    List<ExampleResponseDto> toListOfExampleResponseDto(List<Example> examples);

    ExampleResponseDto toExampleResponseDto(Example example);
}
