import { api } from "@/lib/axios";
import type {
  IService,
  IServiceInput,
  IUpdateServiceInput,
  IDeleteServiceResponse,
} from "../types/service.type";

export async function getCurrentServices(): Promise<IService[]> {
  const { data } = await api.get("/service/me");
  return data;
}

export async function getService(id: string): Promise<IService> {
  const { data } = await api.get(`/service/${id}`);
  return data;
}

export async function createService(body: IServiceInput): Promise<IService> {
  const { data } = await api.post("/service", body);
  return data;
}

export async function updateService({
  id,
  body,
}: {
  id: string;
  body: IUpdateServiceInput;
}): Promise<IService> {
  const { data } = await api.patch(`/service/${id}`, body);
  return data;
}

export async function deleteService(
  id: string,
): Promise<IDeleteServiceResponse> {
  const { data } = await api.delete(`/service/${id}`);
  return data;
}
