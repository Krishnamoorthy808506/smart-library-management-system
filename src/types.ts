export type ProgrammingLanguage = 'typescript' | 'javascript' | 'python' | 'java' | 'cpp' | 'sql';

export type BookCategory = 'Computer Science' | 'Information Technology' | 'Electronics' | 'Mathematics' | 'General Science' | 'Fiction' | 'Management';

export interface Book {
  id: string;
  title: string;
  author: string;
  isbn: string;
  category: BookCategory;
  totalCopies: number;
  availableCopies: number;
  rackNumber: string;
  publishedYear: number;
  description?: string;
  coverImage?: string;
}

export interface Member {
  id: string;
  name: string;
  registerNo: string;
  email: string;
  department: string;
  phone: string;
  status: 'ACTIVE' | 'SUSPENDED';
  booksBorrowedCount: number;
  joinedDate: string;
  yearOfStudy?: string;
  batchSection?: string;
  cardNo?: string;
  maxBorrowLimit?: number;
  emergencyContact?: string;
}

export interface Transaction {
  id: string;
  bookId: string;
  bookTitle: string;
  isbn: string;
  memberId: string;
  memberName: string;
  registerNo: string;
  issueDate: string;
  dueDate: string;
  returnDate?: string;
  status: 'BORROWED' | 'RETURNED' | 'OVERDUE';
  fineAmount: number;
}

export interface LibraryStats {
  totalBooks: number;
  totalCopies: number;
  availableCopies: number;
  issuedCount: number;
  overdueCount: number;
  totalMembers: number;
  totalFineAmount: number;
  categoryBreakdown: { category: string; count: number }[];
}

export type SecuritySeverity = 'Critical' | 'High' | 'Medium' | 'Low' | 'Info';

export interface SecurityVulnerability {
  id: string;
  title: string;
  severity: SecuritySeverity;
  cwe: string;
  line?: number;
  codeSnippet?: string;
  description: string;
  recommendation: string;
  fixedCode?: string;
}

export interface CodeSmell {
  id: string;
  type: string;
  line?: number;
  message: string;
  impact: string;
  refactoredCode?: string;
}

export interface CodeMetrics {
  linesOfCode: number;
  cyclomaticComplexity: number;
  maintainabilityIndex: number; // 0 - 100
  securityScore: number; // 0 - 100
  performanceScore: number; // 0 - 100
  halsteadVolume?: number;
  cognitiveComplexity?: number;
  testCoverageEstimate?: number;
}

export interface ArchitectureNode {
  id: string;
  label: string;
  type: 'client' | 'gateway' | 'service' | 'database' | 'ai' | 'cache' | 'queue';
  description: string;
  technologies: string[];
}

export interface ArchitectureEdge {
  from: string;
  to: string;
  protocol: string;
  description: string;
}

export interface ArchitectureDiagram {
  nodes: ArchitectureNode[];
  edges: ArchitectureEdge[];
  mermaidCode: string;
  summary: string;
}

export interface AuditReport {
  id: string;
  projectName: string;
  language: ProgrammingLanguage;
  timestamp: string;
  metrics: CodeMetrics;
  vulnerabilities: SecurityVulnerability[];
  codeSmells: CodeSmell[];
  architecture: ArchitectureDiagram;
  refactoredCode: string;
  executiveSummary: string;
  vivaQuestions: {
    question: string;
    answer: string;
    category: 'Architecture' | 'Security' | 'Performance' | 'Algorithms';
  }[];
}

export interface ReadmeGenRequest {
  projectName: string;
  studentName: string;
  rollNo: string;
  department: string;
  guideName: string;
  collegeName: string;
  description: string;
  techStack: string[];
  report?: AuditReport;
}

export interface ProjectTemplate {
  id: string;
  name: string;
  language: ProgrammingLanguage;
  description: string;
  code: string;
}
