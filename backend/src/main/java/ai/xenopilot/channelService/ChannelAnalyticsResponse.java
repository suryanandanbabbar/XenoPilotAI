package ai.xenopilot.channelService;

import java.util.List;
import java.util.UUID;

public record ChannelAnalyticsResponse(
        UUID campaignId,
        String campaignName,
        List<ChannelMetricsData> channelMetrics
) {
    public record ChannelMetricsData(
            CommunicationChannel channel,
            long sent,
            long delivered,
            long read,
            long clicked,
            long total,
            double deliveryRate,
            double readRate,
            double clickRate
    ) {
    }
}
