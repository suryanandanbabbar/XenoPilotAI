package ai.xenopilot.channel;

import java.util.List;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CommunicationEventRepository extends JpaRepository<CommunicationEvent, UUID> {
    List<CommunicationEvent> findByCommunicationCampaignIdOrderByTimestampDesc(UUID campaignId);
    List<CommunicationEvent> findByCommunicationIdOrderByTimestampDesc(UUID communicationId);

    long countByCommunicationCampaignId(UUID campaignId);

    long countByCommunicationCampaignIdAndEventType(
            UUID campaignId,
            CommunicationEventType eventType);

    boolean existsByCommunicationIdAndEventType(
            UUID communicationId,
            CommunicationEventType eventType);
}
