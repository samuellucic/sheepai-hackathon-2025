package hr.sheepai.app.core.service;

import hr.sheepai.app.core.adapter.repository.UserRepository;
import hr.sheepai.app.core.entity.User;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;
import java.util.stream.Stream;

@Service
@RequiredArgsConstructor
@Transactional
public class UserService {

    private final UserRepository userRepository;

    public Stream<User> getAllSubscribedUsers() {
        return userRepository.findAllByFrequencyIsNotNull();
    }

    public User save(User user) {
        return userRepository.save(user);
    }

    public User createUserIfNotExist(User user) {
        Optional<User> optionalUser = userRepository.findById(user.getId());
        return optionalUser.orElseGet(() -> userRepository.save(user));

    }

    public User getUserByUsername(String username) {
        return userRepository.findById(username).orElseThrow();
    }

    public void markArticleAsRead(User user, String articleId) {
        if (user.getArticleIds().contains(articleId)) {
            return;
        }
        user.getArticleIds().add(articleId);
        userRepository.save(user);
    }
}
