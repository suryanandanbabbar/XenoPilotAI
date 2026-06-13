package ai.xenopilot.channelService;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "communication_events")
public class CommunicationEvent {
    @Id
    @GeneratedValue
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "communication_id", nullable = false)
    private Communication communication;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private CommunicationEventType eventType;

    @Column(nullable = false)
    private Instant timestamp;

    protected CommunicationEvent() {
    }

    public CommunicationEvent(Communication communication, CommunicationEventType eventType) {
        this.communication = communication;
        this.eventType = eventType;
        this.timestamp = Instant.now();
    }

    public UUID getId() { return id; }
    public Communication getCommunication() { return communication; }
    public CommunicationEventType getEventType() { return eventType; }
    public Instant getTimestamp() { return timestamp; }
}
