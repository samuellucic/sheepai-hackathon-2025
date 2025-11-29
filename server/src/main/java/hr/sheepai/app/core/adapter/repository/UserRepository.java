package hr.sheepai.app.core.adapter.repository;

import hr.sheepai.app.core.entity.User;
import org.springframework.data.elasticsearch.repository.ElasticsearchRepository;

import java.util.stream.Stream;

public interface UserRepository extends ElasticsearchRepository<User, String> {

    Stream<User> findAllByFrequencyIsNotNull();
}
