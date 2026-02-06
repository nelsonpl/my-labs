import type { CampaignData } from "../types/campaign";

const MOCK_DATA: CampaignData = {
  screens: [
    {
      id: "screen-1",
      type: "video",
      url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    },
    {
      id: "screen-2",
      type: "image",
      url: "https://picsum.photos/seed/signage1/1920/1080",
    },
    {
      id: "screen-3",
      type: "video",
      url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    },
  ],
};

export async function loadCampaign(
  campaignId: string
): Promise<CampaignData> {
  // In production, fetch from the CMS:
  // const res = await fetch(`/preview/${campaignId}`);
  // if (!res.ok) throw new Error(`Failed to load campaign ${campaignId}`);
  // return res.json();

  // MVP: return mock data, simulating network delay
  console.log(`Loading campaign: ${campaignId}`);
  await new Promise((r) => setTimeout(r, 300));
  return MOCK_DATA;
}
