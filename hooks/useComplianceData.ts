// hooks/useComplianceData.ts
// Compliance & Risk data hooks — Pages 5.1 / 5.2 / 5.3

import {
  complianceOverviewData,
  violationDrilldownData,
  riskMatrixData,
} from '@/lib/mock/compliance.mock'
import type {
  ComplianceOverviewData,
  ViolationDrilldownData,
  RiskMatrixData,
} from '@/types/compliance'

export function useComplianceOverview(): ComplianceOverviewData & { isLoading: boolean; isError: boolean } {
  return { ...complianceOverviewData, isLoading: false, isError: false }
}

export function useViolationDrilldown(): ViolationDrilldownData & { isLoading: boolean; isError: boolean } {
  return { ...violationDrilldownData, isLoading: false, isError: false }
}

export function useComplianceRisk(): RiskMatrixData & { isLoading: boolean; isError: boolean } {
  return { ...riskMatrixData, isLoading: false, isError: false }
}
