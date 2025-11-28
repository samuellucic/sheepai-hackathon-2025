package hr.sheepai.app.prompter.adapter.web;

import hr.sheepai.app.common.stereotype.Adapter;
import hr.sheepai.app.prompter.adapter.web.config.PrompterWebClientConfiguration;
import hr.sheepai.app.prompter.client.model.SendPromptRequest;
import lombok.RequiredArgsConstructor;
import org.apache.commons.lang3.StringUtils;

@Adapter
@RequiredArgsConstructor
public class PrompterAdapter {

    private final PrompterWebClientConfiguration.PrompterClientApiFactory prompterClientApiFactory;

    public void sendPrompt(String prompt) {
        if (StringUtils.isBlank(prompt)) {
            return;
        }
        this.prompterClientApiFactory.prompterApi().sendPrompt(new SendPromptRequest().prompt(prompt)).block();
    }
}
