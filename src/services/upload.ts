import { api } from "./api";
import type {
  UploadHistoryPayload,
  UploadHistoryResponse,
} from "./types/upload";

interface CompleteUploadResponse {
  status: "QUEUED" | "PENDING" | "COMPLETED" | "FAILED";
}

export const uploadSpotifyHistory = async ({
  file,
  platform,
}: UploadHistoryPayload): Promise<CompleteUploadResponse> => {
  const { data: upload } = await api.post<UploadHistoryResponse>(
    `/api/history/${platform}/uploads`,
    {
      fileName: file.name,
      contentType: "application/zip",
      size: file.size,
    },
  );

  await fetch(upload.url, {
    method: "PUT",
    headers: {
      "Content-Type": "application/zip",
      "x-goog-content-length-range": "0,524288000",
    },
    body: file,
  }).then((response) => {
    if (!response.ok) {
      throw new Error(`File upload failed: ${response.status}`);
    }
  });

  const { data } = await api.post<CompleteUploadResponse>(
    `/api/history/uploads/${upload.uploadId}/complete`,
  );

  return data;
};
