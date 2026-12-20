import { api } from "./api";
import type {
  UploadHistoryPayload,
  UploadHistoryResponse,
} from "./types/upload";

interface CompleteUploadResponse {
  status: "QUEUED" | "PENDING" | "COMPLETED" | "FAILED";
}

const MAX_FILE_SIZE = 50 * 1024 * 1024;

export const uploadSpotifyHistory = async ({
  file,
  platform,
}: UploadHistoryPayload): Promise<CompleteUploadResponse> => {
  if (file.size === 0 || file.size > MAX_FILE_SIZE) {
    throw new Error("File must be between 1 byte and 50 MB.");
  }

  if (!file.name.toLowerCase().endsWith(".zip")) {
    throw new Error("File must be a ZIP archive.");
  }

  const { data: upload } = await api.post<UploadHistoryResponse>(
    `/api/history/${platform}/uploads`,
    {
      fileName: file.name,
      contentType: "application/zip",
      size: file.size,
    },
  );

  const uploadResponse = await fetch(upload.url, {
    method: "PUT",
    headers: {
      "Content-Type": "application/zip",
      "x-goog-content-length-range": `0,${MAX_FILE_SIZE}`,
    },
    body: file,
  });

  if (!uploadResponse.ok) {
    const errorBody = await uploadResponse.text();

    throw new Error(
      `File upload failed (${uploadResponse.status}): ${errorBody}`,
    );
  }

  const { data } = await api.post<CompleteUploadResponse>(
    `/api/history/uploads/${upload.uploadId}/complete`,
  );

  return data;
};
