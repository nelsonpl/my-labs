export interface ScreenData {
  id: string;
  type: "video" | "image";
  url: string;
}

export interface CampaignData {
  screens: ScreenData[];
}
