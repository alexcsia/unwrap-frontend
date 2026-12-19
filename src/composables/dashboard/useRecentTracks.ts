import { computed } from "vue";
import { useQuery } from "@tanstack/vue-query";
import { getRecentTracks } from "@/services/statistics";
import { useAuthStore } from "@/stores/auth";

const authStore = useAuthStore();
const KEY = ["recentTracks"];

export function useRecentTracks() {
  const query = useQuery({
    queryKey: KEY,
    queryFn: getRecentTracks,
    staleTime: 5 * 60 * 1000,
  });

  const recentTracks = computed(() =>
    authStore.isAuthenticated ? (query.data.value ?? []) : [],
  );

  return { ...query, recentTracks };
}
