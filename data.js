const STAGES = [
  { id: 'all',          label: 'All Stages' },
  { id: 'arrest',       label: 'Arrest & Entry' },
  { id: 'arraignment',  label: 'Arraignment' },
  { id: 'pretrial',     label: 'Pretrial & Bail' },
  { id: 'misdemeanor',  label: 'Misdemeanor Track' },
  { id: 'felony',       label: 'Felony Track' },
];

const TYPE_META = {
  law_enforcement:  { color: '#c2cedd', textColor: '#2a3d5a', label: 'Law Enforcement' },
  prosecution:      { color: '#e8a8a8', textColor: '#6b2020', label: 'Prosecution' },
  defense:          { color: '#a8cdb8', textColor: '#1e4d30', label: 'Defense' },
  court:            { color: '#c0aed8', textColor: '#3a1e6b', label: 'Court' },
  custody:          { color: '#dfc0a0', textColor: '#6b3a10', label: 'Custody' },
  pretrial_services:{ color: '#a0cdd0', textColor: '#1a5060', label: 'Pretrial Services' },
  post_sentencing:  { color: '#c8b898', textColor: '#4a3510', label: 'Post-Sentencing' },
};

// x, y are center positions in the 1300×720 viewBox
const NODES = [

  // ── LAW ENFORCEMENT ────────────────────────────────────────────────────────
  {
    id: 'nypd',
    label: 'NYPD &\nArresting\nAgencies',
    shortLabel: 'Arresting Agencies',
    type: 'law_enforcement',
    stages: ['arrest'],
    x: 95, y: 320, r: 44,
    description: 'Police and arresting agencies are the entry point into the criminal legal system.',
    details: `The police or arresting agency initiates most criminal cases. In NYC, arresting agencies include:\n\n• New York City Police Department (NYPD)\n• MTA Police Department\n• Port Authority Police Department\n• NYC Parks Enforcement Patrol\n• New York State Police\n\nThe agency conducts arrests, issues summonses or desk appearance tickets, gathers preliminary evidence, creates arrest paperwork, and establishes the factual basis for the criminal complaint.\n\nAt this stage, guilt has not been determined. The system is formally creating and processing an accusation.`,
    links: [
      { label: 'NYPD', url: 'https://www.nyc.gov/site/nypd/index.page' },
    ],
  },

  // ── PROSECUTION ────────────────────────────────────────────────────────────
  {
    id: 'manhattan_da',
    label: 'Manhattan\nDA',
    shortLabel: 'Manhattan DA',
    type: 'prosecution',
    stages: ['arraignment', 'pretrial', 'misdemeanor', 'grandjury', 'supremecourt', 'sentencing'],
    x: 270, y: 105, r: 30,
    description: 'Prosecutes criminal cases in New York County (Manhattan).',
    details: `The New York County District Attorney's Office represents "the People" in criminal prosecutions in Manhattan.\n\nThe DA's office:\n• Decides which charges to pursue\n• Files criminal complaints\n• Prosecutes cases in NYC Criminal Court (misdemeanors) and NY Supreme Court (felonies)\n• Presents evidence to the grand jury\n• Negotiates plea agreements\n• Argues for or against release conditions at bail hearings\n\nThe DA is not part of the court. The DA appears before the court as one side in the adversarial process.`,
    links: [{ label: 'Manhattan DA', url: 'https://manhattanda.org' }],
  },
  {
    id: 'kings_da',
    label: 'Brooklyn\nDA',
    shortLabel: 'Brooklyn DA',
    type: 'prosecution',
    stages: ['arraignment', 'pretrial', 'misdemeanor', 'grandjury', 'supremecourt', 'sentencing'],
    x: 365, y: 105, r: 30,
    description: 'Prosecutes criminal cases in Kings County (Brooklyn).',
    details: `The Kings County District Attorney's Office represents "the People" in criminal prosecutions in Brooklyn.\n\nResponsibilities include filing charges, prosecuting cases, presenting evidence to grand juries, negotiating pleas, and arguing at sentencing.`,
    links: [{ label: 'Brooklyn DA', url: 'https://brooklynda.org' }],
  },
  {
    id: 'queens_da',
    label: 'Queens\nDA',
    shortLabel: 'Queens DA',
    type: 'prosecution',
    stages: ['arraignment', 'pretrial', 'misdemeanor', 'grandjury', 'supremecourt', 'sentencing'],
    x: 455, y: 105, r: 30,
    description: 'Prosecutes criminal cases in Queens County.',
    details: `The Queens County District Attorney's Office represents "the People" in criminal prosecutions in Queens.`,
    links: [{ label: 'Queens DA', url: 'https://queensda.org' }],
  },
  {
    id: 'bronx_da',
    label: 'Bronx\nDA',
    shortLabel: 'Bronx DA',
    type: 'prosecution',
    stages: ['arraignment', 'pretrial', 'misdemeanor', 'grandjury', 'supremecourt', 'sentencing'],
    x: 545, y: 105, r: 30,
    description: 'Prosecutes criminal cases in Bronx County.',
    details: `The Bronx County District Attorney's Office represents "the People" in criminal prosecutions in the Bronx.`,
    links: [{ label: 'Bronx DA', url: 'https://bronxda.nyc.gov' }],
  },
  {
    id: 'richmond_da',
    label: 'Staten\nIsland\nDA',
    shortLabel: 'Staten Island DA',
    type: 'prosecution',
    stages: ['arraignment', 'pretrial', 'misdemeanor', 'grandjury', 'supremecourt', 'sentencing'],
    x: 635, y: 105, r: 30,
    description: 'Prosecutes criminal cases in Richmond County (Staten Island).',
    details: `The Richmond County District Attorney's Office represents "the People" in criminal prosecutions on Staten Island.`,
    links: [{ label: 'Staten Island DA', url: 'https://www.rcda.nyc.gov' }],
  },

  // ── COURTS ─────────────────────────────────────────────────────────────────
  {
    id: 'criminal_court',
    label: 'NYC\nCriminal\nCourt',
    shortLabel: 'NYC Criminal Court',
    type: 'court',
    stages: ['arraignment', 'pretrial', 'misdemeanor'],
    x: 440, y: 320, r: 52,
    description: 'The entry point for all criminal cases. Handles misdemeanors fully and routes felonies onward.',
    details: `NYC Criminal Court is the front door of the criminal legal system for most cases.\n\nThe court handles:\n• Arraignments for all criminal charges, including felonies\n• All misdemeanor cases from arraignment through trial or plea\n• Violations and summonses\n• Felony preliminary hearings before cases move to Supreme Court\n\nAt arraignment, the judge reads the charges, sets release conditions (bail, remand, or supervised release), and schedules next steps.\n\nNYC Criminal Court sits in all five boroughs:\n• Manhattan: 100 Centre Street\n• Brooklyn: 120 Schermerhorn Street\n• Queens: 125-01 Queens Boulevard\n• Bronx: 215 East 161st Street\n• Staten Island: 67 Targee Street\n\nMost misdemeanor cases resolve entirely within Criminal Court through plea, dismissal, or trial. Felony cases pass through Criminal Court before moving to Supreme Court Criminal Term.`,
    links: [
      { label: 'NYC Criminal Court', url: 'https://www.nycourts.gov/new-york-city-criminal-court' },
      { label: 'Basic Steps in a Criminal Case', url: 'https://www.nycourts.gov/help/criminal/basic-steps-criminal-case' },
    ],
  },
  {
    id: 'grand_jury',
    label: 'Grand Jury',
    shortLabel: 'Grand Jury',
    type: 'court',
    stages: ['grandjury', 'felony'],
    x: 810, y: 450, r: 38,
    description: 'A body of citizens that reviews felony evidence and decides whether to indict.',
    details: `The grand jury is a procedural body used in most felony prosecutions.\n\nThe District Attorney presents evidence to the grand jury in secret proceedings. The defendant is not present and is not represented.\n\nIf at least 12 grand jurors find sufficient evidence, they vote to indict — formally charging the defendant with a felony.\n\nPossible outcomes:\n• Indictment → case moves to Supreme Court Criminal Term\n• Reduction → charges lowered to misdemeanor level; case stays in Criminal Court\n• Dismissal → charges dropped\n\nThe grand jury does not determine guilt. It determines only whether there is probable cause to proceed to trial.`,
    links: [{ label: 'Grand Jury Information', url: 'https://www.nycourts.gov/courthelp/criminal/grandJury.shtml' }],
  },
  {
    id: 'supreme_court',
    label: 'NY\nSupreme Court\nCriminal Term',
    shortLabel: 'Supreme Court Criminal Term',
    type: 'court',
    stages: ['supremecourt', 'felony', 'sentencing'],
    x: 990, y: 295, r: 54,
    description: 'Handles all felony prosecutions in NYC. Despite the name, it is a trial court — not the highest court in New York.',
    details: `New York Supreme Court, Criminal Term is the felony trial court in New York City.\n\nDespite the name, "Supreme Court" in New York refers to the main trial court — not the highest court. The highest court is the Court of Appeals.\n\nSupreme Court Criminal Term handles:\n• Felony arraignments after indictment\n• Pretrial hearings and motions\n• Felony plea negotiations\n• Felony trials\n• Felony sentencing\n\nThe court sits in all five boroughs:\n• Manhattan (New York County): 100 Centre Street\n• Brooklyn (Kings County): 320 Jay Street\n• Queens: 125-01 Queens Boulevard\n• Bronx: 851 Grand Concourse\n• Staten Island: 18 Richmond Terrace`,
    links: [
      { label: 'NYC Supreme Court', url: 'https://www.nycourts.gov/courts/cts-NYC-Supreme.shtml' },
    ],
  },

  // ── DEFENSE ────────────────────────────────────────────────────────────────
  {
    id: 'legal_aid',
    label: 'Legal Aid\nSociety',
    shortLabel: 'Legal Aid',
    type: 'defense',
    stages: ['arraignment', 'pretrial', 'misdemeanor', 'grandjury', 'supremecourt', 'sentencing'],
    x: 270, y: 550, r: 30,
    description: 'The largest public defender organization in NYC, providing free criminal defense citywide.',
    details: `The Legal Aid Society is the largest provider of free criminal defense in New York City, operating in all five boroughs.\n\nIt represents people who cannot afford an attorney and are charged with criminal offenses — from misdemeanors in Criminal Court through felony trials in Supreme Court.\n\nLegal Aid also operates specialized units for appeals, immigration consequences, and civil legal matters affecting people involved in the criminal legal system.`,
    links: [{ label: 'Legal Aid Society', url: 'https://legalaidnyc.org' }],
  },
  {
    id: 'bronx_defenders',
    label: 'Bronx\nDefenders',
    shortLabel: 'Bronx Defenders',
    type: 'defense',
    stages: ['arraignment', 'pretrial', 'misdemeanor', 'grandjury', 'supremecourt', 'sentencing'],
    x: 365, y: 550, r: 30,
    description: 'A holistic public defender organization based in the Bronx.',
    details: `The Bronx Defenders provides free criminal defense to people charged with crimes in the Bronx.\n\nKnown for a holistic defense model that addresses not just the criminal charges but also the civil legal issues — housing, immigration, family law — that often arise alongside criminal cases.`,
    links: [{ label: 'Bronx Defenders', url: 'https://www.bronxdefenders.org' }],
  },
  {
    id: 'brooklyn_defender',
    label: 'Brooklyn\nDefender\nServices',
    shortLabel: 'Brooklyn Defender Services',
    type: 'defense',
    stages: ['arraignment', 'pretrial', 'misdemeanor', 'grandjury', 'supremecourt', 'sentencing'],
    x: 455, y: 550, r: 30,
    description: 'A public defender organization providing holistic defense in Brooklyn.',
    details: `Brooklyn Defender Services provides free criminal defense to people charged with crimes in Brooklyn (Kings County).\n\nUses a holistic model addressing the full range of legal and social issues that accompany criminal charges.`,
    links: [{ label: 'Brooklyn Defender Services', url: 'https://www.bds.org' }],
  },
  {
    id: 'queens_defenders',
    label: 'Queens\nDefenders',
    shortLabel: 'Queens Defenders',
    type: 'defense',
    stages: ['arraignment', 'pretrial', 'misdemeanor', 'grandjury', 'supremecourt', 'sentencing'],
    x: 545, y: 550, r: 30,
    description: 'Provides free criminal defense in Queens County.',
    details: `Queens Defenders provides free criminal defense representation to people charged with crimes in Queens County.`,
    links: [{ label: 'Queens Defenders', url: 'https://queensdefenders.org' }],
  },
  {
    id: 'assigned_counsel',
    label: 'Assigned\nCounsel\nPlan',
    shortLabel: 'Assigned Counsel Plan',
    type: 'defense',
    stages: ['arraignment', 'pretrial', 'misdemeanor', 'grandjury', 'supremecourt', 'sentencing'],
    x: 635, y: 550, r: 30,
    description: 'Assigns private attorneys to defendants when institutional public defenders have a conflict of interest.',
    details: `The NYC Assigned Counsel Plan — often called the 18-B Plan — assigns private attorneys to people who cannot afford counsel and cannot be served by institutional defenders due to conflicts of interest.\n\n18-B attorneys are private lawyers who take assigned criminal cases at a fixed rate and appear in all five boroughs.\n\nThis typically applies when Legal Aid or another public defender already represents a co-defendant in the same case, creating a conflict that prevents them from representing both.`,
    links: [{ label: 'Assigned Counsel Plan', url: 'https://www.nyc.gov/site/acp/about/about-assigned-counsel-plan.page' }],
  },

  // ── CUSTODY & PRETRIAL SERVICES ────────────────────────────────────────────
  {
    id: 'doc',
    label: 'NYC Dept of\nCorrection',
    shortLabel: 'Dept of Correction',
    type: 'custody',
    stages: ['pretrial', 'sentencing'],
    x: 720, y: 290, r: 40,
    description: 'Operates NYC jails, including Rikers Island, for people detained before trial or serving city sentences.',
    details: `The New York City Department of Correction (DOC) operates the city jail system.\n\nIf a judge remands a defendant or sets bail the defendant cannot pay, the defendant is held in DOC custody — primarily at Rikers Island, or in borough-based facilities.\n\nDOC does not determine guilt or set release conditions. Those decisions belong to the court. DOC carries out the physical detention.\n\nDOC also holds people serving sentences of one year or less — typically those convicted of misdemeanors or receiving shorter felony sentences.`,
    links: [{ label: 'NYC DOC', url: 'https://www.nyc.gov/site/doc/index.page' }],
  },
  {
    id: 'supervised_release',
    label: 'Supervised\nRelease\nProgram',
    shortLabel: 'Supervised Release',
    type: 'pretrial_services',
    stages: ['pretrial'],
    waypoint: true,
    x: 650, y: 455, r: 40,
    description: 'Monitors defendants released from custody while their case is pending, as an alternative to cash bail.',
    details: `The NYC Supervised Release Program provides an alternative to cash bail for people who might otherwise be detained pretrial.\n\nWhen a judge orders supervised release, the defendant is released from custody under conditions such as:\n• Regular check-ins with a case manager\n• Court date reminders\n• Referrals to services (housing, mental health, substance use)\n\nThe program does not determine guilt. It monitors compliance and reports back to the court. Supervised release is designed to ensure appearance at future court dates while allowing defendants to remain in their communities.`,
    links: [{ label: 'NYC Supervised Release', url: 'https://criminaljustice.cityofnewyork.us/programs/supervised-release/' }],
  },

  // ── POST-SENTENCING ────────────────────────────────────────────────────────
  {
    id: 'probation',
    label: 'NYC Dept\nof Probation',
    shortLabel: 'Dept of Probation',
    type: 'post_sentencing',
    stages: ['sentencing'],
    x: 870, y: 660, r: 40,
    description: 'Supervises people sentenced to probation after conviction in Criminal Court or Supreme Court.',
    details: `The New York City Department of Probation supervises people sentenced to probation following conviction — either as an alternative to incarceration or alongside a jail or prison sentence.\n\nProbation conditions may include:\n• Regular reporting to a probation officer\n• Drug testing\n• Community service\n• Restrictions on travel or associations\n• Participation in programs\n\nProbation is served in the community. Violations can result in a return to court and potential incarceration.`,
    links: [{ label: 'NYC Dept of Probation', url: 'https://www.nyc.gov/site/prob/index.page' }],
  },
  {
    id: 'doccs',
    label: 'NYS Dept of\nCorrections &\nCommunity\nSupervision',
    shortLabel: 'DOCCS',
    type: 'post_sentencing',
    stages: ['sentencing'],
    x: 1120, y: 660, r: 46,
    description: 'Operates New York State prisons and supervises people on parole following state felony sentences.',
    details: `The New York State Department of Corrections and Community Supervision (DOCCS) operates state prisons and supervises people released on parole.\n\nPeople convicted of felonies and sentenced to more than one year of incarceration typically serve their sentences in state prison under DOCCS — not in NYC jails.\n\nDOCCS also supervises people released from state prison on parole, with conditions similar to probation.\n\nThe distinction between city jail (DOC) and state prison (DOCCS) turns on sentence length:\n• 1 year or less → NYC DOC (city jail)\n• More than 1 year → DOCCS (state prison)`,
    links: [{ label: 'NYS DOCCS', url: 'https://doccs.ny.gov' }],
  },
];

