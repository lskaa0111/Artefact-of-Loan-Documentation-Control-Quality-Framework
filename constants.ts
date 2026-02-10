
import { Deal, DocumentItem, PolicyRule, QACheck, ReadinessCheck, BreakItem, LifecycleEvent, ClauseRisk } from './types';

export const MOCK_DEALS: Deal[] = [
  { 
    id: "LN-8842", 
    borrower: "Acme Industrials", 
    facilityType: "RCF", 
    region: "EMEA", 
    amount: "250M", 
    currency: "USD", 
    expectedCloseDate: "2024-06-15", 
    complexity: "Medium", 
    riskRating: "RR-3", 
    stage: "Drafting", 
    riskScore: 42, 
    readinessScore: 72,
    bookingData: {
      facilityAttributes: {
        currency: "USD",
        maturity: "2025-12-31",
        margin: "SOFR + 3.50%",
        amortization: "Bullet",
        baseRate: "Adjusted Term SOFR"
      },
      identifiers: {
        borrowerId: "CUST-ACME-001",
        guarantorId: "CUST-ACME-PARENT",
        sectorCode: "IND-HVY-99",
        countryCode: "USA"
      },
      setupInstructions: {
        feeFrequency: "Quarterly",
        interestPeriod: "3 Months",
        noticeDays: "5 Business Days",
        paymentDay: "Modified Following"
      }
    }
  },
  { 
    id: "LN-9102", 
    borrower: "Helios Energy", 
    facilityType: "Syndicated", 
    region: "NAM", 
    amount: "1.2B", 
    currency: "USD", 
    expectedCloseDate: "2024-06-05", 
    complexity: "High", 
    riskRating: "RR-4", 
    stage: "Review", 
    riskScore: 78, 
    readinessScore: 45,
    bookingData: {
      facilityAttributes: {
        currency: "USD",
        maturity: "2029-06-01",
        margin: "SOFR + 2.25%",
        amortization: "Straight Line",
        baseRate: "Term SOFR"
      },
      identifiers: {
        borrowerId: "CUST-HELIOS-88",
        guarantorId: "N/A",
        sectorCode: "NRG-REN-02",
        countryCode: "GBR"
      },
      setupInstructions: {
        feeFrequency: "Annual",
        interestPeriod: "1 Month",
        noticeDays: "3 Business Days",
        paymentDay: "Following"
      }
    }
  },
  { 
    id: "LN-9355", 
    borrower: "Oceanic Logistics", 
    facilityType: "Term Loan B", 
    region: "APAC", 
    amount: "850M", 
    currency: "USD", 
    expectedCloseDate: "2024-06-02", 
    complexity: "High", 
    riskRating: "RR-5", 
    stage: "Execution", 
    riskScore: 92, 
    readinessScore: 28,
    bookingData: {
      facilityAttributes: {
        currency: "USD",
        maturity: "2028-11-15",
        margin: "SOFR + 4.00%",
        amortization: "Bullet",
        baseRate: "Term SOFR"
      },
      identifiers: {
        borrowerId: "CUST-OCN-991",
        guarantorId: "CUST-OCN-GRP",
        sectorCode: "LOG-MAR-45",
        countryCode: "SGP"
      },
      setupInstructions: {
        feeFrequency: "Quarterly",
        interestPeriod: "3 Months",
        noticeDays: "3 Business Days",
        paymentDay: "Modified Following"
      }
    }
  },
  { 
    id: "LN-8921", 
    borrower: "Nordic Wind Farm IV", 
    facilityType: "Project Finance", 
    region: "EMEA", 
    amount: "450M", 
    currency: "EUR", 
    expectedCloseDate: "2024-06-25", 
    complexity: "Medium", 
    riskRating: "RR-2", 
    stage: "Approval", 
    riskScore: 15, 
    readinessScore: 95,
    bookingData: {
      facilityAttributes: {
        currency: "EUR",
        maturity: "2034-01-01",
        margin: "EURIBOR + 1.85%",
        amortization: "Annuity",
        baseRate: "EURIBOR"
      },
      identifiers: {
        borrowerId: "CUST-NRD-552",
        guarantorId: "Govt Backed",
        sectorCode: "NRG-WND-12",
        countryCode: "DNK"
      },
      setupInstructions: {
        feeFrequency: "Semi-Annual",
        interestPeriod: "6 Months",
        noticeDays: "5 Business Days",
        paymentDay: "Following"
      }
    }
  },
  { 
    id: "LN-9401", 
    borrower: "Apex Real Estate", 
    facilityType: "CRE", 
    region: "NAM", 
    amount: "180M", 
    currency: "USD", 
    expectedCloseDate: "2024-06-10", 
    complexity: "Low", 
    riskRating: "RR-3", 
    stage: "Booking", 
    riskScore: 35, 
    readinessScore: 88,
    bookingData: {
      facilityAttributes: {
        currency: "USD",
        maturity: "2026-06-30",
        margin: "SOFR + 2.10%",
        amortization: "Bullet",
        baseRate: "Term SOFR"
      },
      identifiers: {
        borrowerId: "CUST-APX-RE",
        guarantorId: "N/A",
        sectorCode: "RE-COM-01",
        countryCode: "USA"
      },
      setupInstructions: {
        feeFrequency: "Monthly",
        interestPeriod: "1 Month",
        noticeDays: "2 Business Days",
        paymentDay: "Following"
      }
    }
  }
];

