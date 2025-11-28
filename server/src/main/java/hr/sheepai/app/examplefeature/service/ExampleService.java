package hr.sheepai.app.examplefeature.service;

import hr.sheepai.app.examplefeature.adapter.repository.ExampleRepository;
import hr.sheepai.app.examplefeature.entity.Example;
import hr.sheepai.app.prompter.adapter.web.PrompterAdapter;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@Transactional
@RequiredArgsConstructor
public class ExampleService {

    private final PrompterAdapter prompterAdapter;

    private final ExampleRepository exampleRepository;

    public List<Example> getExamples() {
        prompterAdapter.sendPrompt("prompt");
        return exampleRepository.findAll();
    }
}
