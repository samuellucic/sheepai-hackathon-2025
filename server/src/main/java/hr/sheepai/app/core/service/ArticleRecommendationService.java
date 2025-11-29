package hr.sheepai.app.core.service;

import hr.sheepai.app.api.model.ArticleSummaryRecommendationRequestDto;
import hr.sheepai.app.api.model.ArticleSummaryRecommendationResponseInnerDto;
import hr.sheepai.app.api.model.ArticleSummaryRecommendationResponseInnerTopicsAiInnerDto;
import hr.sheepai.app.core.entity.Article;
import lombok.RequiredArgsConstructor;
import org.springframework.ai.chat.prompt.Prompt;
import org.springframework.ai.converter.BeanOutputConverter;
import org.springframework.ai.openai.OpenAiChatModel;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;
import java.util.Objects;
import java.util.Set;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ArticleRecommendationService {

    private static final int NUMBER_OF_ARTICLES = 20;
    private static final int NUMBER_OF_RECOMMENDATIONS = 5;

    private final ArticleService articleService;
    private final OpenAiChatModel chatModel;

    private record Topic(Integer id, Integer score) {}
    private record SelectedTopics(List<Topic> selectedTopics) {}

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

        var outputConverter = new BeanOutputConverter<>(SelectedTopics.class);
        var prompt_text = String.format("""
            User profile:
            role: %s
            interests: %s
            experience: %s
            contentDepth: %s
            primaryGoal: %s

            The articles available:
            [%s]

            Return me a list of exactly %s article Ids with relevancy score (value 1-100).
            I need you to compare user profile to the available articles and return most relevant ids with scores.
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

        if (content == null) {
            return latestArticles.stream()
                    .limit(NUMBER_OF_ARTICLES)
                    .map(article -> convertIdToArticleSummaryRecommendationResponseInnerDto(article, findScore()))
                    .toList();
        }


        var givenIds = latestArticles.stream().map(Article::getId).map(Integer::valueOf).collect(Collectors.toSet());
        var foundTopics = outputConverter.convert(content).selectedTopics();
        foundTopics = foundTopics.stream().filter(article -> givenIds.contains(article.id)).toList();

        var articleMap = latestArticles.stream()
                .collect(Collectors.toMap(
                        a -> Integer.valueOf(a.getId()), // key
                        a -> a                           // value
                ));

        return foundTopics.stream()
                .map(topic -> convertIdToArticleSummaryRecommendationResponseInnerDto(articleMap.get(topic), topic.score()))
                .toList();
    }

    private ArticleSummaryRecommendationResponseInnerDto convertIdToArticleSummaryRecommendationResponseInnerDto(
            Article article,
            Integer score
    ) {
        return new ArticleSummaryRecommendationResponseInnerDto()
                .title(article.getTitle())
                .timestamp(article.getPublishedAt())
                .topicsAi(article.getTopicsAi().stream().map(
                        topicAi -> new ArticleSummaryRecommendationResponseInnerTopicsAiInnerDto()
                                .name(topicAi.getName())
                                .percentage(BigDecimal.valueOf(topicAi.getPercentage())))
                        .toList())
                .score(BigDecimal.valueOf(score));
    }

    private Integer findScore() {
        return 50;
    }

}
