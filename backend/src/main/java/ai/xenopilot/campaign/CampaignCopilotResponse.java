package ai.xenopilot.campaign;

public record CampaignCopilotResponse(
        String campaignName,
        String campaignObjective,
        String recommendedAudience,
        String generatedFilters,
        CommunicationChannel recommendedChannel,
        String messageContent,
        String campaignReasoning,
        long estimatedAudienceSize
) {
}
