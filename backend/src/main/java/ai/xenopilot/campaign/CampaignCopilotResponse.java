package ai.xenopilot.campaign;

import ai.xenopilot.channelService.CommunicationChannel;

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
