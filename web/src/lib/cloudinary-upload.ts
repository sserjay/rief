import axios from "axios";
import { api } from "./axios";

interface SignatureResponse {
  signature: string;
  timestamp: number;
  folder: string;
  cloudName: string;
  apiKey: string;
}

interface CloudinaryUploadResponse {
  secure_url: string;
  public_id: string;
}

export async function uploadBusinessImage(
  file: File,
  imageType: "avatarUrl" | "coverUrl",
): Promise<CloudinaryUploadResponse> {
  const { data: signature } = await api.post<SignatureResponse>(
    "/api/cloudinary/signature",
    { imageType },
  );

  const formData = new FormData();

  Object.entries({
    file,
    api_key: signature.apiKey,
    timestamp: String(signature.timestamp),
    folder: signature.folder,
    signature: signature.signature,
  }).forEach(([key, value]) => formData.append(key, value));

  const { data } = await axios.post<CloudinaryUploadResponse>(
    `https://api.cloudinary.com/v1_1/${signature.cloudName}/image/upload`,
    formData,
  );

  return data;
}
