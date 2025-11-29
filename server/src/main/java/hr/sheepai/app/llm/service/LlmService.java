package hr.sheepai.app.llm.service;

import lombok.RequiredArgsConstructor;
import org.springframework.ai.openai.OpenAiChatModel;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class LlmService {

    private final OpenAiChatModel chatModel;

    public String simpleCompletion(String userMessage) {
        return chatModel.call(userMessage);
    }

}
