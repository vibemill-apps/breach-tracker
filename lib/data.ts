export interface Incident {
  id: string;
  type: 'data_breach' | 'phishing' | 'stolen_credentials' | 'compromised_account';
  title: string;
  description: string;
  date: string; // ISO string
  campus: string;
  service: string;
  dorm?: string;
  impactCount: number;
  resolved: boolean;
}

export const incidents: Incident[] = [
  {
    id: 'inc-001',
    type: 'phishing',
    title: 'Fake IT Support Email targeting .edu accounts',
    description: 'Mass phishing campaign impersonating university IT. Link leads to fake login page harvesting credentials.',
    date: '2025-03-28T09:15:00Z',
    campus: 'University of Central Florida',
    service: 'Outlook Web Access',
    dorm: 'Towers',
    impactCount: 340,
    resolved: false,
  },
  {
    id: 'inc-002',
    type: 'data_breach',
    title: 'Student Records Database Exposed',
    description: 'An unsecured Elasticsearch cluster leaked SSNs, grades, and enrollment data for 12,000 students. Database was publicly accessible for 4 days.',
    date: '2025-03-25T14:30:00Z',
    campus: 'Arizona State University',
    service: 'Student Information System',
    impactCount: 12000,
    resolved: true,
  },
  {
    id: 'inc-003',
    type: 'stolen_credentials',
    title: 'Credential stuffing attack on campus Wi-Fi portal',
    description: 'Attackers used previously leaked passwords to log into student Wi-Fi accounts. 200+ accounts compromised.',
    date: '2025-03-22T11:00:00Z',
    campus: 'University of Michigan',
    service: 'Wi-Fi Portal',
    dorm: 'Bursley',
    impactCount: 205,
    resolved: false,
  },
  {
    id: 'inc-004',
    type: 'compromised_account',
    title: 'Canvas LMS accounts hijacked via session token theft',
    description: 'Malicious browser extension stole session cookies from students using shared lab computers. Attackers posted spam in course forums.',
    date: '2025-03-20T16:45:00Z',
    campus: 'University of Texas at Austin',
    service: 'Canvas LMS',
    dorm: 'Jester Center',
    impactCount: 85,
    resolved: true,
  },
  {
    id: 'inc-005',
    type: 'phishing',
    title: 'Scholarship scam SMS campaign',
    description: 'Text messages claiming free scholarship money redirect to credential harvesters. Victims report losing access to financial aid portals.',
    date: '2025-03-18T08:00:00Z',
    campus: 'Ohio State University',
    service: 'Financial Aid Portal',
    dorm: '',
    impactCount: 560,
    resolved: false,
  },
  {
    id: 'inc-006',
    type: 'data_breach',
    title: 'Third-party tutoring app leaks student emails and passwords',
    description: 'A popular homework-help app used by students at multiple campuses suffered a SQL injection attack. Data includes plaintext passwords for 8,500 accounts.',
    date: '2025-03-15T22:10:00Z',
    campus: 'Multiple campuses',
    service: 'StudyPal App',
    dorm: '',
    impactCount: 8500,
    resolved: false,
  },
  {
    id: 'inc-007',
    type: 'stolen_credentials',
    title: 'Fraternity rush group chat leak',
    description: 'Discord server for a fraternity recruitment channel was infiltrated. Members had credentials stolen via fake verification bots.',
    date: '2025-03-12T19:30:00Z',
    campus: 'University of Florida',
    service: 'Discord',
    dorm: '',
    impactCount: 45,
    resolved: true,
  },
];

export interface StatCardData {
  label: string;
  value: number;
  unit?: string;
  trend?: 'up' | 'down' | 'neutral';
  trendLabel?: string;
  color: 'red' | 'amber' | 'emerald' | 'blue' | 'slate';
}

export function getStats(): StatCardData[] {
  const total = incidents.length;
  const unresolved = incidents.filter((i) => !i.resolved).length;
  const totalImpact = incidents.reduce((sum, i) => sum + i.impactCount, 0);
  const recentWeek = incidents.filter((i) => {
    const d = new Date(i.date);
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    return d >= weekAgo;
  }).length;

  return [
    { label: 'Total Incidents', value: total, color: 'blue', trend: 'up', trendLabel: '+2 this week' },
    { label: 'Active / Unresolved', value: unresolved, color: 'red', trend: 'up', trendLabel: 'needs attention' },
    { label: 'People Affected', value: totalImpact, unit: 'students', color: 'amber', trend: 'up', trendLabel: 'across all incidents' },
    { label: 'New This Week', value: recentWeek, color: 'emerald', trend: 'neutral', trendLabel: 'same as last week' },
  ];
}

export type FilterType = 'all' | 'data_breach' | 'phishing' | 'stolen_credentials' | 'compromised_account';
export const filterLabels: Record<FilterType, string> = {
  all: 'All Types',
  data_breach: 'Data Breach',
  phishing: 'Phishing',
  stolen_credentials: 'Stolen Credentials',
  compromised_account: 'Compromised Account',
};

export type SortField = 'date' | 'impactCount' | 'campus';
export type SortDir = 'asc' | 'desc';
// nudge
// works
// fix later
