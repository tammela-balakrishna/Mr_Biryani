import { useQuery } from '@tanstack/react-query'
import { api, RESTAURANT_CODE } from './client'
import { floorApi, menuApi } from './staff'

export const queryKeys = {
  menu: ['menu', RESTAURANT_CODE],
  reservations: {
    mine: (userId) => ['reservations', RESTAURANT_CODE, 'mine', userId],
    tables: (branchId) => ['reservations', RESTAURANT_CODE, 'tables', branchId],
  },
}

export function useMenuQuery() {
  return useQuery({
    queryKey: queryKeys.menu,
    queryFn: menuApi.list,
    staleTime: 60_000,
  })
}

export function useReservationsQuery(userId, enabled) {
  return useQuery({
    queryKey: queryKeys.reservations.mine(userId),
    queryFn: () => api.get('/api/v1/reservations/mine'),
    enabled,
  })
}

export function useReservationTablesQuery(branchId, at) {
  return useQuery({
    queryKey: [...queryKeys.reservations.tables(branchId), at],
    queryFn: async () => {
      const response = await floorApi.tables(branchId, at)
      if (Array.isArray(response)) return response
      return Array.isArray(response?.data) ? response.data : []
    },
    enabled: Boolean(branchId),
  })
}