export const MOCK_POLICY_RULES: PolicyRule[] = [
  { id: "RULE-001", code: "POL-EXEC-AUTH", description: "Signatory must have documented board authority evidence for loans > $50M.", applicability: "High-Value Corporate", severity: "Critical", domain: "Policy_Compliance", owner: "Governance Board", effectiveDate: "2024-01-01", version: "2.1" },
  { id: "RULE-002", code: "REG-REC-KEEP", description: "All versions of executed Facility Agreements must be archived with OCR metadata.", applicability: "All Deals", severity: "Major", domain: "Recordkeeping", owner: "Regulatory Affairs", effectiveDate: "2023-06-15", version: "1.0" },
  { id: "RULE-003", code: "POL-COV-MATCH", description: "Financial covenants must match system-of-record verbatim to prevent ambiguity.", applicability: "All Deals", severity: "Critical", domain: "Enforceability", owner: "Credit Risk", effectiveDate: "2024-02-01", version: "3.2" }
];

export const MOCK_READINESS_CHECKS: ReadinessCheck[] = [
  { id: "RD-1", category: "Counterparty", label: "Borrower/Guarantor ID Resolution", status: "Complete", details: "All CPs resolved to Core KYC Profile.", mapping: "Loan IQ: Customer Profile Link" },
  { id: "RD-2", category: "Facility", label: "Margin & Base Rate Validation", status: "Complete", details: "SOFR Adjusted + 250bps verified against doc.", mapping: "Loan IQ: Spread / Base Rate Index" },
  { id: "RD-3", category: "Funding", label: "Conditions Precedent (CP) Satisfied", status: "Pending", details: "Waiting for local legal counsel opinion (Italy).", mapping: "Loan IQ: Funding Stop Flag" },
  { id: "RD-4", category: "Servicing", label: "Notice Mechanics Alignment", status: "Complete", details: "5-day notice period for rollovers confirmed.", mapping: "Loan IQ: Standard Notice Rule" },
  { id: "RD-5", category: "Compliance", label: "Tax/FATCA Documentation", status: "Blocked", details: "Form W-8BEN-E missing from client pack.", mapping: "Loan IQ: Document Compliance Indicator" }
];

export const MOCK_BREAKS: BreakItem[] = [
  { id: "BRK-001", type: "Booking", rootCause: "Doc Inconsistency", description: "Repayment schedule in doc differs from credit approval.", impact: "Delayed first payment posting.", status: "Remediated", preventionStep: "Enhanced Golden Source validation vs Doc draft.", preventable: 'Controllable' },
  { id: "BRK-002", type: "Notice", rootCause: "Missing Data", description: "Incomplete contact list for agent notices.", impact: "Manual intervention required for drawdown notice.", status: "Active", preventionStep: "Mandatory 'Notice Contact' check in Readiness Gate.", preventable: 'Controllable' },
  { id: "BRK-003", type: "Interest", rootCause: "Late Amendment", description: "SOFR floor change signed but not reflected in booking setup.", impact: "Interest miscalculation on first rollover.", status: "Active", preventionStep: "Lifecycle Event Readiness Audit required for all amendments.", preventable: 'Non-Controllable' }
];

export const MOCK_LIFECYCLE: LifecycleEvent[] = [
  { id: "LCE-1", type: "Drawdown", date: "2024-06-20", status: "Upcoming" },
  { id: "LCE-2", type: "Amendment", date: "2024-08-15", status: "Upcoming" },
  { id: "LCE-3", type: "Rollover", date: "2024-07-01", status: "Upcoming" }
];

