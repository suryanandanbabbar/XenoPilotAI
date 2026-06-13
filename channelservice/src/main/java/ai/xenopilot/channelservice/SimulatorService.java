package ai.xenopilot.channelservice;

import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import java.util.Random;

@Service
public class SimulatorService {
    private final CallbackClient callbackClient;
    private final Random random = new Random();

    public SimulatorService(CallbackClient callbackClient) {
        this.callbackClient = callbackClient;
    }

    @Async
    public void simulateDelivery(ChannelSendRequest request) {
        try {
            // Wait 2 seconds before DELIVERED logic
            Thread.sleep(2000);

            if (random.nextDouble() > 0.90) {
                callbackClient.sendReceipt(request.communicationId(), "FAILED");
                return;
            }

            callbackClient.sendReceipt(request.communicationId(), "DELIVERED");

            // Wait 3 seconds before READ logic
            Thread.sleep(3000);

            if (random.nextDouble() > 0.60) {
                return;
            }

            callbackClient.sendReceipt(request.communicationId(), "READ");

            // Wait 2 seconds before CLICKED logic
            Thread.sleep(2000);

            if (random.nextDouble() <= 0.40) {
                callbackClient.sendReceipt(request.communicationId(), "CLICKED");
            }

        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }
    }
}