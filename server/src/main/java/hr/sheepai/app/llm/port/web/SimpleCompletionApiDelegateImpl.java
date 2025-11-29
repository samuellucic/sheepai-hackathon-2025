package hr.sheepai.app.llm.port.web;

import hr.sheepai.app.api.SimpleCompletionApiDelegate;
import hr.sheepai.app.api.model.SimpleCompletionRequestDto;
import hr.sheepai.app.api.model.SimpleCompletionResponseDto;
import hr.sheepai.app.common.stereotype.Port;
import hr.sheepai.app.llm.service.SimpleCompletionService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;

@Port
@RequiredArgsConstructor
public class SimpleCompletionApiDelegateImpl implements SimpleCompletionApiDelegate {

    private final SimpleCompletionService simpleCompletionService;

    @Override
    public ResponseEntity<SimpleCompletionResponseDto> getSimpleCompletion(SimpleCompletionRequestDto simpleCompletionRequestDto) {
        simpleCompletionService.query(simpleCompletionRequestDto.getText());
        return ResponseEntity.ok(new  SimpleCompletionResponseDto());
    }
}
