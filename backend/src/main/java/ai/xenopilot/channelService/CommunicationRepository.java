package ai.xenopilot.channelService;

import java.util.List;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CommunicationRepository extends JpaRepository<Communication, UUID> {
    List<Communication> findByCampaignIdOrderByCreatedAtDesc(UUID campaignId);
    long countByCampaignId(UUID campaignId);
    long countByCampaignIdAndStatus(UUID campaignId, CommunicationStatus status);
}
