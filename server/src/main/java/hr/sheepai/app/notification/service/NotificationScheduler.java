package hr.sheepai.app.notification.service;

import hr.sheepai.app.core.entity.User;
import hr.sheepai.app.core.service.ArticleRecommendationService;
import hr.sheepai.app.core.service.ArticleService;
import hr.sheepai.app.core.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.ai.chat.prompt.Prompt;
import org.springframework.ai.converter.BeanOutputConverter;
import org.springframework.ai.openai.OpenAiChatModel;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Duration;
import java.time.Instant;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class NotificationScheduler {

    private final UserService userService;
    private final ArticleService articleService;
    private final MailService mailService;
    private final OpenAiChatModel chatModel;

    @Scheduled(cron = "0 * * * * *")
    public void checkNewArticlesAndNotify() {
        userService.getAllSubscribedUsers().forEach(this::notifyUser);
    }

    private void notifyUser(User user) {
        if (user.getLastNotifiedAt() == null) {
            sendNotification(user);
            return;
        }

        switch (user.getFrequency()) {
            case DAILY -> notifyDaily(user);
            case WEEKLY -> notifyWeekly(user);
            case REALTIME -> sendNotification(user);
        }
    }

    private void notifyDaily(User user) {
        if (isOlderThanDay(user.getLastNotifiedAt())) {
            sendNotification(user);
        }
    }

    private void notifyWeekly(User user) {
        if (isOlderThanWeek(user.getLastNotifiedAt())) {
            sendNotification(user);
        }
    }

    public boolean isOlderThanDay(Instant date) {
        return date.isBefore(Instant.now().minus(Duration.ofDays(1)));
    }

    public boolean isOlderThanWeek(Instant date) {
        return date.isBefore(Instant.now().minus(Duration.ofDays(7)));
    }

    private record IsInteresting(boolean isInterested) { }

    private void sendNotification(User user) {
        var article = articleService.getLatestArticles(1);
        var userArticles = user.getArticleIds().stream().map(articleService::getArticle).toList();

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

        var readArticlesPrompt = userArticles.stream()
                .map(a -> String.format("""
                    {
                      "id": "%s",
                      "title": "%s",
                      "summary": "%s",
                      "categories": %s
                    }
                    """, a.getId(), a.getTitle(), a.getSummary(), a.getCategories()))
                .collect(Collectors.joining(",\n"));

        var outputConverter = new BeanOutputConverter<>(IsInteresting.class);
        var promptText = String.format("""
                Tell me if user is interested in this article:
                %s,
                
                user read these articles:
                [%s]
                """ + "\n\n" + outputConverter.getFormat(),
                articlesPrompt, readArticlesPrompt);
        var prompt = new Prompt(promptText);

        var response = chatModel.call(prompt);
        var content = response.getResult().getOutput().getText();
        var isInteresting = outputConverter.convert(content).isInterested();

        if (!isInteresting) {
            return;
        }

        mailService.sendSimpleMessage(user.getId(), "Notification for ", "");
        user.setLastNotifiedAt(Instant.now());
        userService.save(user);
    }
}
