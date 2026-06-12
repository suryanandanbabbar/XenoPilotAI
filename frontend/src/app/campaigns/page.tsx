"use client";
import { AppShell } from "@/components/app-shell";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  listCampaigns,
  launchCampaign,
  deleteCampaign,
  Campaign,
} from "@/lib/api/crm";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function CampaignsPage() {
  const router = useRouter();
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCampaigns = async () => {
      try {
        const response = await listCampaigns({ page: 0, size: 20 });
        setCampaigns(response.content);
      } catch (err) {
        setError("Failed to load campaigns");
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCampaigns();
  }, []);

  const handleLaunch = async (id: string) => {
    try {
      await launchCampaign(id);
      setCampaigns(campaigns.map(c => c.id === id ? { ...c, status: "LAUNCHED" as const } : c));
    } catch (err) {
      setError("Failed to launch campaign");
      console.error(err);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure?")) return;
    try {
      await deleteCampaign(id);
      setCampaigns(campaigns.filter(c => c.id !== id));
    } catch (err) {
      setError("Failed to delete campaign");
      console.error(err);
    }
  };

  const statusColor = (status: string) => {
    switch (status) {
      case "DRAFT":
        return "bg-gray-100 text-gray-800";
      case "LAUNCHED":
        return "bg-green-100 text-green-800";
      case "COMPLETED":
        return "bg-blue-100 text-blue-800";
      case "CANCELLED":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  if (isLoading) {
  return (
    <AppShell title="Campaigns" eyebrow="Campaign Management">
      <div className="p-8">Loading...</div>
    </AppShell>
  );
}

  return (
  <AppShell title="Campaigns" eyebrow="Campaign Management">
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Campaigns</h1>
        <div className="space-x-4">
          <Link href="/campaigns/new">
            <Button>Create Campaign</Button>
          </Link>
          <Link href="/ai-audience">
            <Button variant="outline">AI Copilot</Button>
          </Link>
        </div>
      </div>

      {error && <div className="bg-red-50 text-red-700 p-4 rounded mb-4">{error}</div>}

      {campaigns.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 mb-4">No campaigns yet</p>
          <Link href="/campaigns/new">
            <Button>Create your first campaign</Button>
          </Link>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b">
                <th className="px-6 py-3 text-left text-sm font-semibold">Name</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Status</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Channel</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Segment</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Created</th>
                <th className="px-6 py-3 text-right text-sm font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {campaigns.map((campaign) => (
                <tr key={campaign.id} className="border-b hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <Link href={`/campaigns/${campaign.id}`} className="text-blue-600 hover:underline">
                      {campaign.name}
                    </Link>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded text-sm font-medium ${statusColor(campaign.status)}`}>
                      {campaign.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm">{campaign.channel}</td>
                  <td className="px-6 py-4 text-sm">{campaign.segmentName}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    {new Date(campaign.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 text-right space-x-2">
                    {campaign.status === "DRAFT" && (
                      <button
                        onClick={() => handleLaunch(campaign.id)}
                        className="text-blue-600 hover:underline text-sm"
                      >
                        Launch
                      </button>
                    )}
                    {campaign.status === "LAUNCHED" && (
                      <Link href={`/analytics?campaign=${campaign.id}`} className="text-blue-600 hover:underline text-sm">
                        Analytics
                      </Link>
                    )}
                    <button
                      onClick={() => handleDelete(campaign.id)}
                      className="text-red-600 hover:underline text-sm ml-4"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  </AppShell>
  );
}
