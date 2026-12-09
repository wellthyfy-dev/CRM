import type { ProgrammeAudience, Segment, TemplateKind } from '../constants';
import { TEMPLATE_KEYS } from '../constants';

// First-contact templates follow the four Word documents in public/email-temp (Arts and Science College,
// MBA Colleges, Universities, Companys), converted to plain-text emails with merge fields.

export interface SeedTemplate {
  key: string;
  name: string;
  segments: Segment[];
  kind: TemplateKind;
  subject: string;
  body: string;
  /** false = kept for history but no longer chosen automatically. */
  active?: boolean;
}

const GREETING = 'Dear {{#contactName}}{{contactName}} {{/contactName}}Sir/Madam,';
const RESPECTED =
  'Respected {{#contactName}}{{contactName}}{{/contactName}}{{^contactName}}Sir/Madam{{/contactName}},';
const CLOSING = '{{signature}}\n\n{{optOutLine}}';

export const SEED_TEMPLATES: SeedTemplate[] = [
  {
    key: TEMPLATE_KEYS.collegeGeneral,
    name: 'Arts & Science colleges',
    segments: ['arts_science'],
    kind: 'first_contact',
    subject:
      'Proposal for Campus-to-Career – Industry-Ready Skills & Employability Training for Arts and Science Students',
    body: `${RESPECTED}

Greetings from Wellthyfy Lifestyle Ventures Pvt. Ltd.

Academic knowledge provides the foundation for a career. Communication, practical business understanding and professional skills help students convert that knowledge into meaningful career opportunities.

In today's competitive employment environment, Arts and Science graduates have career opportunities across diverse sectors, including Banking and Financial Services, FMCG, Pharmaceuticals, IT & ITES, Sales and Marketing, Human Resources, Business Development, Customer Relationship Management, Education, Entrepreneurship and Administration.

To help students understand these opportunities and prepare themselves for the professional world, I propose conducting "Wellthyfy Campus to Career – Industry-Ready Skills for the Real World" at {{organisationName}}.

With over 22 years of corporate experience across reputed organisations, including Hindustan Unilever, Himalaya Wellness, Indo National (Nippo), Piramal Pharma and P&G distribution, I bring practical experience in Sales, Marketing, Business Development, Distribution Management, Customer Management and Team Leadership.

The proposed training programme will help students:
• Understand career opportunities across industries based on their academic qualifications.
• Develop professional communication, English-speaking confidence and presentation skills.
• Improve resume preparation, interview skills and group discussion performance.
• Explore career opportunities in Banking, FMCG, Pharma, IT & ITES, Sales, Marketing, HR and Business Development.
• Understand corporate culture, workplace expectations and professional behaviour.
• Develop teamwork, leadership, problem-solving and decision-making skills.
• Gain practical exposure to business operations, customer handling and sales activities.
• Understand entrepreneurship, self-employment and emerging career opportunities.
• Use digital productivity tools and AI applications for professional development.

The training will be designed for students from different departments, with practical examples, interactive activities, real-world business situations and career-oriented exercises rather than conventional classroom lectures.

We can offer career awareness sessions, one-day employability workshops, multi-day professional development programmes and structured training engagements, customised according to the institution's requirements and student strength.

I would welcome an opportunity to meet with you and discuss how this initiative can complement your institution's placement activities and contribute to the overall career development of its students.

Thank you for your valuable time and consideration. I look forward to the opportunity to associate with your esteemed institution.

${CLOSING}`,
  },
  {
    key: TEMPLATE_KEYS.collegeMba,
    name: 'MBA / Commerce colleges',
    segments: ['mba_commerce'],
    kind: 'first_contact',
    subject: 'Proposal for Industry-Oriented Management Training for MBA Students | {{organisationName}}',
    body: `${RESPECTED}

Greetings from Wellthyfy Lifestyle Ventures Pvt. Ltd.

Management education becomes more powerful when classroom concepts meet real business challenges.

MBA students learn marketing, finance, human resources, operations and strategy. However, succeeding in the corporate world also requires commercial judgement, customer understanding, communication, negotiation, execution and the ability to lead people.

With over 22 years of hands-on corporate experience in Sales, Marketing, Distribution Management and Business Leadership, I propose partnering with {{organisationName}} to deliver practical, industry-oriented training programs for MBA students.

My professional journey across Hindustan Unilever, Himalaya Wellness, Indo National (Nippo), Piramal Pharma and P&G distribution has provided exposure to business planning, market development, distribution strategy, team management, performance improvement and customer-oriented execution.

Through Wellthyfy Campus to Career, we can offer customized programs such as:
• Sales & Business Development Excellence: Understanding revenue generation, customer acquisition and commercial growth.
• Marketing Strategy in Practice: Connecting marketing concepts with market realities, channels, customers and competition.
• Negotiation & Influencing Skills: Developing confidence in business discussions and stakeholder management.
• Communication & Executive Presentations: Presenting ideas clearly, professionally and persuasively.
• Corporate Readiness & Interview Preparation: Preparing students for management trainee and other entry-level management opportunities.
• Leadership & Team Performance: Building ownership, accountability, decision-making and team effectiveness.
• AI & Digital Productivity for Managers: Exploring practical ways to improve research, analysis, communication and workplace productivity.

The sessions can incorporate industry scenarios, business cases, role-plays, simulations and problem-solving exercises. Programs can be delivered as guest sessions, one-day management workshops, multi-day modules or longer-term training engagements.

My objective is to complement academic learning with practical managerial perspectives and help students understand what effective business performance looks like beyond the classroom.

I would appreciate an opportunity to meet with you and explore a customized training partnership that supports your students' professional development and corporate readiness.

Thank you for your time and consideration.

${CLOSING}`,
  },
  {
    key: TEMPLATE_KEYS.collegeUniversity,
    name: 'Universities, engineering & other colleges',
    segments: ['engineering', 'other_college'],
    kind: 'first_contact',
    subject:
      'Proposal for Career Development, Employability & Industry-Readiness Training | {{organisationName}}',
    body: `${RESPECTED}

Greetings from Wellthyfy Lifestyle Ventures Pvt. Ltd.

I am writing to explore an opportunity to collaborate with {{organisationName}} on a structured Career Development, Employability and Industry-Readiness Training Initiative for students across Arts, Science, Engineering, Management and other disciplines.

As the employment landscape evolves, students need to complement their academic qualifications with practical career awareness, communication, professional effectiveness, business understanding and the ability to adapt to changing workplace expectations.

Through Wellthyfy Campus to Career – Industry-Ready Skills for the Real World, we aim to bridge the gap between academic learning and workplace expectations through practical, customized and industry-informed training.

I bring over 22 years of corporate experience across Hindustan Unilever, Himalaya Wellness, Indo National (Nippo), Piramal Pharma and P&G distribution, with experience in sales and marketing leadership, business development, distribution management, team development and performance improvement.

Our proposed training framework can support students through the following focus areas:
• Career Discovery & Planning: Understanding career pathways across industries and disciplines.
• Employability & Corporate Readiness: Resume preparation, interviews, professional behaviour and recruitment readiness.
• Communication & Presentation Skills: Developing clear, confident and effective professional communication.
• Business & Industry Awareness: Understanding customers, markets, revenue generation and cross-industry career opportunities.
• Leadership & Entrepreneurship: Strengthening teamwork, decision-making, ownership and entrepreneurial thinking.
• Digital & AI Productivity: Exploring practical applications of modern tools in learning and professional work.

The initiative can be adapted to individual departments, selected student cohorts or institution-wide programs. Delivery formats may include expert lectures, one-day workshops, multi-day training programs, structured skill-development modules and longer-term training engagements, subject to the institution's requirements and approval.

Our methodology emphasizes practical learning through industry examples, case studies, role-plays, group activities and student assessments. We would be pleased to discuss measurable learning outcomes and a suitable delivery model aligned with your institution's priorities.

I request an opportunity to present the proposal and explore how Wellthyfy can contribute to your student-development and employability initiatives.

Thank you for your valuable time and consideration. I look forward to the opportunity to collaborate with your esteemed institution.

${CLOSING}`,
  },
  {
    key: TEMPLATE_KEYS.companySales,
    name: 'Companies — corporate wellness partnership',
    segments: ['fmcg', 'otc', 'pharma', 'startup_b2b', 'other_company'],
    kind: 'first_contact',
    subject:
      'Corporate Wellness Partnership – Complimentary One-Day Employee Wellness Camp | {{organisationName}}',
    body: `${GREETING}

Greetings from Wellthyfy Lifestyle Ventures Pvt. Ltd., Puducherry!

In today's demanding corporate environment, employee well-being is essential for building a healthy, motivated and productive workforce.

At Wellthyfy, we believe employee wellness should go beyond physical fitness. Our integrated approach focuses on Physical Wellness, Mental & Emotional Well-being, Financial Wellness and Personal Development.

We are pleased to introduce our Corporate Wellness & Employee Development Partnership Programme, offering customised wellness and development solutions for the employees of {{organisationName}}.

Our Corporate Services

1. Physical Health & Wellness
• Yoga, Nutrition & Lifestyle Management
• Homoeopathy, Siddha, Ayurveda & Naturopathy
• Physiotherapy, Reflexology & Alternative Therapies
• Health Awareness & Wellness Camps

2. Mental & Emotional Wellness
• Psychological Counselling
• Stress Management & Mindfulness
• Emotional Wellness & Work-Life Balance
• Meditation & Relaxation Sessions

3. Financial Wellness
• Personal Finance & Money Management
• Financial Literacy & Investment Awareness
• Savings, Budgeting & Financial Planning Education

4. Employee Development
• Communication & Leadership Skills
• Motivation & Team Building
• Sales, Marketing & Professional Development

A Complimentary Initiative for Your Organisation
As an introductory initiative, we are delighted to offer a ONE-DAY COMPLIMENTARY EMPLOYEE WELLNESS AWARENESS CAMP for up to 50 employees, including wellness awareness sessions, professional interaction and complimentary consultations, at absolutely no cost to your organisation.

Our programmes are conducted by appropriately qualified and experienced therapists, healthcare professionals, trainers and coaches.

Organisations interested in continuing the initiative can partner with Wellthyfy for regular weekly, monthly or annual programmes at mutually agreed, affordable professional fees.

We would appreciate an opportunity to meet your HR or management team to discuss your requirements and explore a mutually beneficial association.

Thank you for your time and consideration. We look forward to contributing towards a healthier and happier workplace.

Warm regards,
Team Wellthyfy
Wellthyfy Lifestyle Ventures Pvt. Ltd.
Mobile: 97519 45999
Email: info@wellthyfy.in
Website: www.wellthyfy.in
Office: No. 34, First Floor, Kasthuribai Nagar, Vazhudhavur Road, Puducherry – 605009.
Empowering Wellness, Wealthiness & Happiness

{{optOutLine}}`,
  },
  {
    key: TEMPLATE_KEYS.companyStartup,
    name: 'Company — Startup / B2B / Services (retired: companies now use the wellness template)',
    segments: [],
    kind: 'first_contact',
    active: false,
    subject: 'Customised Sales & Business Development Training | {{organisationName}}',
    body: `${GREETING}

Greetings from Wellthyfy Lifestyle Ventures.

I would like to explore a practical training programme for {{organisationName}} focused on building sales and business-development capability. {{#trainingNeed}}Based on the potential focus area — {{trainingNeed}} — possible{{/trainingNeed}}{{^trainingNeed}}Possible{{/trainingNeed}} topics include customer discovery, value proposition, lead qualification, consultative selling, follow-up discipline, negotiation and team leadership.{{#programmeName}} A suitable programme would be "{{programmeName}}".{{/programmeName}}

The programme can be tailored to your product, target customers and team maturity, and delivered as a one-day workshop, multi-day programme or contract-based engagement{{#durationFormat}} ({{durationFormat}}){{/durationFormat}}.

{{#personalisationNote}}A relevant point for your organisation: {{personalisationNote}}

{{/personalisationNote}}Would you be open to a brief discussion about your priorities?

${CLOSING}`,
  },
  {
    key: TEMPLATE_KEYS.followUp1,
    name: 'Follow-up 1 — polite reminder',
    segments: [],
    kind: 'follow_up_1',
    subject: 'Re: {{organisationName}} — training proposal',
    body: `${GREETING}

I hope you are doing well. I am following up on my earlier email about a customised training programme for {{organisationName}}{{#programmeName}} ("{{programmeName}}"){{/programmeName}}.

I understand you have many priorities. If this is of interest, I would be glad to have a short call at a time convenient to you, or simply share a detailed proposal by email.

${CLOSING}`,
  },
  {
    key: TEMPLATE_KEYS.followUp2,
    name: 'Follow-up 2 — final check-in',
    segments: [],
    kind: 'follow_up_2',
    subject: 'Re: {{organisationName}} — training proposal',
    body: `${GREETING}

I wanted to check in one last time regarding a training programme for {{organisationName}}. If the timing is not right, no problem at all — I will not follow up further on this.

Should training become a priority later, I would be happy to help.

${CLOSING}`,
  },
];

