export interface CharterDepartmentSummary {
  name: string;
  acronym: string;
  slug: string;
  topic: string;
  externalCount: number;
  internalCount: number;
  totalCount: number;
}

export interface CharterServiceIndexItem {
  id: string;
  slug: string;
  title: string;
  department: string;
  departmentAcronym: string;
  departmentSlug: string;
  topic: string;
  scope: 'external' | 'internal';
  division?: string;
  classification: 'Simple' | 'Complex' | 'Highly Technical';
  transactionType: string;
  totalFee: string;
  totalProcessingTime: string;
  requirementsCount: number;
  stepsCount: number;
  pdfPage: number;
}

export interface CharterIndex {
  edition: string;
  totalDepartments: number;
  totalServices: number;
  externalCount: number;
  internalCount: number;
  departments: CharterDepartmentSummary[];
  services: CharterServiceIndexItem[];
}

export interface CharterRequirement {
  item: string;
  whereToSecure: string;
  isHeading: boolean;
}

export interface CharterStep {
  clientStep: string;
  agencyAction: string;
  fee: string;
  processingTime: string;
  personResponsible: string;
  isSection?: boolean;
}

export interface CharterServiceDetail extends CharterServiceIndexItem {
  description: string;
  officeOrDivision: string;
  transactionLabel: string;
  whoMayAvail: string;
  requirements: CharterRequirement[];
  steps: CharterStep[];
  notes: string[];
}

export interface CharterDepartmentBundle {
  departmentSlug: string;
  services: CharterServiceDetail[];
}
