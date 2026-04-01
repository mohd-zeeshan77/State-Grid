import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ApiService } from "../services";

const QUERY_KEY = ["state"];
export function useStatesQuery() {
  return useQuery({
    queryKey: QUERY_KEY,
    queryFn: async () => {
      return await ApiService.get<Master.StateItem[]>("state");
    },
  });
}

export function useNewSaveStateMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (states: Master.StateItem[]) =>
      await ApiService.post<Master.StateItem[]>(`state`, { states }),

    onSuccess: (updatedList) => {
      if (!updatedList) return;

      queryClient.setQueryData(QUERY_KEY, updatedList);
    },
  });
}
