package hr.sheepai.app.core.port.web;

import hr.sheepai.app.api.EngageApiDelegate;
import hr.sheepai.app.api.model.EngageRequestDto;
import hr.sheepai.app.api.model.EngageResponseDto;
import hr.sheepai.app.common.stereotype.Port;
import hr.sheepai.app.core.service.ArticleService;
import jdk.dynalink.linker.LinkerServices;
import lombok.RequiredArgsConstructor;
import org.springframework.ai.chat.model.ChatModel;
import org.springframework.ai.openai.OpenAiChatModel;
import org.springframework.http.ResponseEntity;

import java.util.List;
import java.util.stream.Collectors;

@Port
@RequiredArgsConstructor
public class EngageApiDelegateImpl implements EngageApiDelegate {

    private final OpenAiChatModel openAiChatModel;
    private final ArticleService articleService;
    private final ChatModel chatModel;

    @Override
    public ResponseEntity<EngageResponseDto> engage(EngageRequestDto engageRequestDto) {
        var article = List.of(articleService.getArticle(engageRequestDto.getArticleId()));
        var articlesPrompt = article.stream()
                .map(a -> String.format("""
                    {
                      "id": "%s",
                      "title": "%s",
                      "summary": "%s",
                      "categories": %s
                    }
                    """, a.getId(), a.getTitle(), a.getSummary(), a.getCategories()))
                .collect(Collectors.joining(",\n"));

        var response = openAiChatModel.call(
                "Tell me if the users article summary: \n\n" + engageRequestDto.getText() + "\n\n" + "matches:\n\n"
                        + articlesPrompt + "\n\n Give the response in only one short simple sentence."
        );
        return ResponseEntity.ok(new EngageResponseDto().text(response));
    }
}