export const MOCK_DOCS: DocumentItem[] = [
  { id: "DOC-1", dealId: "LN-8842", name: "Facility Agreement", type: "Agreement", status: "Under Review", version: "v3.1", lastUpdated: "2024-05-28", requiredForFunding: true },
  { id: "DOC-2", dealId: "LN-9102", name: "Security Deed", type: "Security", status: "Draft", version: "v1.0", lastUpdated: "2024-05-29", requiredForFunding: true }
];

export const MOCK_QA_CHECKS: QACheck[] = [
  { id: "QA-1", ruleId: "RULE-001", docId: "DOC-1", outcome: "Pass", findings: "Board resolution confirmed for $250M limit." },
  { id: "QA-2", ruleId: "RULE-003", docId: "DOC-1", outcome: "Fail", findings: "Covenant wording in Section 8.2 differs from Approved Term Sheet." }
];

export const TEAM_CAPACITY = [
  { name: 'Maria R.', role: 'Senior Reviewer', wip: 4, capacity: 5, efficiency: 98 },
  { name: 'David C.', role: 'Reviewer', wip: 6, capacity: 5, efficiency: 82 },
  { name: 'Sarah J.', role: 'QA Lead', wip: 2, capacity: 8, efficiency: 95 }
];

export const MOCK_CLAUSE_RISKS: ClauseRisk[] = [
  {
    id: "CLR-001",
    section: "Section 5.2 - Events of Default",
    text: "The Borrower shall notify the Agent of any event which, in its discretion, it determines could lead to a Material Adverse Change.",
    category: "Ambiguity / Interpretation Risk",
    domain: "Operational",
    policyStatus: "Potential deviation",
    severity: "Major",
    ragStatus: "Red",
    requiredAction: "Define 'discretion' parameters or align with standard LMA language.",
    owner: "Ops Manager",
    escalationTarget: "Legal",
    comments: "Self-determination of default is high risk for agent execution.",
    status: "Open",
    isAiFlagged: true
  },
  {
    id: "CLR-002",
    section: "Section 8.2 - Financial Covenants",
    text: "The Leverage Ratio shall be calculated from time to time as determined by the Majority Lenders.",
    category: "Operational Execution Risk",
    domain: "Execution",
    policyStatus: "Requires verification",
    severity: "Critical",
    ragStatus: "Red",
    requiredAction: "Set fixed calculation dates to align with Loan IQ interest periods.",
    owner: "Fulfillment Lead",
    escalationTarget: "Credit",
    comments: "Irregular calculation periods will cause system booking breaks.",
    status: "Open",
    isAiFlagged: true
  },
  {
    id: "CLR-003",
    section: "Section 12 - Conditions Precedent",
    text: "Evidence that the Borrower has satisfied all other conditions as the Agent may reasonably request.",
    category: "Conditions Precedent Risk",
    domain: "Policy",
    policyStatus: "Requires verification",
    severity: "Minor",
    ragStatus: "Amber",
    requiredAction: "Verify if additional CP list exists in side letter.",
    owner: "Fulfillment Analyst",
    escalationTarget: "None",
    comments: "Vague CP wording delays funding readiness certifying.",
    status: "Clarified"
  },
  {
    id: "CLR-004",
    section: "Section 15.1 - Notice Period",
    text: "Each Drawdown Request must be delivered no later than 11:00 AM three Business Days prior to the proposed Drawdown Date.",
    category: "Notice & Timing Risk",
    domain: "Operational",
    policyStatus: "Appears aligned",
    severity: "Minor",
    ragStatus: "Green",
    requiredAction: "Cross-check with Loan IQ standard workflow for EMEA deals.",
    owner: "Reviewer",
    escalationTarget: "None",
    comments: "Aligned with standard policy but requires regional confirmation.",
    status: "Accepted with approval"
  },
  {
    id: "CLR-005",
    section: "Section 21.2 - Amendments",
    text: "The Agent may, at its discretion and from time to time, amend any non-material provision without Borrower consent.",
    category: "Amendment / Waiver Risk",
    domain: "Policy_Compliance",
    policyStatus: "Potential deviation",
    severity: "Major",
    ragStatus: "Amber",
    requiredAction: "Escalate to Legal for 'non-material' threshold definition.",
    owner: "Senior Reviewer",
    escalationTarget: "Legal",
    comments: "Unchecked amendment power creates downstream recordkeeping risks.",
    status: "Open",
    isAiFlagged: true
  }
];
