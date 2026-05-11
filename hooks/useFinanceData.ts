// hooks/useFinanceData.ts
// Finance & Refunds data hooks — Pages 4.1 / 4.2 / 4.3
// PHASE 1: reads mock directly
// PHASE 2: swap to financeApi.get*() + useQuery

import { spendSummaryData } from '@/lib/mock/finance.mock'
import type { SpendSummaryData } from '@/types/finance'

export function useSpendSummary(): SpendSummaryData & { isLoading: boolean; isError: boolean } {
  return {
    ...spendSummaryData,
    isLoading: false,
    isError:   false,
  }
}
