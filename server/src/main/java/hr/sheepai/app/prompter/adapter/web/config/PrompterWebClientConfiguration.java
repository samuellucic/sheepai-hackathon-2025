package hr.sheepai.app.prompter.adapter.web.config;

import hr.sheepai.app.prompter.client.ApiClient;
import hr.sheepai.app.prompter.client.api.PrompterApi;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.ObjectFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.beans.factory.config.BeanDefinition;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

@Configuration
public class PrompterWebClientConfiguration {

    @Bean
    PrompterClientApiFactory prompterClientApiFactory(ObjectFactory<PrompterClientApiFactory.PrompterApiImpl> prompterApiImplObjectFactory) {
        return new PrompterClientApiFactory(prompterApiImplObjectFactory);
    }

    @RequiredArgsConstructor
    public static class PrompterClientApiFactory {

        @Scope(value = BeanDefinition.SCOPE_PROTOTYPE)
        @Component
        public static class PrompterApiImpl extends PrompterApi {

            public PrompterApiImpl(@Value("${prompter.base-url}") String baseUrl) {
                super.setApiClient(new ApiClient(ApiClient.buildWebClient()).setBasePath(baseUrl));
            }
        }

        private final ObjectFactory<PrompterApiImpl> prompterApiImplObjectFactory;

        public PrompterApiImpl prompterApi() {
            return prompterApiImplObjectFactory.getObject();
        }
    }
}
