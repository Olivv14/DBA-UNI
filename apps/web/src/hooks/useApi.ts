import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";

export function useInventory(params: Record<string, string>) {
  const qs = new URLSearchParams(params).toString();
  return useQuery({
    queryKey: ["inventory", params],
    queryFn: () => api<{ items: InventoryItem[]; total: number; page: number; totalPages: number }>(`/inventory?${qs}`),
  });
}

export interface InventoryItem {
  id: string;
  sku: string;
  name: string;
  imageUrl: string | null;
  totalStock: number;
  stockStatus: "healthy" | "warning" | "critical";
  warehouse?: string;
  bin?: string;
  imeiStatus?: string;
}

export function useProduct(id: string) {
  return useQuery({
    queryKey: ["product", id],
    queryFn: () => api(`/products/${id}`),
    enabled: !!id,
  });
}

export function useRepairs(tab?: string) {
  return useQuery({
    queryKey: ["repairs", tab],
    queryFn: () => api(`/repairs${tab ? `?tab=${tab}` : ""}`),
  });
}

export function useRepair(id: string) {
  return useQuery({
    queryKey: ["repair", id],
    queryFn: () => api(`/repairs/${id}`),
    enabled: !!id,
  });
}

export function useSales(params: Record<string, string> = {}) {
  const qs = new URLSearchParams(params).toString();
  return useQuery({
    queryKey: ["sales", params],
    queryFn: () => api(`/sales?${qs}`),
  });
}

export function useSalesMetrics(from?: string, to?: string) {
  const qs = from && to ? `?from=${from}&to=${to}` : "";
  return useQuery({
    queryKey: ["sales-metrics", from, to],
    queryFn: () => api(`/sales/metrics${qs}`),
  });
}

export function useDashboard() {
  return useQuery({
    queryKey: ["dashboard"],
    queryFn: () => api("/dashboard"),
    refetchInterval: 60_000,
  });
}

export function useSuppliers() {
  return useQuery({ queryKey: ["suppliers"], queryFn: () => api("/suppliers") });
}

export function useEmployees() {
  return useQuery({ queryKey: ["employees"], queryFn: () => api("/employees") });
}

export function useFinancials() {
  return useQuery({ queryKey: ["financials"], queryFn: () => api("/financials") });
}

export function useInventoryMeta() {
  return useQuery({
    queryKey: ["inventory-meta"],
    queryFn: async () => {
      const [categories, brands, warehouses] = await Promise.all([
        api<{ id: string; name: string }[]>("/inventory/meta/categories"),
        api<{ id: string; name: string }[]>("/inventory/meta/brands"),
        api("/inventory/meta/warehouses"),
      ]);
      return { categories, brands, warehouses };
    },
  });
}

export function useUpdateRepairStatus() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) =>
      api(`/repairs/${id}/status`, { method: "PATCH", body: JSON.stringify({ status }) }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["repairs"] }),
  });
}
