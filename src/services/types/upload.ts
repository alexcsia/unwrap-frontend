export interface UploadHistoryPayload {
  file: File;
  platform: "spotify";
}

export interface UploadHistoryResponse {
  uploadId: string;
  url: string;
}
