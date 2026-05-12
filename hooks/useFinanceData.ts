// hooks/useFinanceData.ts
// Finance & Refunds data hooks — Pages 4.1 / 4.2 / 4.3
// PHASE 1: reads mock directly
// PHASE 2: swap to financeApi.get*() + useQuery

import { spendSummaryData, refundsCancellationsData, costCentreData } from '@/lib/mock/finance.mock'
import type { SpendSummaryData, RefundsCancellationsData, CostCentreData } from '@/types/finance'

export function useSpendSummary(): SpendSummaryData & { isLoading: boolean; isError: boolean } {
  return { ...spendSummaryData, isLoading: false, isError: false }
}

export function useRefundsCancellations(): RefundsCancellationsData & { isLoading: boolean; isError: boolean } {
  return { ...refundsCancellationsData, isLoading: false, isError: false }
}

export function useCostCentre(): CostCentreData & { isLoading: boolean; isError: boolean } {
  return { ...costCentreData, isLoading: false, isError: false }
}
