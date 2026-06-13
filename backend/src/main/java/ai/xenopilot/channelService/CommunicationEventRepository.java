package ai.xenopilot.channelService;

import java.util.List;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CommunicationEventRepository extends JpaRepository<CommunicationEvent, UUID> {
    List<CommunicationEvent> findByCommunicationCampaignIdOrderByTimestampDesc(UUID campaignId);
    List<CommunicationEvent> findByCommunicationIdOrderByTimestampDesc(UUID communicationId);
}
