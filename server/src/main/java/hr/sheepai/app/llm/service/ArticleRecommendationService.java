package hr.sheepai.app.llm.service;

import lombok.RequiredArgsConstructor;
import org.springframework.ai.chat.prompt.Prompt;
import org.springframework.ai.converter.BeanOutputConverter;
import org.springframework.ai.openai.OpenAiChatModel;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class ArticleRecommendationService {

    public record OutputModel(
            String name,
            String summary
    ) {}

    private final OpenAiChatModel chatModel;

    public String recommendArticle(String input) {
        var outputConverter = new BeanOutputConverter<>(OutputModel.class);

        var prompt_text = "Create the summary for text: " + input;
        var prompt = new Prompt(prompt_text + "\n\n" + outputConverter.getFormat());

        var response = chatModel.call(prompt);
        var content = response.getResult().getOutput().getText();
        var result = outputConverter.convert(content);
        return result.toString();
    }

}
