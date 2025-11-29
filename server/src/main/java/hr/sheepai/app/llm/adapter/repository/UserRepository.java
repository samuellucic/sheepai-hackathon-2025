package hr.sheepai.app.llm.adapter.repository;

import hr.sheepai.app.llm.entity.User;
import org.springframework.data.elasticsearch.repository.ElasticsearchRepository;

public interface UserRepository extends ElasticsearchRepository<User, String> {
}
