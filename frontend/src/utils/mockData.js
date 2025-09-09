export const DATA_STORE = {
    users: {
        "user@university.edu": { name: "Faisal Al-Fahad", role: "User", avatar: `https://i.pravatar.cc/150?u=faisal`, email: "f.alfahad@university.sa", department: "IT Security", title: "Compliance Analyst" },
        "admin@university.edu": { name: "Dr. Noura Al-Mutairi", role: "Admin", avatar: `https://i.pravatar.cc/150?u=noura`, email: "n.almutairi@university.sa", department: "Internal Audit", title: "Chief Audit Executive" },
        "superadmin@university.edu": { name: "Prof. Abdullah Al-Saud", role: "Super Admin", avatar: `https://i.pravatar.cc/150?u=abdullah`, email: "a.alsaud@university.sa", department: "University Governance", title: "Vice-Chancellor for Compliance" },
    },
    kpis: {
        overallCompliance: 92,
        highRiskSuppliers: 14,
        avgOnboardingTime: 28,
        openRisks: 45,
        auditsInProgress: 8,
        policiesToReview: 12,
        openCAPAs: 3,
        avgCAPAClosure: '22 Days',
        overdueCAPAs: 1,
    },
    complianceTrend: [
        { name: 'Jan', Compliance: 85 }, { name: 'Feb', Compliance: 88 }, { name: 'Mar', Compliance: 87 },
        { name: 'Apr', Compliance: 90 }, { name: 'May', Compliance: 91 }, { name: 'Jun', Compliance: 92 },
    ],
    riskDistribution: [
        { name: 'IT', value: 40 }, { name: 'Financial', value: 25 }, { name: 'Operational', value: 20 },
        { name: 'Reputational', value: 15 },
    ],
    activityFeed: [
        { id: 1, user: "Faisal Al-Fahad", action: "completed a gap analysis for ISO 27001.", timestamp: "2 hours ago", avatar: `https://i.pravatar.cc/150?u=faisal` },
        { id: 2, user: "Dr. Noura Al-Mutairi", action: "assigned a new audit for the Finance department.", timestamp: "5 hours ago", avatar: `https://i.pravatar.cc/150?u=noura` },
        { id: 3, user: "System", action: "generated the Q2 GRC Performance Report.", timestamp: "1 day ago", avatar: `https://placehold.co/40x40/6366f1/ffffff?text=S` },
        { id: 4, user: "Prof. Abdullah Al-Saud", action: "approved the new 'Remote Work' policy.", timestamp: "2 days ago", avatar: `https://i.pravatar.cc/150?u=abdullah` },
    ],
    suppliers: [
        { id: 'SUP-001', name: 'Jeddah Catering Co.', service: 'Food Services', compliance: 'Compliant', riskTier: 'Low', onboardingDate: '2022-01-15', lastAssessment: '2025-07-20', assessmentScore: 95, complianceChecklist: [
            { id: 1, item: "Commercial Registration (CR)", status: "Verified", expiry: "2026-05-20" },
            { id: 2, item: "VAT Certificate", status: "Verified", expiry: "N/A" },
            { id: 3, item: "GOSI Compliance", status: "Verified", expiry: "2025-12-31" },
            { id: 4, item: "Nitaqat Level", status: "Green", expiry: "2025-10-01" },
        ]},
        { id: 'SUP-002', name: 'Riyadh Tech Solutions', service: 'IT Infrastructure', compliance: 'Pending Review', riskTier: 'High', onboardingDate: '2023-05-20', lastAssessment: '2025-06-10', assessmentScore: 72, complianceChecklist: [
            { id: 1, item: "Commercial Registration (CR)", status: "Verified", expiry: "2027-01-15" },
            { id: 2, item: "VAT Certificate", status: "Verified", expiry: "N/A" },
            { id: 3, item: "GOSI Compliance", status: "Pending", expiry: "N/A" },
            { id: 4, item: "ISO 27001 Certificate", status: "Verified", expiry: "2026-08-01" },
        ]},
        { id: 'SUP-003', name: 'Dammam Cleaning Services', service: 'Cleaning Services', compliance: 'Compliant', riskTier: 'Low', onboardingDate: '2021-08-01', lastAssessment: '2025-08-01', assessmentScore: 98, complianceChecklist: [] },
        { id: 'SUP-004', name: 'MENA Cloud Services', service: 'Cloud Hosting', compliance: 'Non-Compliant', riskTier: 'Critical', onboardingDate: '2022-11-10', lastAssessment: '2025-05-15', assessmentScore: 45, complianceChecklist: [
             { id: 1, item: "Commercial Registration (CR)", status: "Verified", expiry: "2026-02-10" },
             { id: 2, item: "SOC 2 Type II Report", status: "Missing", expiry: "N/A" },
        ]},
    ],
    isoStandards: [
        { id: 'iso-27001', name: 'ISO 27001', description: 'Information Security Management', compliance: 95, renewal: '2025-10-15', status: 'Accredited' },
        { id: 'iso-9001', name: 'ISO 9001', description: 'Quality Management', compliance: 88, renewal: '2026-02-20', status: 'Accredited' },
        { id: 'iso-14001', name: 'ISO 14001', description: 'Environmental Management', compliance: 75, renewal: '2025-08-30', status: 'Pending Audit' },
        { id: 'iso-55000', name: 'ISO 55000', description: 'Asset Management', compliance: 60, renewal: '2026-01-10', status: 'Gap Analysis Stage' },
        { id: 'iso-22301', name: 'ISO 22301', description: 'Business Continuity', compliance: 80, renewal: '2025-11-25', status: 'Accredited' },
        { id: 'iso-21001', name: 'ISO 21001', description: 'Educational Organizations', compliance: 92, renewal: '2026-04-18', status: 'Accredited' },
        { id: 'iso-30401', name: 'ISO 30401', description: 'Knowledge Management', compliance: 70, renewal: '2026-06-01', status: 'Pending Audit' },
        { id: 'iso-56001', name: 'ISO 56001', description: 'Innovation Management', compliance: 45, renewal: '2026-07-15', status: 'Planning Stage' },
    ],
    risks: [
        { id: 'R-001', title: 'Data Breach via Phishing Attack', category: 'IT', likelihood: 4, impact: 5, owner: 'Faisal Al-Fahad', status: 'Open' },
        { id: 'R-002', title: 'Misappropriation of Funds', category: 'Financial', likelihood: 2, impact: 5, owner: 'Finance Dept.', status: 'Mitigated' },
    ],
    audits: [
        { id: 'AUD-01', title: 'Q3 Financial Statement Audit', stage: 'Planning', progress: 33, assignee: 'Dr. Noura Al-Mutairi', dueDate: '2025-09-30', tasks: [
            {id: 1, text: "Define audit scope", done: true},
            {id: 2, text: "Hold kickoff meeting", done: false},
            {id: 3, text: "Request preliminary documents", done: false},
        ]},
        { id: 'AUD-02', title: 'IT Security & Network Penetration Test', stage: 'Fieldwork', progress: 60, assignee: 'Faisal Al-Fahad', dueDate: '2025-10-15', tasks: [
            {id: 1, text: "Scope network segments", done: true}, 
            {id: 2, text: "Begin vulnerability scan", done: true}, 
            {id: 3, text: "Initial penetration test", done: true},
            {id: 4, text: "Analyze scan results", done: false},
            {id: 5, text: "Conduct social engineering test", done: false},
        ]},
        { id: 'AUD-03', title: 'Admissions Process Review', stage: 'Reporting', progress: 67, assignee: 'Dr. Noura Al-Mutairi', dueDate: '2025-08-25', tasks: [
            {id: 1, text: "Finalize fieldwork", done: true},
            {id: 2, text: "Draft audit report", done: true},
            {id: 3, text: "Review draft with management", done: false},
        ]},
    ],
    policies: [
        { id: 'POL-001', title: 'Acceptable Use of IT Resources', version: '2.1', status: 'Active', owner: 'IT Department', lastUpdated: '2025-04-10', content: 'This policy outlines the acceptable use of...' },
        { id: 'POL-002', title: 'Remote Work Policy', version: '1.0', status: 'Active', owner: 'Human Resources', lastUpdated: '2025-07-01', content: 'This policy defines guidelines for...' },
    ],
    esgKpis: [
        { id: 'ESG-01', kpi: 'Carbon Footprint (tCO2e)', value: '15,450', trend: -5.2, target: '15,000' },
        { id: 'ESG-02', kpi: 'Water Usage (cubic meters)', value: '1,200,000', trend: -2.1, target: '1,150,000' },
        { id: 'ESG-03', kpi: 'Waste Diversion Rate (%)', value: '65', trend: 3.5, target: '70' },
        { id: 'ESG-04', kpi: 'Diversity & Inclusion Index', value: '8.2 / 10', trend: 0.5, target: '8.5' },
        { id: 'ESG-05', kpi: 'Sustainable Procurement (%)', value: '40', trend: 5.0, target: '50' },
        { id: 'ESG-06', kpi: 'Community Engagement (hours)', value: '2,500', trend: 10, target: '3,000' },
        { id: 'ESG-07', kpi: 'Employee Wellness Score', value: '4.2 / 5', trend: 0.2, target: '4.5' },
    ],
    integrations: [
        { id: 'INT-01', name: 'Banner Student Information System', status: 'Connected', dataUsage: 120, lastSync: '2 minutes ago', enabled: true, activity: [{x:1, y: 30}, {x:2, y:50}, {x:3, y:45}, {x:4, y:60}, {x:5, y:55}] },
        { id: 'INT-02', name: 'SAP S/4HANA Finance', status: 'Connected', dataUsage: 85, lastSync: '5 minutes ago', enabled: true, activity: [{x:1, y: 40}, {x:2, y:35}, {x:3, y:55}, {x:4, y:50}, {x:5, y:65}] },
    ],
    availableIntegrations: [
        { id: 'A-INT-01', name: 'Microsoft 365', category: 'Productivity' },
        { id: 'A-INT-02', name: 'Slack', category: 'Communication' },
        { id: 'A-INT-03', name: 'Jira', category: 'Project Management' },
        { id: 'A-INT-04', name: 'Salesforce', category: 'CRM' },
    ],
    reports: [
        { id: 'REP-001', title: 'Q2 Risk Assessment Summary', type: 'Risk', generatedBy: 'Dr. Noura Al-Mutairi', date: '2025-07-15' },
        { id: 'REP-002', title: 'ISO 27001 Compliance Report', type: 'ISO', generatedBy: 'Faisal Al-Fahad', date: '2025-07-10' },
    ],
    notifications: [
        { id: 1, message: 'New high-risk supplier "MENA Cloud Services" added.', time: '1h ago', read: false },
        { id: 2, message: 'Audit AUD-03 is due for reporting.', time: '3h ago', read: false },
    ],
    kris: [
        { id: 'KRI-01', name: 'Phishing Attempts Detected', value: 125, threshold: 100, status: 'Breached' },
        { id: 'KRI-02', name: 'Avg. Time to Patch Critical Vulnerabilities', value: '8 days', threshold: '7 days', status: 'Breached' },
    ],
    incidents: [
        { id: 'INC-2025-045', title: 'Unauthorized access to student portal', severity: 'Critical', status: 'Open', reportedBy: 'Faisal Al-Fahad', reportedAt: '2025-09-08 10:30' },
        { id: 'INC-2025-044', title: 'Email server outage', severity: 'Major', status: 'Resolved', reportedBy: 'System', reportedAt: '2025-09-07 14:00' },
    ],
    gapAnalysisData: {
        'iso-27001': [
            { id: 'A.5.1', clause: 'A.5.1', requirement: 'Policies for information security', status: 'Compliant', evidence: 'Link to policy doc', comments: 'Policy last reviewed Q2 2025.' },
            { id: 'A.6.1', clause: 'A.6.1', requirement: 'Information security roles and responsibilities', status: 'Not Compliant', evidence: '', comments: 'Roles need to be formally defined in the ISMS.' },
            { id: 'A.7.2', clause: 'A.7.2', requirement: 'Awareness training', status: 'Partial', evidence: 'Training logs', comments: 'Annual training complete, but phishing simulation is overdue.' },
        ],
        'iso-9001': [
             { id: '9001-4.1', clause: '4.1', requirement: 'Understanding the organization and its context', status: 'Compliant', evidence: 'SWOT Analysis Doc', comments: 'Reviewed annually.' },
             { id: '9001-5.2', clause: '5.2', requirement: 'Quality Policy', status: 'Compliant', evidence: 'Link to Quality Policy', comments: '' },
        ],
        'iso-22301': [
             { id: '22301-8.4.2', clause: '8.4.2', requirement: 'Business Impact Analysis (BIA)', status: 'Compliant', evidence: 'BIA Report 2025', comments: '' },
             { id: '22301-8.4.3', clause: '8.4.3', requirement: 'Business Continuity Plans', status: 'Partial', evidence: 'Departmental BCPs', comments: 'Some plans require updating post-restructure.' },
        ],
        'iso-14001': [
            { id: '14001-4.1', clause: '4.1', requirement: 'Understanding the organization and its context', status: 'Compliant', evidence: 'Context Analysis Doc', comments: '' },
            { id: '14001-6.1.2', clause: '6.1.2', requirement: 'Environmental aspects', status: 'Partial', evidence: 'Aspects Register', comments: 'Register needs update for new lab facilities.' },
            { id: '14001-8.2', clause: '8.2', requirement: 'Emergency preparedness and response', status: 'Not Compliant', evidence: '', comments: 'Emergency drill for chemical spill not conducted this year.' },
        ],
        'iso-55000': [
            { id: '55000-4.2', clause: '4.2', requirement: 'Understanding the needs and expectations of stakeholders', status: 'Compliant', evidence: 'Stakeholder Matrix', comments: '' },
            { id: '55000-6.2', clause: '6.2', requirement: 'Asset management objectives and planning to achieve them', status: 'Partial', evidence: 'Strategic Asset Management Plan (SAMP)', comments: 'Objectives for digital assets are not clearly defined.' },
        ],
        'iso-21001': [
            { id: '21001-5.1.2', clause: '5.1.2', requirement: 'Focus on learners and other beneficiaries', status: 'Compliant', evidence: 'Student Satisfaction Surveys', comments: '' },
            { id: '21001-8.3', clause: '8.3', requirement: 'Design and development of educational products and services', status: 'Partial', evidence: 'Curriculum Review Process Docs', comments: 'Feedback loop from industry partners needs to be formalized.' },
        ],
        'iso-30401': [
            { id: '30401-4.4', clause: '4.4', requirement: 'Knowledge management system', status: 'Not Compliant', evidence: '', comments: 'No centralized KMS platform exists. Knowledge is siloed in departments.' },
            { id: '30401-7.4', clause: '7.4', requirement: 'Communication', status: 'Partial', evidence: 'Internal Comms Plan', comments: 'Plan does not explicitly cover knowledge sharing initiatives.' },
        ],
        'iso-56001': [
            { id: '56001-5.1', clause: '5.1', requirement: 'Leadership and commitment', status: 'Compliant', evidence: 'Innovation Steering Committee Minutes', comments: '' },
            { id: '56001-8.3.2', clause: '8.3.2', requirement: 'Identifying opportunities', status: 'Partial', evidence: 'Idea Submission Portal Stats', comments: 'Process for evaluating and acting on submitted ideas is inconsistent.' },
        ]
    },
    teamMessages: {
        'Dr. Noura Al-Mutairi': [{ id: 1, user: 'Dr. Noura Al-Mutairi', text: 'Hi, can we discuss the Q3 audit report?', timestamp: '10:30 AM', avatar: `https://i.pravatar.cc/150?u=noura` }],
        'Faisal Al-Fahad': [{ id: 1, user: 'Faisal Al-Fahad', text: 'Sure, I have the draft ready.', timestamp: '10:32 AM', avatar: `https://i.pravatar.cc/150?u=faisal` }],
    },
    correctiveActions: [
        { id: 'CAPA-001', title: 'Define roles in ISMS', source: 'ISO 27001 Gap Analysis', status: 'Open', assignee: 'Faisal Al-Fahad', dueDate: '2025-10-15', description: 'The recent ISO 27001 gap analysis identified that roles and responsibilities are not formally documented within the Information Security Management System (ISMS).', rootCause: 'Lack of a finalized RACI matrix for information security processes.', solution: 'Develop and approve a formal RACI matrix. Update the ISMS documentation to reflect these roles. Communicate roles to all relevant personnel.' },
        { id: 'CAPA-002', title: 'Patch critical server vulnerability', source: 'KRI Breach', status: 'In Progress', assignee: 'IT Department', dueDate: '2025-09-12', description: 'The KRI for "Time to Patch Critical Vulnerabilities" was breached, averaging 8 days against a 7-day target.', rootCause: 'Patch management cycle is too slow for zero-day threats.', solution: 'Implement an emergency patch deployment protocol for critical vulnerabilities. Review and optimize the existing patch management workflow.' },
        { id: 'CAPA-003', title: 'Review MENA Cloud Services contract', source: 'Supplier Review', status: 'Open', assignee: 'Dr. Noura Al-Mutairi', dueDate: '2025-09-20', description: 'MENA Cloud Services was flagged as "Non-Compliant" during the last assessment cycle.', rootCause: 'Supplier failed to provide evidence for required security controls (SOC 2 Type II).', solution: 'Engage with the supplier to obtain the necessary compliance documentation. If unavailable, initiate a risk assessment to determine continued viability of the service or begin sourcing an alternative.' },
    ]
};