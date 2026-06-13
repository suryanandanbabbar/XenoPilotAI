package ai.xenopilot.channelService;

import java.time.Instant;
import java.util.UUID;

public record CommunicationResponse(
        UUID id,
        UUID campaignId,
        UUID customerId,
        String customerName,
        CommunicationChannel channel,
        CommunicationStatus status,
        String message,
        Instant createdAt
) {
    public static CommunicationResponse from(Communication communication) {
        return new CommunicationResponse(
                communication.getId(),
                communication.getCampaign().getId(),
                communication.getCustomer().getId(),
                communication.getCustomer().getFirstName() + " " + communication.getCustomer().getLastName(),
                communication.getChannel(),
                communication.getStatus(),
                communication.getMessage(),
                communication.getCreatedAt()
        );
    }
}
