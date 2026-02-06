import { useEffect, useState } from "react";
import type { CampaignData } from "../types/campaign";
import { loadCampaign } from "../api/campaignLoader";

export function useCampaign(campaignId: string) {
  const [campaign, setCampaign] = useState<CampaignData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    loadCampaign(campaignId)
      .then((data) => {
        if (!cancelled) {
          setCampaign(data);
          setLoading(false);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Unknown error");
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [campaignId]);

  return { campaign, loading, error };
}
