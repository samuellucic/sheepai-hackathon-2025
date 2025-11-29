package hr.sheepai.app.core.service;

import hr.sheepai.app.api.model.ArticleSummaryRecommendationRequestDto;
import hr.sheepai.app.api.model.ArticleSummaryRecommendationResponseInnerDto;
import hr.sheepai.app.core.entity.Article;
import lombok.RequiredArgsConstructor;
import org.springframework.ai.chat.prompt.Prompt;
import org.springframework.ai.converter.BeanOutputConverter;
import org.springframework.ai.openai.OpenAiChatModel;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ArticleRecommendationService {

    private static final int NUMBER_OF_ARTICLES = 20;
    private static final int NUMBER_OF_RECOMMENDATIONS = 5;

    private final ArticleService articleService;
    private final OpenAiChatModel chatModel;

    private record SelectedIds(List<Integer> ids) {}

    /*public String recommendArticle(String input) {
        var outputConverter = new BeanOutputConverter<>(OutputModel.class);

        var prompt_text = "Create the summary for text: " + input;
        var prompt = new Prompt(prompt_text + "\n\n" + outputConverter.getFormat());

        var response = chatModel.call(prompt);
        var content = response.getResult().getOutput().getText();
        var result = outputConverter.convert(content);
        return result.toString();
    }*/

    public List<ArticleSummaryRecommendationResponseInnerDto> recommendArticles(
            ArticleSummaryRecommendationRequestDto req
    ) {
        var latestArticles = articleService.getLatestArticles(NUMBER_OF_ARTICLES);

        var articlesPrompt = latestArticles.stream()
                .map(a -> String.format("""
                    {
                      "id": "%s",
                      "title": "%s",
                      "summary": "%s",
                      "categories": %s
                    }
                    """, a.getId(), a.getTitle(), a.getSummary(), a.getCategories()))
                .collect(Collectors.joining(",\n"));

        var outputConverter = new BeanOutputConverter<>(SelectedIds.class);
        var prompt_text = String.format("""
            User profile:
            role: %s
            interests: %s
            experience: %s
            contentDepth: %s
            primaryGoal: %s

            The articles available:
            [%s]

            Return me a list of exactly %s article Ids.
            I need you to compare user profile to the available articles and return most relevant ids.
            """ + "\n\n" + outputConverter.getFormat(),
                req.getRole(),
                req.getInterests(),
                req.getExperience(),
                req.getContentDepth(),
                req.getPrimaryGoal(),
                articlesPrompt,
                NUMBER_OF_RECOMMENDATIONS
        );
        var prompt = new Prompt(prompt_text);

        var response = chatModel.call(prompt);
        var content = response.getResult().getOutput().getText();

        var firstIds = List.of(latestArticles.stream().limit(NUMBER_OF_ARTICLES).toList());
        if (content == null) {
            return firstIds;
        }

        var givenIds = latestArticles.stream().map(Article::getId).map(Integer::valueOf).collect(Collectors.toSet());
        var selectedIds = outputConverter.convert(content).ids();

        if (selectedIds.size() == NUMBER_OF_RECOMMENDATIONS && givenIds.containsAll(selectedIds)) {
            return selectedIds;
        }
    }
}
