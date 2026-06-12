package ai.xenopilot.ai;

import ai.xenopilot.config.AppProperties;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.util.List;
import java.util.Map;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

@Component
public class OpenAiClient {
    private final AppProperties appProperties;
    private final ObjectMapper objectMapper;
    private final RestClient restClient;

    public OpenAiClient(AppProperties appProperties, ObjectMapper objectMapper, RestClient.Builder restClientBuilder) {
        this.appProperties = appProperties;
        this.objectMapper = objectMapper;
        this.restClient = restClientBuilder.baseUrl("https://api.openai.com/v1").build();
    }

    public boolean isConfigured() {
        return appProperties.openai().apiKey() != null && !appProperties.openai().apiKey().isBlank();
    }

    public String generateJson(String systemPrompt, String userPrompt) {
        if (!isConfigured()) {
            throw new IllegalStateException("OpenAI API key is not configured");
        }
        Map<String, Object> payload = Map.of(
                "model", appProperties.openai().model(),
                "input", List.of(
                        Map.of("role", "system", "content", systemPrompt),
                        Map.of("role", "user", "content", userPrompt)
                ),
                "text", Map.of("format", Map.of("type", "json_object"))
        );
        JsonNode response = restClient.post()
                .uri("/responses")
                .header("Authorization", "Bearer " + appProperties.openai().apiKey())
                .body(payload)
                .retrieve()
                .body(JsonNode.class);
        JsonNode output = response.path("output");
        for (JsonNode item : output) {
            for (JsonNode content : item.path("content")) {
                if (content.has("text")) {
                    return content.path("text").asText();
                }
            }
        }
        JsonNode text = response.path("output_text");
        if (!text.isMissingNode()) {
            return text.asText();
        }
        return objectMapper.createObjectNode().toString();
    }
}
