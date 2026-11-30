
window.PandoraQuizzes.register({
  id: "IT0037-M02-DIAG02",
  subject: "IT0037",
  module: 2,
  assessmentGroup: "assessment-2",
  title: "Diagnostic Assessment 2",
  kind: "practice",
  version: 1,
  description: "20-item diagnostic assessment covering requirements elicitation, evidence triangulation, stakeholder conflicts, data privacy, DFDs, UML models, data dictionaries, decision tables, traceability, acceptance criteria, and requirements validation. Original score not shown.",
  createdAt: "2026-11-29T10:59:17+08:00",
  showOnHome: true,
  questions: [
    {
      id: "q1",
      type: "multiple_choice",
      question: "In a requirements workshop, frontline staff and supervisors disagree about who may approve an exception. What should the facilitator do?",
      options: [
        "Adopt the supervisor's view automatically because of rank",
        "Record both claims and dissent, check authoritative policy and evidence, assign a decision owner, and document the resolution",
        "Remove the disagreement from the minutes so the workshop appears successful",
        "Ask developers to decide the policy during coding"
      ],
      correctAnswer: 1,
      explanation: "A requirements workshop should resolve stakeholder disagreements using documented evidence rather than organizational rank alone. The facilitator should record the conflicting claims, consult authoritative policies and operational evidence, identify the person responsible for the final decision, and document the agreed resolution. This creates traceability and prevents an unresolved business rule from being arbitrarily decided during implementation.",
      reference: "IT0037 — Requirements Elicitation; Stakeholder Conflict Resolution; Requirements Validation"
    },
    {
      id: "q2",
      type: "multiple_choice",
      question: "A diagramming tool reports no drawing errors in a DFD. What can the team safely conclude?",
      options: [
        "Only that the tool accepted the drawing; scope, balance, meaning, completeness, and traceability still require analyst review",
        "The model is automatically correct and complete",
        "All stakeholder requirements have been validated",
        "The system can now be implemented without further analysis"
      ],
      correctAnswer: 0,
      explanation: "A diagramming tool can check certain structural or notation rules, but passing those checks does not establish that the DFD accurately represents the business. Analysts must still verify whether the processes, external entities, data stores, and flows match the approved requirements. They must also examine balancing between levels, missing functionality, business meaning, and traceability to stakeholder needs.",
      reference: "IT0037 — Data Flow Diagram Validation; DFD Balancing and Model Completeness"
    },
    {
      id: "q3",
      type: "multiple_choice",
      question: "A team wants a complete employee database to estimate how often duplicate records occur. The analysis needs only counts and non-identifying patterns. What is the most responsible action?",
      options: [
        "Collect every available field because more data always improves requirements",
        "Use real identities in the class report so the results can be checked",
        "Copy the full database to personal devices for easier analysis",
        "Request an approved, minimized, de-identified sample and document its purpose, access, and retention"
      ],
      correctAnswer: 3,
      explanation: "Data minimization means collecting and processing only the information necessary for the stated purpose. Since the analysis requires duplicate counts and non-identifying patterns, an appropriately approved and de-identified dataset can reduce unnecessary exposure of employee information. Documenting purpose, access permissions, retention, and disposal helps make the analysis accountable and privacy-conscious. De-identification must be evaluated carefully because some datasets can still permit re-identification.",
      reference: "IT0037 — Ethical Requirements Analysis; Privacy by Design; Data Minimization"
    },
    {
      id: "q4",
      type: "multiple_choice",
      question: "A review decision depends on combinations of evidence completeness, identity match, provider availability, and reviewer authorization. Which representation is most useful for checking that all relevant combinations have an action?",
      options: [
        "A screen wireframe",
        "A context diagram",
        "A decision table",
        "An entity-relationship diagram"
      ],
      correctAnswer: 2,
      explanation: "A decision table organizes conditions and resulting actions into a structured set of rules. Each column can represent a combination of conditions such as evidence complete or incomplete, identity matched or unmatched, provider available or unavailable, and reviewer authorized or unauthorized. This makes it easier to identify missing combinations, contradictory rules, and cases where the system has no defined response. Wireframes, context diagrams, and ERDs serve different modeling purposes.",
      reference: "IT0037 — Decision Tables; Modeling Complex Business Rules"
    },
    {
      id: "q5",
      type: "multiple_choice",
      question: "Clinic employees report that approvals usually take several days, but no one knows where the delay occurs. Which evidence plan provides the strongest basis for a requirement?",
      options: [
        "Send a satisfaction poll and treat the most common response as proof",
        "Combine interviews, observation, approval records or timestamps, and policy review, then compare the findings",
        "Assume the delay is caused by old computers and specify replacements",
        "Use one manager's opinion because management owns the process"
      ],
      correctAnswer: 1,
      explanation: "Using several evidence sources is called triangulation. Interviews reveal stakeholder experiences, direct observation shows how work actually proceeds, timestamps and approval records provide measurable process durations, and policy documents establish expected procedures. Comparing these sources helps identify where delays occur and supports requirements based on evidence rather than assumptions.",
      reference: "IT0037 — Fact-Finding Techniques; Interviews; Observation; Document Analysis; Evidence Triangulation"
    },
    {
      id: "q6",
      type: "multiple_choice",
      question: "A team needs to show the time-ordered requests and responses among a reviewer, review service, and external provider during credential checking. Which diagram is most appropriate?",
      options: [
        "A sequence diagram",
        "A work breakdown structure",
        "A data dictionary",
        "A context diagram"
      ],
      correctAnswer: 0,
      explanation: "A UML sequence diagram represents interactions among participants in time order. Its lifelines identify participants such as the reviewer, review service, and external provider, while message arrows show the requests and responses exchanged between them. This makes it suitable for examining the order of credential-checking operations, including alternate responses and failures. A context diagram shows system boundaries rather than the detailed chronological interaction sequence.",
      reference: "IT0037 — UML Sequence Diagrams; Interaction Modeling"
    },
    {
      id: "q7",
      type: "multiple_choice",
      question: "One model uses status values Draft, Submitted, and Approved, while another uses Pending, Active, and Closed for the same field. What should the analyst do?",
      options: [
        "Establish the approved meaning, domain, aliases, owner, and rules in the data dictionary, then reconcile every model",
        "Keep both sets because each diagram may define its own vocabulary",
        "Allow developers to decide the meaning during coding without documentation",
        "Delete the field from the requirements to avoid choosing"
      ],
      correctAnswer: 0,
      explanation: "A data dictionary defines the meaning, valid values, ownership, constraints, and other properties of data elements. When models use conflicting status vocabularies, the analyst should determine the approved business meaning and permitted value domain, document any legitimate aliases, and reconcile the affected artifacts. Otherwise, different components may implement inconsistent states and business rules.",
      reference: "IT0037 — Data Dictionary; Data Definitions; Cross-Model Consistency"
    },
    {
      id: "q8",
      type: "multiple_choice",
      question: "Which element is a valid actor in a use case model for a credential-verification system?",
      options: [
        "An external credential-provider service that returns verification results",
        "The Submit button on the application screen",
        "The internal application database",
        "The validation function inside the system"
      ],
      correctAnswer: 0,
      explanation: "A UML use case actor is an external role or system that interacts with the system being modeled. An external credential-provider service is a valid supporting actor because it exchanges verification information with the credential-verification system. A Submit button and an internal validation function are parts of the application's implementation, while an internal database ordinarily belongs inside the system boundary rather than acting as an external participant.",
      reference: "IT0037 — UML Use Case Diagrams; Actors and System Boundaries"
    },
    {
      id: "q9",
      type: "multiple_choice",
      question: "A case-management system stores sensitive evidence files. Which candidate requirement is best derived from this context?",
      options: [
        "Only assigned reviewers shall access evidence files, and the system shall log every allowed or denied access attempt",
        "Security will be evaluated only after implementation",
        "The system should use the newest security technology",
        "All employees may view evidence if they promise not to share it"
      ],
      correctAnswer: 0,
      explanation: "A strong security requirement should define observable and testable system behavior. Restricting evidence access to assigned reviewers establishes an authorization rule based on least privilege. Logging successful and denied access attempts provides an audit trail for investigating misuse and demonstrating accountability. The requirement can be tested using authorized and unauthorized reviewer accounts. Merely requesting the newest technology does not define a measurable security outcome.",
      reference: "IT0037 — Nonfunctional Security Requirements; Access Control; Audit Logging; Requirements Testability"
    },
    {
      id: "q10",
      type: "multiple_choice",
      question: "A permit record moves directly from Draft to Approved even though policy requires submission and review first. Which modeling action best exposes and corrects this defect?",
      options: [
        "Define the permitted states, events, guards, and transitions in a state diagram, then test the scenario during a walkthrough",
        "Replace the state names with screen names",
        "Add more attributes to the applicant class without modeling lifecycle behavior",
        "Hide the Draft state so reviewers will not see the shortcut"
      ],
      correctAnswer: 0,
      explanation: "A UML state diagram models how an entity changes state in response to events and conditions. The analyst can define states such as Draft, Submitted, Under Review, and Approved, then establish the transitions permitted by policy. Guard conditions can require that submission and review occur before approval. Walking through the incorrect Draft-to-Approved scenario reveals whether an invalid transition must be prohibited.",
      reference: "IT0037 — UML State Machine Diagrams; States, Events, Guards, and Transitions"
    },
    {
      id: "q11",
      type: "multiple_choice",
      question: "During a walkthrough, the team tests what happens when an unauthorized reviewer tries to approve a record. Which approach provides the strongest consistency check?",
      options: [
        "Remove authorization from the models because it complicates the presentation",
        "Trace the unauthorized scenario through the requirement, use case alternative, DFD process, decision logic, state transition, and acceptance evidence",
        "Check only whether the approval button is visually attractive",
        "Discuss only the normal successful path"
      ],
      correctAnswer: 1,
      explanation: "A cross-model consistency check follows the same scenario through all relevant requirements and design artifacts. For an unauthorized approval attempt, the requirement should prohibit access, the use case should describe the alternative or failure flow, the DFD should reflect the applicable processing, the decision logic should deny approval, and the state model should prevent an unauthorized transition. Acceptance criteria and tests should confirm that the denial is enforced. This detects contradictions between models before implementation.",
      reference: "IT0037 — Requirements Traceability; Model Consistency; Scenario Walkthroughs; Acceptance Testing"
    },
    {
      id: "q12",
      type: "multiple_choice",
      question: "Which statement correctly distinguishes a domain or analysis class model from an entity-relationship diagram?",
      options: [
        "Both are identical and should always contain the same notation",
        "A domain model emphasizes concepts, relationships, and responsibilities, while an ERD emphasizes persistent entities, attributes, identifiers, and cardinality",
        "An ERD represents external actors, while a domain model contains only data flows",
        "A domain model is only a screen design, while an ERD shows workflow decisions"
      ],
      correctAnswer: 1,
      explanation: "A domain or analysis class model identifies important concepts in the problem domain and their relationships, attributes, and sometimes responsibilities. An entity-relationship diagram focuses on information structure, including persistent entities, attributes, identifying keys, and relationship cardinalities. The two representations may describe overlapping concepts, but they have different modeling emphases and do not necessarily use identical notation.",
      reference: "IT0037 — Domain Modeling; UML Analysis Classes; Entity-Relationship Diagrams"
    },
    {
      id: "q13",
      type: "multiple_choice",
      question: "A director labels facial recognition as a Must requirement because it sounds innovative. No verified need, legal review, or security analysis supports it. What is the best analyst response?",
      options: [
        "Build it first and evaluate risks only after deployment",
        "Remove every security-related requirement to avoid disagreement",
        "Reassess its value, failure consequence, evidence, dependencies, privacy, security, and legal constraints before assigning priority",
        "Keep it as Must because the most senior stakeholder always determines priority"
      ],
      correctAnswer: 2,
      explanation: "A Must requirement should be justified by a critical business or regulatory need, not simply by a senior stakeholder's preference or the novelty of a technology. Under a MoSCoW-style prioritization approach, the analyst should examine the requirement's value, consequences of omission, evidence, feasibility, dependencies, privacy implications, security risks, and legal constraints. Facial recognition may introduce biometric privacy and accuracy concerns, so its necessity should be demonstrated before it receives the highest priority.",
      reference: "IT0037 — Requirements Prioritization; MoSCoW; Feasibility and Risk Analysis; Privacy by Design"
    },
    {
      id: "q14",
      type: "multiple_choice",
      question: "A team will survey many users about service frequency and known categories of difficulty. Which practice most improves the questionnaire's evidence quality?",
      options: [
        "Use only positive wording so respondents support the project",
        "Pilot neutral, single-idea items with complete response options and connect each item to an analysis decision",
        "Combine speed, security, and satisfaction in one question",
        "Collect names even when identity is unnecessary"
      ],
      correctAnswer: 1,
      explanation: "Effective questionnaires use neutral wording to reduce response bias and ask one clear question at a time. Complete and mutually understandable response choices help respondents accurately describe their experiences. Pilot testing can reveal confusing terms, missing options, or inconsistent interpretations before full distribution. Linking each question to an analysis decision ensures that the collected data has a defined purpose rather than creating unnecessary survey items.",
      reference: "IT0037 — Questionnaire Design; Fact-Finding Methods; Survey Validity and Reliability"
    },
    {
      id: "q15",
      type: "multiple_choice",
      question: "A single application may have no review yet or may undergo several review cycles. Every review record belongs to exactly one application. Which multiplicity statement is correct?",
      options: [
        "One application is associated with zero or many reviews, and each review is associated with one application",
        "Each review may belong to zero applications, and each application has exactly one review",
        "Applications and reviews have no relationship until implementation",
        "Each application must have exactly one review, and a review may belong to many applications"
      ],
      correctAnswer: 0,
      explanation: "The statement describes a one-to-many relationship with optional reviews on the application side. An Application can be associated with zero or more Review records, expressed as 0..*. Each Review must belong to exactly one Application, expressed as 1. In a database design, this can be implemented with a required application foreign key in the review table. The relationship permits an application to exist before its first review and supports multiple subsequent review cycles.",
      reference: "IT0037 — UML Class Associations; Multiplicity; ERD Cardinality and Optionality"
    },
    {
      id: "q16",
      type: "multiple_choice",
      question: "A Level 1 DFD introduces a \"rejection notice\" sent to the applicant, but the parent process has no corresponding output. What defect is present?",
      options: [
        "The rejection notice should be renamed as a data store",
        "The child diagram contains too few internal processes",
        "The diagrams are unbalanced because the child introduces an external flow absent from the parent contract",
        "Every Level 1 diagram must remove all external entities"
      ],
      correctAnswer: 2,
      explanation: "DFD balancing requires a decomposed child diagram to preserve the external inputs and outputs represented by its parent process. Internal processing may become more detailed, but the child should not introduce an unexplained new external output. Because the Level 1 diagram sends a rejection notice that is absent from the parent, the models are unbalanced. The analyst should reconcile the parent and child diagrams with the approved requirements.",
      reference: "IT0037 — DFD Decomposition; Parent-Child Balancing; External Data Flows"
    },
    {
      id: "q17",
      type: "multiple_choice",
      question: "A DFD shows an external applicant writing application data directly into an internal data store. Why is this invalid?",
      options: [
        "A data store may appear only on a context diagram",
        "Every data flow must begin and end at the same process",
        "External entities are never allowed to send data to a system",
        "An external entity must exchange data through a system process that performs or controls the transformation"
      ],
      correctAnswer: 3,
      explanation: "In standard DFD notation, data flows between an external entity and an internal data store must pass through a process. The process represents the system behavior that receives, validates, transforms, or controls the information before it reaches storage. Directly connecting the external applicant to an internal data store bypasses the process responsible for handling the submission. External entities may send information to a system, but their flows must interact through modeled processes.",
      reference: "IT0037 — DFD Rules; External Entities, Processes, and Data Stores"
    },
    {
      id: "q18",
      type: "multiple_choice",
      question: "A backlog contains the user story, \"As a service supervisor, I want overdue cases highlighted so that I can prioritize follow-up.\" What should be added to make completion objectively checkable?",
      options: [
        "The programmer's preferred color palette only",
        "A promise that all supervisors will like the result",
        "A list of unrelated future features",
        "Acceptance criteria describing the threshold, expected highlighting, and relevant normal or exception conditions"
      ],
      correctAnswer: 3,
      explanation: "A user story describes a user's need and expected benefit, but it may not specify enough detail to determine whether the implementation is complete. Acceptance criteria define testable conditions. For overdue-case highlighting, these may specify when a case becomes overdue, how it should be marked, what happens when the deadline changes, and how exceptions are handled. Clear criteria support objective verification during testing and stakeholder acceptance.",
      reference: "IT0037 — User Stories; Acceptance Criteria; Requirements Verification"
    },
    {
      id: "q19",
      type: "multiple_choice",
      question: "A new policy changes record retention from five years to two years after the requirements baseline was approved. What should the analyst do?",
      options: [
        "Trace the affected rule and requirement to acceptance criteria, models, design, and tests; perform impact analysis and issue a controlled version update",
        "Delete the requirement ID so reviewers cannot compare versions",
        "Edit only the requirement sentence and leave all linked artifacts unchanged",
        "Ignore the policy until testing because the baseline cannot be revised"
      ],
      correctAnswer: 0,
      explanation: "A requirements baseline is controlled, not permanently unchangeable. When a policy changes, the analyst should evaluate which requirements, business rules, data models, retention mechanisms, design decisions, and tests are affected. Traceability links make these dependencies visible. The change should then follow the approved change-control process, updating versioned artifacts and obtaining the required review or approval. Preserving requirement identifiers and revision history helps stakeholders understand what changed and why.",
      reference: "IT0037 — Requirements Baselines; Change Control; Impact Analysis; Traceability Matrices"
    },
    {
      id: "q20",
      type: "multiple_choice",
      question: "Every submission must perform the same required \"Validate required fields\" behavior before it can continue. Which use-case relationship best represents this reusable mandatory behavior?",
      options: [
        "Generalization from the database to the user",
        "An <> relationship because the behavior always occurs",
        "The base use case uses an <> relationship to Validate required fields",
        "No relationship, because reusable behavior cannot be modeled"
      ],
      correctAnswer: 1,
      explanation: "The UML «include» relationship represents mandatory reusable behavior shared by one or more base use cases. If every submission must validate required fields, the Submit use case can include the Validate required fields use case. Whenever the base use case executes the relevant sequence, the included behavior is performed as part of it. This differs from «extend», which represents conditional or optional additions under defined circumstances.",
      reference: "IT0037 — UML Use Case Relationships; «include» and «extend»"
    }
  ]
});
