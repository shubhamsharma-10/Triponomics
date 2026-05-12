// hooks/useComplianceData.ts
// Compliance & Risk data hooks — Pages 5.1 / 5.2 / 5.3
// PHASE 1: reads mock directly
// PHASE 2: swap to complianceApi.get*() + useQuery

import { complianceOverviewData } from '@/lib/mock/compliance.mock'
import type { ComplianceOverviewData } from '@/types/compliance'

export function useComplianceOverview(): ComplianceOverviewData & { isLoading: boolean; isError: boolean } {
  return { ...complianceOverviewData, isLoading: false, isError: false }
}
