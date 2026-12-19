import { computed } from "vue";
import { useQuery } from "@tanstack/vue-query";
import { storeToRefs } from "pinia";
import { getRecentTracks } from "@/services/statistics";
import { useAuthStore } from "@/stores/auth";

const KEY = ["recentTracks"];

export function useRecentTracks() {
  const authStore = useAuthStore();
  const { isAuthenticated } = storeToRefs(authStore);

  const query = useQuery({
    queryKey: KEY,
    queryFn: getRecentTracks,
    enabled: isAuthenticated,
    staleTime: 5 * 60 * 1000,
  });

  const recentTracks = computed(() =>
    isAuthenticated.value ? (query.data.value ?? []) : [],
  );

  return { ...query, recentTracks };
}