export interface SeedProgramme {
  name: string;
  audience: ProgrammeAudience;
  segments: Segment[];
  modules: string[];
  durationOptions: string[];
  indicativeFeeMin: number;
  indicativeFeeMax: number;
}

export const SEED_PROGRAMMES: SeedProgramme[] = [
  {
    name: 'SAMPLE – edit me: Campus to Career – Employability & Communication Skills',
    audience: 'college',
    segments: ['arts_science', 'engineering', 'other_college'],
    modules: [
      'Communication and presentation skills',
      'Interview readiness',
      'Campus-to-corporate transition',
      'Career opportunities across industries',
    ],
    durationOptions: ['One-hour guest session', 'Half-day workshop', 'Full-day workshop'],
    indicativeFeeMin: 10000,
    indicativeFeeMax: 40000,
  },
  {
    name: 'SAMPLE – edit me: Sales, Marketing & Business Readiness for MBA Students',
    audience: 'college',
    segments: ['mba_commerce'],
    modules: ['Sales careers', 'Customer understanding', 'Negotiation', 'Channel management', 'Leadership'],
    durationOptions: ['Half-day', 'Full-day', 'Multi-day programme'],
    indicativeFeeMin: 15000,
    indicativeFeeMax: 60000,
  },
  {
    name: 'SAMPLE – edit me: Frontline Sales Effectiveness & Distribution Management',
    audience: 'company',
    segments: ['fmcg', 'otc'],
    modules: [
      'Frontline sales effectiveness',
      'Territory and beat planning',
      'Distributor management',
      'Sales coaching',
    ],
    durationOptions: ['One-day workshop', 'Multi-day intervention', 'Contract-based engagement'],
    indicativeFeeMin: 50000,
    indicativeFeeMax: 200000,
  },
  {
    name: 'SAMPLE – edit me: Field-Force Effectiveness for Pharma Teams',
    audience: 'company',
    segments: ['pharma'],
    modules: ['Doctor/customer engagement', 'Field coaching', 'Territory planning', 'Execution discipline'],
    durationOptions: ['One-day workshop', 'Multi-day intervention'],
    indicativeFeeMin: 50000,
    indicativeFeeMax: 200000,
  },
  {
    name: 'SAMPLE – edit me: Sales Fundamentals & Business Development for Startups',
    audience: 'company',
    segments: ['startup_b2b', 'other_company'],
    modules: ['Customer discovery', 'Lead qualification', 'Consultative selling', 'Follow-up discipline'],
    durationOptions: ['One-day workshop', 'Multi-day programme'],
    indicativeFeeMin: 30000,
    indicativeFeeMax: 120000,
  },
];
