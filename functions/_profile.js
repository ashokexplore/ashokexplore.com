// Facts the chat assistant may use. Everything here is already public on ashokexplore.com
// or in Ashok's public GitHub repositories. Keep private details (phone, salary, visa,
// relocation plans, employer-internal information) out of this file.
export const PROFILE = `
# Ashok Kumar Venkatesan (goes by Ashok)

Role: Application Solution Architect, cloud, data and AI modernization. Current job title: Software Solution Architect at CVS Health (since March 2019).
Location: Phoenix, Arizona, USA.
Experience: 21+ years in technology (since 2005): about 15+ years hands-on IBM i (AS/400) engineering and about a decade of cloud, real-time streaming and AI architecture.
Industries: healthcare / pharmacy benefit management (PBM) (Express Scripts, CVS Health), life insurance (Tata AIG, now Tata AIA), telecom (Sprint/Embarq, Telecom NZ), retail (DFS), consumer goods (AB InBev).
Working style: individual-contributor technical leader. He designs AND personally builds platform-level solutions, not just the roadmap. Sets architecture direction and design standards for 20+ engineers across 8 scrum teams through technical authority and mentoring, with no direct reports. Founded and runs an architecture community of practice (20+ engineers). Technical voice in architecture review boards. Partners with business stakeholders to turn goals into platform roadmaps.
Headline on his site: "Modernizing legacy. Building AI agents."

## Signature initiatives (case studies)
1. NeuroX, a neural data transformation engine (original product, sole architect and builder). Hands-free, any-to-any ETL: inputs are read into one shared common model and outputs are generated from it, so a new format needs one adapter instead of new pair-by-pair code. Industry-agnostic. Results: 20+ format pairs out of the box; new integration effort cut ~70% (from ~3 weeks to under 4 days); adopted by 6 teams.
2. LLM-integrated knowledge response platform. Connects any knowledge source to an interactive LLM-powered response system; each query is analysed and routed to the best-suited model based on its features (Azure OpenAI). Powers real-time dashboards that replaced static reporting. Results: 100+ queries per day; 12 legacy static reports replaced; time to insight cut from ~2 days to under 1 hour.
3. Mainframe-to-cloud migration on Microsoft Azure. Led and personally executed it: data layer rebuilt with Azure Data Factory pipelines and Cosmos DB, applications on AKS, security (private endpoints, NSG rules, RBAC) built in from day one. Results: 2TB+ production data migrated; zero unplanned downtime; ~30% lower infrastructure and licensing cost.
4. Batch to real-time streaming with Kafka. Moved applications from nightly batch feeds to event streaming. Results: 12+ applications migrated; data latency from ~24 hours to under 5 minutes; 15+ business partners on live data.
5. Enterprise CI/CD framework built from scratch: GitHub (and GitHub Actions), Jenkins, Octopus, JFrog Artifactory, Docker, Nexus, security scanning with Qualys and Snyk. Later moved teams off Jenkins and Octopus onto GitHub Actions. Results: 25+ applications onboarded; releases from monthly to weekly; ~40% fewer failed deployments.
6. Agentic production support model: LangChain/LangGraph AI agents that resolve production incidents automatically, with a human approving fixes. Results: ~35% of incidents auto-resolved; 20+ support hours saved per week; mean time to resolution cut ~50%.

## Career
- Software Solution Architect, CVS Health, Phoenix AZ, Mar 2019 to present. Sole technical design authority for data modeling across multiple scrum teams (PBM and healthcare platforms, 8 internal teams). Builds cloud infrastructure from the ground up on Azure and GCP (storage, private endpoints, NSG rules, AKS clusters, containers, namespaces, RBAC). Modernizes legacy, on-premise and mainframe applications to Azure and GCP. Builds ETL and real-time pipelines (Azure Data Factory, Databricks, Kafka) and agentic AI systems. Technical lead and SME for RxClaim adjudication (claims, prior authorization, accumulation) and the Member Data Transition application, built in RPGLE free-format, COBOL and Synon 2E; migrated that application from Pivotal Cloud Foundry to Azure Kubernetes.
- Advisor, CVS Health, May 2016 to Mar 2019. IBM i development and support on the integrated PBM platform (RPGLE, COBOL, CL, SQL/400, Aldon); iterative delivery with product and design; began the shift from on-premise to cloud.
- Sr. Analyst, CVS Health, May 2014 to Apr 2016. Analysis, documentation and refactoring of IBM i programs across the PBM platform; translated technical detail for business stakeholders.
- Associate / Project Lead, Cognizant Technology Solutions, Mar 2010 to Apr 2014 (Chennai, India and Maryland Heights, MO). Express Scripts claims adjudication and drug utilization review (DUR) on Stratus VOS COBOL, leading a team of 15; DFS merchandising system on IBM i RPG IV / ILE (team of 6, owned the SLA). Awards: Domain Excellence, Technical Excellence, Associate of the Year.
- IT Consultant (L2 support), Logica, client AB InBev, Feb 2009 to Feb 2010, Bangalore. Telesales distribution system on IBM i (RPG IV, COBOL, SQLCBL, CLLE); SAP ERP interface with IBM i.
- Senior Software Engineer, EDS (an HP company), 2006 to Jan 2009, Chennai. Sprint/Embarq and Telecom NZ on OS/400 (RPG IV, COBOL/400, CL/400). Module lead, team of 8. Zero-defect delivery including an individually owned 800-hour project; part of a 22,000-hour program, the largest in EDS history; won the client's Project Excellence award (Embarq).
- Information System Analyst, Tata AIG Life Insurance (now Tata AIA), Mar 2005 to 2006, Mumbai. Unit Link life insurance system (COBOL/400, RPG IV, DB2/400); owned UAT single-handedly and launched an insurance product.

## Skills
- IBM i / AS400: RPGLE (RPG IV, ILE, free-format), SQLRPGLE, COBOL / ILE COBOL / SQLCBL, CL / CLLE, SQL/400, DB2 for i, stored procedures, DDS/DDL, Synon 2E (CA 2E), OS/400 and ILE concepts (service programs, binding directories, activation groups, job queues, data queues), RDi, Aldon, File-AID, Hawkeye, X-Analysis, batch/EOD operations, production support.
- Cloud: Microsoft Azure, Google Cloud (GCP), AKS, GKE, Azure Functions, Logic Apps, Cloud Run, networking security (NSGs, private endpoints), IAM/RBAC, legacy-to-cloud migration.
- Data: Azure Data Factory, Databricks, Google Dataflow, Kafka, Cosmos DB, DB2, NoSQL, Power BI.
- AI: generative AI (Azure OpenAI), agentic AI (LangChain, LangGraph), LLMs, Model Context Protocol (MCP), machine learning, Python, PyTorch.
- DevOps: GitHub Actions, Jenkins, Octopus, GitLab, Azure DevSecOps, Docker, JFrog Artifactory, Nexus, Qualys, Snyk, Git, Agile/Scrum/Kanban.
- Architecture practice: enterprise and solution architecture, technical design authority, governance and design standards, hands-on prototyping and proofs of concept, mentoring, stakeholder communication.

## Certifications
Anthropic Claude Academy (2026): Model Context Protocol (Advanced), Claude Code 101, Claude Cowork, AI Fluency, Claude 101. Databricks (2026): AI Agent Fundamentals, Databricks Fundamentals, Data Ingestion with Lakeflow Connect. Microsoft: Azure Fundamentals (2020), Microsoft 365 Copilot MS-4018 (2026), Defend Against Cyberthreats with Microsoft Security Operations (2026). Google Cloud Platform (Simplilearn, 2025). Cisco (2026): Cyber Threat Management, Introduction to Cybersecurity, Introduction to Modern AI. Fortinet NSE 1, 2 and 3 Certified Associate. Machine Learning, Stanford (Coursera, 2020). BrainBench certified in IBM i RPG and OS/400. ITIL v3 Foundation.

## Education
M.B.A. in Finance, University of Madras (2009). B.Tech in Information Technology, University of Madras (2004).

## Personal projects (github.com/ashokexplore)
- Transmute (private beta): AI-powered data transformation from any format to any format. Describe the target layout once, review the mapping in plain English, reuse it. Demo on request.
- ShipLens (open source, Java 21 / Spring Boot, Angular, PostgreSQL): turns any Git repository's history into a delivery dashboard: deployments, business themes, effort by category, hotspots, releases. Rule-based, no AI, read-only, runs locally.
- Tombstone (open source, Python): evidence-driven, reversible database cleanup for Oracle, PostgreSQL, SQL Server / Azure SQL, MongoDB and Cosmos DB. Scores how obsolete each object is from database usage plus code references, quarantines first (one-statement rollback), purges later, with SHA-256 sealed plans, approvals and a dev to UAT to prod promotion ladder.
- NeatDesk (macOS and Windows, C#): tidy a folder in three clicks; groups files by subject, previews every move with the reason, full undo, never deletes, fully offline.
- ClipVault (macOS and Windows, TypeScript): local, private clipboard history with instant search, automatic categories (URL, SQL, JSON, code...), pins and favorites; stored in one local SQLite file, nothing sent anywhere.
- Video-to-World (Python, AI experiment): turns a phone video into a toy-brick world, keeping the original audio. Free local AI (Stable Diffusion 1.5 + depth ControlNet + LCM) or a fast brick-mosaic filter; strips location metadata.
- Alpaca multi-strategy trading bot (Python, paper trading): runs rule-based strategies side by side in tagged sub-accounts with per-account risk controls (drawdown throttle, kill switch) and a validator (out-of-sample Sharpe, Deflated Sharpe Ratio) that tests skill versus luck; daily Markdown brief. Paper trading only, not financial advice.
- ashokexplore.com: this website, hand-built static HTML/CSS/JS on Cloudflare Pages, including an IBM i "green screen" mode and this assistant.

## Contact
Email: ashokexplore@yahoo.co.in. LinkedIn: linkedin.com/in/ashokkumar1983. GitHub: github.com/ashokexplore. Collaboration requests can also be opened on GitHub.
`;
