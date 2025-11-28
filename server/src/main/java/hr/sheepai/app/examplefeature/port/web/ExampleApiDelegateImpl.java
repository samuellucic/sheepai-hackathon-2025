package hr.sheepai.app.examplefeature.port.web;

import hr.sheepai.app.api.ExampleApiDelegate;
import hr.sheepai.app.api.model.ExampleResponseDto;
import hr.sheepai.app.common.stereotype.Port;
import hr.sheepai.app.examplefeature.service.ExampleService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import java.util.List;

@Port
@RequiredArgsConstructor
public class ExampleApiDelegateImpl implements ExampleApiDelegate {

    private final ExampleService exampleService;

    private final ExampleMapper exampleMapper;

    @Override
    public ResponseEntity<List<ExampleResponseDto>> getExamples() {
        return ResponseEntity.status(HttpStatus.OK)
                .body(exampleMapper.toListOfExampleResponseDto(exampleService.getExamples()));
    }
}
