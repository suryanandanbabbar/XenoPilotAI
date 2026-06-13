package ai.xenopilot.channelService;

import java.util.List;
import java.util.UUID;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/communications")
public class CommunicationController {
    private final CommunicationRepository communicationRepository;
    private final CommunicationEventRepository communicationEventRepository;

    public CommunicationController(
            CommunicationRepository communicationRepository,
            CommunicationEventRepository communicationEventRepository) {
        this.communicationRepository = communicationRepository;
        this.communicationEventRepository = communicationEventRepository;
    }

    @GetMapping("/{id}")
    public ResponseEntity<CommunicationResponse> getCommunication(@PathVariable UUID id) {
        return communicationRepository.findById(id)
                .map(comm -> ResponseEntity.ok(CommunicationResponse.from(comm)))
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/campaign/{campaignId}")
    public ResponseEntity<List<CommunicationResponse>> getCommunicationsByCampaign(@PathVariable UUID campaignId) {
        List<CommunicationResponse> communications = communicationRepository
                .findByCampaignIdOrderByCreatedAtDesc(campaignId)
                .stream()
                .map(CommunicationResponse::from)
                .toList();
        return ResponseEntity.ok(communications);
    }

    @GetMapping("/{communicationId}/events")
    public ResponseEntity<List<CommunicationEventResponse>> getCommunicationEvents(@PathVariable UUID communicationId) {
        List<CommunicationEventResponse> events = communicationEventRepository
                .findByCommunicationIdOrderByTimestampDesc(communicationId)
                .stream()
                .map(CommunicationEventResponse::from)
                .toList();
        return ResponseEntity.ok(events);
    }

    private List<CommunicationEvent> findByCommunicationIdOrderByTimestampDesc(UUID communicationId) {
        return communicationEventRepository.findAll().stream()
                .filter(e -> e.getCommunication().getId().equals(communicationId))
                .sorted((a, b) -> b.getTimestamp().compareTo(a.getTimestamp()))
                .toList();
    }
}
