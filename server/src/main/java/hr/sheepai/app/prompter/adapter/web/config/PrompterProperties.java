package hr.sheepai.app.prompter.adapter.web.config;

import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties(prefix = "prompter")
public record PrompterProperties(String baseUrl) {
}
