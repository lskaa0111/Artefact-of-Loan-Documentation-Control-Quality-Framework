
export type Severity = 'Critical' | 'Major' | 'Minor';
export type Complexity = 'Low' | 'Medium' | 'High';
export type DocStatus = 'Draft' | 'Under Review' | 'Executed' | 'Filed' | 'Verified';
export type DealStage = 'Approval' | 'Drafting' | 'Review' | 'Execution' | 'Booking';
export type UserRole = 'Admin' | 'Reviewer' | 'Manager' | 'QA_Specialist';

export type RiskDomain = 'Enforceability' | 'Regulatory' | 'Recordkeeping' | 'Policy_Compliance' | 'Sanctions_KYC' | 'Operational' | 'Execution' | 'Policy';

export interface PolicyRule {
  id: string;
  code: string;
  description: string;
  applicability: string;
  severity: Severity;
  domain: RiskDomain;
  owner: string;
  effectiveDate: string;
  version: string;
}

export interface QACheck {
  id: string;
  ruleId: string;
  docId: string;
  outcome: 'Pass' | 'Pass_with_Obs' | 'Fail' | 'Pending';
  findings?: string;
  verifiedBy?: string;
  verifiedAt?: string;
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
  avatar?: string;
}

export interface BookingData {
  facilityAttributes: {
    currency: string;
    maturity: string;
    margin: string;
    amortization: string;
    baseRate: string;
  };
  identifiers: {
    borrowerId: string;
    guarantorId: string;
    sectorCode: string;
    countryCode: string;
  };
  setupInstructions: {
    feeFrequency: string;
    interestPeriod: string;
    noticeDays: string;
    paymentDay: string;
  };
}

export interface Deal {
  id: string;
  borrower: string;
  facilityType: string;
  region: string;
  amount: string;
  currency: string;
  expectedCloseDate: string;
  complexity: Complexity;
  riskRating: string;
  stage: DealStage;
  riskScore?: number;
  readinessScore?: number;
  bookingData?: BookingData;
}

export interface DocumentItem {
  id: string;
  dealId: string;
  name: string;
  type: string;
  status: DocStatus;
  version: string;
  lastUpdated: string;
  requiredForFunding: boolean;
}

export type ReadinessCategory = 'Counterparty' | 'Facility' | 'Funding' | 'Servicing' | 'Compliance';

export interface ReadinessCheck {
  id: string;
  category: ReadinessCategory;
  label: string;
  status: 'Complete' | 'Pending' | 'Blocked';
  details: string;
  mapping: string; 
}

export interface BreakItem {
  id: string;
  type: 'Booking' | 'Funding' | 'Interest' | 'Fee' | 'Notice';
  rootCause: string;
  description: string;
  impact: string;
  status: 'Active' | 'Remediated';
  preventionStep: string;
  preventable: 'Controllable' | 'Non-Controllable';
}

export interface LifecycleEvent {
  id: string;
  type: 'Drawdown' | 'Amendment' | 'Rollover' | 'Repayment' | 'Waiver';
  date: string;
  status: 'Upcoming' | 'Processed' | 'Failed';
}

export interface ConsistencyCheckResult {
  term: string;
  approvedValue: string;
  draftValue: string;
  match: boolean;
  severity: Severity;
  notes: string;
}

export type ClauseCategory = 
  | 'Approval Consistency Risk' 
  | 'Ambiguity / Interpretation Risk' 
  | 'Operational Execution Risk' 
  | 'Conditions Precedent Risk' 
  | 'Amendment / Waiver Risk' 
  | 'Notice & Timing Risk' 
  | 'Jurisdiction / Cross-Border Risk' 
  | 'Internal Policy Alignment Risk';

export type PolicyAlignmentStatus = 'Appears aligned' | 'Requires verification' | 'Potential deviation';

export type EscalationTarget = 'Legal' | 'Credit' | 'Risk' | 'Market Lead' | 'None';

export type ClauseResolutionStatus = 'Open' | 'Clarified' | 'Amended' | 'Accepted with approval';

export type RAGStatus = 'Red' | 'Amber' | 'Green';

export interface ClauseRisk {
  id: string;
  section: string;
  text: string;
  category: ClauseCategory;
  domain: RiskDomain;
  policyStatus: PolicyAlignmentStatus;
  severity: Severity;
  ragStatus: RAGStatus;
  requiredAction: string;
  owner: string;
  escalationTarget: EscalationTarget;
  comments: string;
  status: ClauseResolutionStatus;
  isAiFlagged?: boolean;
}
