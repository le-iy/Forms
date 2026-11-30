
window.PandoraQuizzes.register({
  id: "IT0037-M06-F06",
  subject: "IT0037",
  module: 6,
  assessmentGroup: "assessment-3",
  coverage: [6],
  title: "Formative Assessment 6",
  kind: "formative",
  version: 1,
  description: "Output and user interface design, human-computer interaction, input validation, database design, system architecture, security, privacy, and API integration.",
  createdAt: "2026-11-30T21:51:06+08:00",
  showOnHome: true,
  questions: [
    {
      id: "q001",
      type: "multiple_choice",
      question: "What is the main goal of Human-Computer Interaction (HCI)?",
      options: [
        "To reduce graphical elements",
        "To eliminate user feedback",
        "To increase system complexity",
        "To create a user-friendly design"
      ],
      correctAnswer: 3,
      explanation: "Human-Computer Interaction focuses on designing interactive systems that are usable, effective, accessible, and appropriate for their intended users. Creating a user-friendly design is the best answer among the choices.",
      reference: "IT0037 Module 6 — Output and User Interface Design; Human-Computer Interaction."
    },
    {
      id: "q002",
      type: "multiple_choice",
      question: "What type of report contains information with minimal filtering to assist management planning and control?",
      options: [
        "Exception report",
        "Audit report",
        "Summary report",
        "Detail report"
      ],
      correctAnswer: 3,
      explanation: "A detail report provides relatively complete transaction-level or record-level information with minimal filtering. A summary report aggregates information, while an exception report emphasizes records that meet specified unusual conditions.",
      reference: "IT0037 Module 6 — Output Design; Systems Analysis and Design, Types of Reports."
    },
    {
      id: "q003",
      type: "multiple_choice",
      question: "What is the purpose of an audit trail in input control?",
      options: [
        "To encrypt data",
        "To prevent printing",
        "To delete old records",
        "To record the source and entry time of data"
      ],
      correctAnswer: 3,
      explanation: "An audit trail records information about data entry and other system activities, including their origin, time, and responsible identity when available. This supports accountability, investigation, and verification.",
      reference: "IT0037 Module 6 — Input Control and Audit Trails; https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html"
    },
    {
      id: "q004",
      type: "multiple_choice",
      question: "What is the first task in the systems design phase of the SDLC?",
      options: [
        "Database design",
        "System testing",
        "Input design",
        "Output and user interface design"
      ],
      correctAnswer: 3,
      explanation: "In the structured systems design approach presented by Shelly's Systems Analysis and Design, output and user interface design is identified as the first systems design task. Required outputs and user interactions help establish subsequent data and architectural design needs. Other development methodologies may organize these activities differently.",
      reference: "IT0037 Module 6 — Output and User Interface Design; Shelly, Systems Analysis and Design, Systems Design Phase."
    },
    {
      id: "q005",
      type: "multiple_choice",
      question: "What is the purpose of a sequence check in data validation?",
      options: [
        "To ensure data follows a predetermined order",
        "To verify mandatory fields are filled",
        "To check for duplicate entries",
        "To ensure data is within a valid range"
      ],
      correctAnswer: 0,
      explanation: "A sequence check verifies that data occurs in an expected order. A completeness check verifies required fields, a uniqueness check detects duplicate values, and a range check verifies that values fall within permitted limits.",
      reference: "IT0037 Module 6 — Input Design, Data Validation Checks."
    },
    {
      id: "q006",
      type: "multiple_choice",
      question: "Which principle is NOT part of user-centered design?",
      options: [
        "Ignore feedback",
        "Maximize graphical effectiveness",
        "Use prototyping",
        "Think like a user"
      ],
      correctAnswer: 0,
      explanation: "User-centered design incorporates users' needs, capabilities, feedback, and evaluation throughout the design process. Ignoring feedback contradicts this approach. Prototyping and effective graphical presentation can support user-centered design.",
      reference: "IT0037 Module 6 — User-Centered Design; ISO 9241-210, Human-Centred Design for Interactive Systems."
    },
    {
      id: "q007",
      type: "multiple_choice",
      question: "What type of output enables the system to trigger actions or confirm actions to recipients?",
      options: [
        "Detail output",
        "External output",
        "Internal output",
        "Summary output"
      ],
      correctAnswer: 1,
      explanation: "External output communicates information to recipients outside the organization or system context. Examples include customer confirmations, invoices, notifications, and documents requesting or confirming actions.",
      reference: "IT0037 Module 6 — Output Design, Internal and External Output."
    },
    {
      id: "q008",
      type: "multiple_choice",
      question: "Which of the following is NOT a type of output discussed in the module?",
      options: [
        "Wireless Devices",
        "Podcasts",
        "Instant Messaging",
        "Printed Books"
      ],
      correctAnswer: 3,
      explanation: "Standard output-design discussions include electronic delivery channels such as wireless devices, instant messaging, and multimedia delivery. Printed books are not normally listed as a distinct system-output category in this context, although printed reports and documents are common outputs. Printed Books is the most likely intended answer. The exact course slide listing is needed for definitive verification.",
      reference: "IT0037 Module 6 — Types of Output; Shelly, Systems Analysis and Design, Output and User Interface Design."
    },
    {
      id: "q009",
      type: "multiple_choice",
      question: "Which zone in a source document contains the company name and form title?",
      options: [
        "Heading zone",
        "Control zone",
        "Instruction zone",
        "Authorization zone"
      ],
      correctAnswer: 0,
      explanation: "The heading zone identifies the source document, typically displaying the organization name and form title. Other zones contain instructions, control information, data fields, or authorization information.",
      reference: "IT0037 Module 6 — Source Document Design and Document Zones."
    },
    {
      id: "q010",
      type: "multiple_choice",
      question: "Which of the following is a guideline for designing data entry screens?",
      options: [
        "Hide error messages",
        "Allow users to move among fields",
        "Avoid default values",
        "Require users to type trailing zeroes"
      ],
      correctAnswer: 1,
      explanation: "Effective data-entry interfaces allow users to navigate fields easily, provide clear validation messages, use appropriate defaults, and minimize unnecessary typing. These practices improve efficiency and reduce input errors.",
      reference: "IT0037 Module 6 — Data Entry Screen Design; User Interface Design Guidelines."
    },
    {
      id: "q011",
      type: "multiple_choice",
      question: "A user signs in successfully but should not be allowed to approve her own reimbursement. Which design distinction matters most?",
      options: [
        "Authentication confirms identity, while authorization and separation rules restrict the allowed action",
        "Encryption determines whether a signed-in user may approve a reimbursement",
        "Interface navigation alone prevents unauthorized approval of protected records",
        "Authentication automatically grants every action available anywhere in the system"
      ],
      correctAnswer: 0,
      explanation: "Authentication establishes identity, while authorization determines which actions that identity may perform. Separation of duties prevents inappropriate combinations of responsibilities, such as approving one's own reimbursement. These restrictions must be enforced by the application rather than merely hidden in the interface.",
      reference: "IT0037 Module 6 — Security Design; https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"
    },
    {
      id: "q012",
      type: "multiple_choice",
      question: "A registration table repeats AdviserName and AdviserEmail in every student row, causing different email values for the same adviser. What is the best correction?",
      options: [
        "Keep all repeated adviser values because duplication improves report performance",
        "Remove the adviser identifier and use free-text names for every student",
        "Store advisers once under a key and reference the adviser from each applicable student record",
        "Add another adviser email column so staff can choose either value"
      ],
      correctAnswer: 2,
      explanation: "Database normalization reduces unnecessary duplication and update anomalies. Adviser information should be maintained in a separate Adviser table with a primary key. Applicable student records should reference that key through a foreign key, allowing adviser details to be maintained consistently.",
      reference: "IT0037 Module 6 — Data Design, Database Normalization, Primary and Foreign Keys."
    },
    {
      id: "q013",
      type: "multiple_choice",
      question: "Application logs contain full passwords, session tokens, and health details. Which redesign best balances detection and privacy?",
      options: [
        "Publish complete logs so more team members can investigate incidents",
        "Log necessary security events, mask sensitive values, restrict access, and enforce retention",
        "Disable every log, including failed authentication and privileged changes",
        "Retain every captured value because internal records are automatically safe"
      ],
      correctAnswer: 1,
      explanation: "Security logging should retain useful event information while avoiding unnecessary sensitive data. Passwords and full session tokens should not be recorded directly. Appropriate masking, access restrictions, and retention policies reduce privacy risks while preserving useful incident-detection evidence.",
      reference: "IT0037 Module 6 — Security and Privacy Design; https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html"
    },
    {
      id: "q014",
      type: "multiple_choice",
      question: "Finance and Registrar reports show different student balances because source ownership and transformation rules are unclear. What is the strongest response?",
      options: [
        "Average the conflicting balances and publish the result as the official amount",
        "Define authoritative sources, accountable owners, lineage, transformations, reconciliation rules, and quality checks",
        "Let each office choose whichever total supports its current operational need",
        "Remove source labels so report users are not distracted by inconsistency"
      ],
      correctAnswer: 1,
      explanation: "Data governance requires clearly defined ownership, authoritative data sources, documented processing rules, and quality controls. Data lineage and reconciliation allow teams to investigate conflicting results and establish reliable official balances.",
      reference: "IT0037 Module 6 — Data Architecture, Data Governance, Data Lineage and Reconciliation."
    },
    {
      id: "q015",
      type: "multiple_choice",
      question: "A browser sends health information across the public internet to an internal case-management service. What must the architecture view identify?",
      options: [
        "A direct database connection that bypasses service authorization and audit controls",
        "Only the interface colors, icons, field labels, and navigation pattern",
        "The trust boundary, sensitive flow, identities, protections, validation points, monitoring, and failure handling",
        "Only the internal service's programming language and source-code directory"
      ],
      correctAnswer: 2,
      explanation: "Security architecture must describe where sensitive information crosses trust boundaries and how it is protected. Relevant controls include encrypted transport, authentication, authorization, input validation, monitoring, and safe failure handling. Interface appearance alone does not establish security.",
      reference: "IT0037 Module 6 — Security Architecture and Trust Boundaries; OWASP Threat Modeling."
    },
    {
      id: "q016",
      type: "multiple_choice",
      question: "A comments feature stores rich text and later renders it in other users' browsers. Which control set best addresses injection and script risks?",
      options: [
        "Encrypt the database but skip validation, parameterization, and output encoding",
        "Use allowlisted validation, parameterized queries, context-specific output encoding, and security testing",
        "Trust all authenticated users because signed-in accounts cannot submit harmful input",
        "Block only comments containing the exact word script and trust all other text"
      ],
      correctAnswer: 1,
      explanation: "Parameterized queries separate database commands from user-controlled data, reducing SQL injection risk. Context-specific output encoding reduces cross-site scripting risk. When intentionally displaying rich HTML, an appropriate allowlist-based HTML sanitizer is also necessary. Authentication and simple keyword blocking are not sufficient defenses.",
      reference: "IT0037 Module 6 — Secure Application Design; https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html"
    },
    {
      id: "q017",
      type: "multiple_choice",
      question: "Three applications store 'response time' but use seconds, milliseconds, and an undocumented average. What should the data design establish?",
      options: [
        "One display label while leaving calculations and units undocumented",
        "A canonical definition with unit, calculation, precision, source, quality checks, and conversion rules",
        "A different meaning in each application so teams can work independently",
        "A manual spreadsheet that converts values only when a report is questioned"
      ],
      correctAnswer: 1,
      explanation: "A canonical data definition establishes a shared meaning and representation across systems. Specifying units, calculation methods, precision, source information, validation rules, and conversions enables consistent measurement and reliable comparison.",
      reference: "IT0037 Module 6 — Data Design, Data Dictionaries and Semantic Standards."
    },
    {
      id: "q018",
      type: "multiple_choice",
      question: "A team selects event-driven processing over direct service calls. What should its architecture decision record preserve?",
      options: [
        "Context, relevant requirements, considered options, decision, rationale, consequences, and review triggers",
        "Only rejected alternatives without the final decision or consequences",
        "Only the names of people who attended the architecture meeting",
        "Only the selected product name, version, vendor, and purchase date"
      ],
      correctAnswer: 0,
      explanation: "An Architecture Decision Record (ADR) documents an important architectural decision and its reasoning. Recording the context, alternatives, requirements, decision, trade-offs, consequences, and review conditions allows future teams to understand and reassess the choice.",
      reference: "IT0037 Module 6 — System Architecture and Architecture Decision Records."
    },
    {
      id: "q019",
      type: "multiple_choice",
      question: "A design document says only, 'The portal calls the payment API.' What additional information is required for implementation and review?",
      options: [
        "A screenshot of the provider's marketing page and company logo",
        "Operations, schemas, authentication, authorization, errors, timeouts, retries, versioning, and ownership",
        "The preferred code editor and screen theme of the integration developer",
        "The color and placement of the portal's payment button on every screen"
      ],
      correctAnswer: 1,
      explanation: "An API integration requires a defined interface contract describing supported operations, request and response formats, security requirements, error behavior, timeout and retry policies, compatibility expectations, and ownership. These details allow developers to implement and test the integration consistently.",
      reference: "IT0037 Module 6 — Interface Design and API Contracts; OpenAPI Specification."
    },
    {
      id: "q020",
      type: "multiple_choice",
      question: "All support agents use one administrator account to reset passwords and view audit records. What is the strongest correction?",
      options: [
        "Give every agent permanent administrator access through a personal account",
        "Assign individual least-privilege roles, protect elevated actions, and log accountable use",
        "Remove all audit logging so account sharing cannot expose individual activity",
        "Keep the shared account but place its password on a private office noticeboard"
      ],
      correctAnswer: 1,
      explanation: "Individual accounts enable actions to be attributed to their actual users. Least-privilege roles restrict permissions to necessary job functions, while protected elevated actions and audit records improve accountability and reduce misuse.",
      reference: "IT0037 Module 6 — Access Control and Least Privilege; https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"
    },
    {
      id: "q021",
      type: "multiple_choice",
      question: "A supplier may have no purchase orders yet or many purchase orders, while every purchase order must reference one supplier. Which relationship matches the rule?",
      options: [
        "Supplier to PurchaseOrder is one-to-one, and the supplier reference is optional",
        "Supplier to PurchaseOrder is zero-to-many, and each PurchaseOrder has exactly one Supplier",
        "Each PurchaseOrder may reference many suppliers, while suppliers have no orders",
        "Both Supplier and PurchaseOrder must always have exactly one related record"
      ],
      correctAnswer: 1,
      explanation: "The relationship is one-to-many with optional participation on the supplier's purchase-order collection. A supplier can have zero or many purchase orders, while each purchase order must reference exactly one supplier. A non-null foreign key can enforce the mandatory supplier reference.",
      reference: "IT0037 Module 6 — Entity Relationship Design, Cardinality and Referential Integrity."
    },
    {
      id: "q022",
      type: "multiple_choice",
      question: "A recruitment system retains unsuccessful applicants' identification documents indefinitely without a stated purpose. What is the strongest design revision?",
      options: [
        "Ask applicants to accept unlimited retention as a condition of submission",
        "Move the documents to a hidden folder but retain unrestricted administrator access",
        "Define purpose-based retention, restricted access, authorized exceptions, and verifiable secure disposal",
        "Keep all documents permanently because future analysis may become useful"
      ],
      correctAnswer: 2,
      explanation: "Privacy-conscious data design limits retention to legitimate and documented purposes. Access should be restricted, necessary retention exceptions should be governed, and records should be securely disposed of when no longer needed, subject to applicable legal obligations.",
      reference: "IT0037 Module 6 — Privacy by Design and Data Retention; Republic Act No. 10173, Section 11, General Data Privacy Principles."
    },
    {
      id: "q023",
      type: "multiple_choice",
      question: "An enrollment service receives ten times its normal traffic during the first registration hour. What should the architecture team define before choosing a scaling approach?",
      options: [
        "The largest server the budget can purchase regardless of measured demand",
        "A policy that disables monitoring so peak failures are not recorded",
        "A permanent maximum user limit based only on the development team's laptop",
        "Expected workload, response targets, availability objectives, bottlenecks, scaling triggers, and cost limits"
      ],
      correctAnswer: 3,
      explanation: "Scaling decisions should be based on measurable workload expectations, performance requirements, availability objectives, identified bottlenecks, and budget constraints. These criteria help determine whether vertical scaling, horizontal scaling, caching, queuing, or other techniques are appropriate.",
      reference: "IT0037 Module 6 — System Architecture, Scalability and Capacity Planning."
    },
    {
      id: "q024",
      type: "multiple_choice",
      question: "A clinic stores a patient's name, birth date, mobile number, and an assigned PatientID. Which field should normally identify the patient record internally?",
      options: [
        "PatientID because it is controlled, unique, and stable across changes to descriptive details",
        "Birth date because many operational reports already group patients by age",
        "Mobile number because patients are expected to keep one number permanently",
        "Patient name because staff can read it without looking up an identifier"
      ],
      correctAnswer: 0,
      explanation: "A suitable primary key uniquely and reliably identifies a record. An assigned PatientID can remain stable when a patient's name, contact number, or other descriptive details change. Names and birth dates may also be shared by multiple patients.",
      reference: "IT0037 Module 6 — Relational Database Design and Primary Keys."
    },
    {
      id: "q025",
      type: "multiple_choice",
      question: "A database password is committed to the source repository and reused in development and production. What should the team do?",
      options: [
        "Move it to an access-controlled secrets service, rotate it, and separate credentials by environment",
        "Encode the password with Base64 and send the value through team chat",
        "Rename the variable and keep the same password in the repository history",
        "Place the password in a public configuration file shared by every environment"
      ],
      correctAnswer: 0,
      explanation: "A committed credential must be treated as potentially compromised. The team should revoke or rotate it, store replacement credentials securely, and use distinct credentials for development and production. Base64 is an encoding mechanism, not encryption. Removing the password from the current source file alone does not invalidate previously exposed credentials.",
      reference: "IT0037 Module 6 — Secure Configuration and Credential Management; https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html"
    },
    {
      id: "q026",
      type: "multiple_choice",
      question: "An invoice import contains CustomerID values that do not exist in the customer table. Which design control should address this condition?",
      options: [
        "Enforce a valid foreign-key relationship and define governed handling for rejected or unmatched records",
        "Delete the CustomerID column so all invoices can be imported",
        "Create placeholder customers silently for every unknown identifier",
        "Display the invalid invoices while leaving the database inconsistency unresolved"
      ],
      correctAnswer: 0,
      explanation: "Referential integrity ensures that a foreign-key value references an existing parent record when required. Invalid imported records should be rejected, quarantined, or reconciled through an approved process rather than silently creating inaccurate customer information.",
      reference: "IT0037 Module 6 — Database Constraints, Foreign Keys and Referential Integrity."
    },
    {
      id: "q027",
      type: "multiple_choice",
      question: "A mobile client retries a timed-out payment request, and the gateway sometimes charges the customer twice. Which control best addresses the risk?",
      options: [
        "Allow users to press the payment button repeatedly until a receipt appears",
        "Increase the payment amount so duplicate charges are easier to notice",
        "Disable all timeout handling and wait indefinitely for every response",
        "Use an idempotency key with transaction-state checks and safe, documented retry behavior"
      ],
      correctAnswer: 3,
      explanation: "An idempotency key identifies repeated attempts at the same logical operation. A payment service that correctly implements idempotency can recognize retries and avoid performing the same charge again. Transaction-state checks and documented retry rules provide additional protection when the outcome of an earlier request is uncertain.",
      reference: "IT0037 Module 6 — API Reliability and Transaction Integrity; Stripe API Documentation, Idempotent Requests."
    },
    {
      id: "q028",
      type: "multiple_choice",
      question: "A proposed architecture lets the user interface calculate tuition, write directly to the database, send email, and authorize refunds. What is the main design concern?",
      options: [
        "Responsibilities and trust decisions are concentrated without clear service boundaries or controlled interfaces",
        "The database is unnecessary because the interface can store all records locally",
        "The architecture contains too many named servers for a student project",
        "The email function should always be implemented before tuition calculation"
      ],
      correctAnswer: 0,
      explanation: "Separation of concerns assigns presentation, business logic, data persistence, and security responsibilities to appropriate components. Concentrating these responsibilities in the user interface can undermine maintainability and security, especially when sensitive authorization decisions are involved. Such decisions should be enforced by trusted application components.",
      reference: "IT0037 Module 6 — System Architecture, Separation of Concerns and Trust Boundaries."
    },
    {
      id: "q029",
      type: "multiple_choice",
      question: "A municipal office has intermittent connectivity, limited support staff, and a requirement to continue recording services during outages. How should hosting be selected?",
      options: [
        "Require continuous internet service and treat outages as a user responsibility",
        "Choose the newest public-cloud product because it is the most modern option",
        "Compare continuity, synchronization, security, supportability, recovery, cost, and connectivity constraints",
        "Let every workstation keep unrelated permanent copies without reconciliation controls"
      ],
      correctAnswer: 2,
      explanation: "Hosting selection should reflect operational requirements and available resources. Intermittent connectivity makes offline operation, synchronization, data consistency, and recovery especially important. Local, cloud, and hybrid approaches should be compared against these requirements rather than selected solely for technological novelty.",
      reference: "IT0037 Module 6 — Hosting Architecture, Operational Feasibility and Business Continuity."
    },
    {
      id: "q030",
      type: "multiple_choice",
      question: "A transport application collects exact passenger location continuously even when no trip is active. What is the strongest privacy-by-design response?",
      options: [
        "Collect location permanently because future analytics might eventually use it",
        "Limit collection to active trips, give notice and choice, restrict access, and enforce deletion",
        "Share historical coordinates with partners after removing only the passenger name",
        "Hide the location field while retaining all coordinates indefinitely"
      ],
      correctAnswer: 1,
      explanation: "Privacy by design incorporates data protection into system requirements and architecture. Location collection should be limited to necessary purposes, supported by appropriate notice and user controls, protected through access restrictions, and subject to defined retention and deletion policies. Removing names alone may not anonymize precise location histories.",
      reference: "IT0037 Module 6 — Privacy by Design and Data Minimization; Republic Act No. 10173, Section 11."
    }
  ]
});
