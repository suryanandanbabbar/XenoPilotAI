"use client";

import { useEffect, useState } from "react";
import {
  listCampaigns,
  getCampaignInsights,
  Campaign,
  Insights,
} from "@/lib/api/crm";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { AppShell } from "@/components/app-shell";

export default function InsightsPage() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [selectedCampaignId, setSelectedCampaignId] = useState("");
  const [insights, setInsights] = useState<Insights | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetch = async () => {
      try {
        const response = await listCampaigns({ page: 0, size: 100 });
        const launched = response.content.filter(c => c.status === "LAUNCHED");
        setCampaigns(launched);
      } catch (err) {
        setError("Failed to load campaigns");
        console.error(err);
      }
    };

    fetch();
  }, []);

  useEffect(() => {
    if (!selectedCampaignId) {
      setInsights(null);
      return;
    }

    const fetch = async () => {
      setIsLoading(true);
      try {
        const result = await getCampaignInsights(selectedCampaignId);
        setInsights(result);
        setError(null);
      } catch (err) {
        setError("Failed to load insights");
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetch();
  }, [selectedCampaignId]);

  return (
    <AppShell title="Insights" eyebrow="AI Campaign Insights">
      <div className="max-w-6xl">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Campaign Insights</h1>
          <Link href="/campaigns">
            <Button variant="outline">Back</Button>
          </Link>
        </div>

        <div className="bg-white rounded-lg border p-6 mb-8">
          <label className="block text-sm font-semibold mb-2">Select Campaign</label>
          <select
            value={selectedCampaignId}
            onChange={(e) => setSelectedCampaignId(e.target.value)}
            className="w-full px-4 py-2 border rounded-md"
          >
            <option value="">Choose a campaign...</option>
            {campaigns.map(camp => (
              <option key={camp.id} value={camp.id}>{camp.name}</option>
            ))}
          </select>
        </div>

        {error && <div className="bg-red-50 text-red-700 p-4 rounded mb-4">{error}</div>}

        {isLoading && <div className="text-center py-8">Generating insights...</div>}

        {insights && !isLoading && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200 p-6">
              <h2 className="text-2xl font-bold text-blue-900 mb-4">Performance Summary</h2>
              <p className="text-blue-800 text-lg leading-relaxed">{insights.performanceSummary}</p>
            </div>

            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200 p-6">
              <h2 className="text-2xl font-bold text-green-900 mb-4">✓ What Worked Well</h2>
              <p className="text-green-800 text-lg leading-relaxed">{insights.reasonsForSuccess}</p>
            </div>

            <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-lg border border-orange-200 p-6">
              <h2 className="text-2xl font-bold text-orange-900 mb-4">⚠ Areas for Improvement</h2>
              <p className="text-orange-800 text-lg leading-relaxed">{insights.reasonsForFailure}</p>
            </div>

            <div className="bg-white rounded-lg border p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">💡 Recommended Actions</h2>
              <p className="text-gray-700 text-lg leading-relaxed">{insights.recommendedImprovements}</p>
            </div>

            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200 p-6">
              <h2 className="text-2xl font-bold text-purple-900 mb-4">🎯 Next Best Action</h2>
              <p className="text-purple-800 text-lg leading-relaxed font-semibold">{insights.nextBestAction}</p>
              <Link href="/campaigns" className="mt-4 inline-block">
                <Button>Go to Campaigns</Button>
              </Link>
            </div>
          </div>
        )}

        {!selectedCampaignId && !insights && (
          <div className="text-center py-12 text-gray-500">
            <p className="mb-4">Select a campaign to view AI-generated insights</p>
            <p className="text-sm">Insights analyze campaign performance and provide recommendations for improvement</p>
          </div>
        )}
      </div>
    </AppShell>
  );
}
