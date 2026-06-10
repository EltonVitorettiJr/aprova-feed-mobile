export type ClientOption = {
  id: string;
  name: string;
  email: string;
};

export type CreatePostPayload = {
  clientId: string;
  video_script?: string;
  image_urls: string[];
  caption: string;
  scheduled_date: string;
};

export type UpdatePostPayload = {
  clientId?: string;
  video_script?: string;
  image_urls?: string[];
  caption?: string;
  scheduled_date?: string;
  status: "APPROVED" | "PENDING" | "ADJUSTMENT_NEEDED";
};
