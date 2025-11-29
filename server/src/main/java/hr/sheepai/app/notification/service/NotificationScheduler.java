package hr.sheepai.app.notification.service;

import hr.sheepai.app.core.entity.User;
import hr.sheepai.app.core.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Duration;
import java.time.Instant;

@Service
@RequiredArgsConstructor
@Transactional
public class NotificationScheduler {

    private final UserService userService;

    private final MailService mailService;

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

    private void sendNotification(User user) {
        mailService.sendSimpleMessage(user.getUsername(), "Notification for ", "");
        user.setLastNotifiedAt(Instant.now());
        userService.save(user);
    }
}