const EDGES = [
  // Entry
  {
    source: 'nypd', target: 'criminal_court',
    label: 'arrest & complaint', style: 'primary', curve: 0,
    description: 'The arresting agency delivers the case to court. A criminal complaint is filed, formally beginning the prosecution. This is the defendant\'s entry into the criminal legal system.',
  },

  // DA offices → Criminal Court
  { source: 'manhattan_da',     target: 'criminal_court', label: '', style: 'secondary', curve: 20  },
  { source: 'kings_da',         target: 'criminal_court', label: '', style: 'secondary', curve: 10  },
  { source: 'queens_da',        target: 'criminal_court', label: '', style: 'secondary', curve: 0   },
  { source: 'bronx_da',         target: 'criminal_court', label: '', style: 'secondary', curve: -10 },
  { source: 'richmond_da',      target: 'criminal_court', label: '', style: 'secondary', curve: -20 },

  // Defense → Criminal Court
  { source: 'legal_aid',        target: 'criminal_court', label: '', style: 'secondary', curve: -20 },
  { source: 'bronx_defenders',  target: 'criminal_court', label: '', style: 'secondary', curve: -10 },
  { source: 'brooklyn_defender', target: 'criminal_court', label: '', style: 'secondary', curve: 0  },
  { source: 'queens_defenders',  target: 'criminal_court', label: '', style: 'secondary', curve: 10 },
  { source: 'assigned_counsel',  target: 'criminal_court', label: '', style: 'secondary', curve: 20 },

  // Criminal Court → custody
  {
    source: 'criminal_court', target: 'doc',
    label: 'remand or bail unmet', style: 'dashed', curve: -25,
    description: 'If the judge orders remand (no bail) or sets bail the defendant cannot pay, they are taken into NYC Department of Correction custody — typically at Rikers Island — until their next court date.',
  },

  // Felony track
  {
    source: 'criminal_court', target: 'grand_jury',
    label: 'felony cases', style: 'primary', curve: -50,
    description: 'Felony charges not resolved in Criminal Court are referred to a grand jury. The DA presents evidence in a closed proceeding; if 12 grand jurors find probable cause, they vote to indict, formally charging the defendant with a felony.',
  },
  {
    source: 'grand_jury', target: 'supreme_court',
    label: 'if indicted', style: 'primary', curve: -20,
    description: 'An indictment transfers the case from Criminal Court jurisdiction to Supreme Court Criminal Term, where the defendant is re-arraigned and the felony case proceeds toward trial or a plea.',
  },

  // Supreme Court → sentencing
  {
    source: 'supreme_court', target: 'probation',
    label: 'felony probation', style: 'secondary', curve: 0,
    description: 'After a felony conviction, a judge may sentence the defendant to probation — supervised community release — rather than or in addition to incarceration. NYC\'s Department of Probation oversees compliance.',
  },
  {
    source: 'supreme_court', target: 'doccs',
    label: 'state prison', style: 'secondary', curve: 30,
    description: 'Felony sentences of more than one year result in a state prison term served under DOCCS. After release, the defendant may be supervised on parole by DOCCS as well.',
  },

  // Criminal Court → sentencing (misdemeanor) — SR waypoint sits on this line
  {
    source: 'criminal_court', target: 'probation',
    label: 'misdemeanor probation', style: 'dashed', curve: -70,
    description: 'Defendants convicted of misdemeanors may be sentenced to probation in Criminal Court, allowing them to remain in the community under supervision rather than serving jail time. The Supervised Release Program (shown on this line) is an alternative to pretrial detention while the case is pending.',
  },
];
