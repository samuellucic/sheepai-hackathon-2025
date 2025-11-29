package hr.sheepai.app.core.service.web.port;

import hr.sheepai.app.api.SimpleCompletionApiDelegate;
import hr.sheepai.app.api.model.SimpleCompletionRequestDto;
import hr.sheepai.app.api.model.SimpleCompletionResponseDto;
import hr.sheepai.app.common.stereotype.Port;
import hr.sheepai.app.core.service.ArticleRecommendationService;
import hr.sheepai.app.core.service.LlmService;
import hr.sheepai.app.core.service.SimpleCompletionService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;

@Port
@RequiredArgsConstructor
public class SimpleCompletionApiDelegateImpl implements SimpleCompletionApiDelegate {

    private final SimpleCompletionService simpleCompletionService;

    private final LlmService llmService;
    private final ArticleRecommendationService articleRecommendationService;

    @Override
    public ResponseEntity<SimpleCompletionResponseDto> getSimpleCompletion(
            SimpleCompletionRequestDto simpleCompletionRequestDto) {
        simpleCompletionService.query(simpleCompletionRequestDto.getText());
        //var response = articleRecommendationService.recommendArticle(simpleCompletionRequestDto.getText());
        return ResponseEntity.ok(new SimpleCompletionResponseDto());
    }
}
