
window.PandoraQuizzes.register({
  id: "IT0037-M04-F04",
  subject: "IT0037",
  module: 4,
  assessmentGroup: "assessment-2",
  coverage: [4],
  title: "Formative Assessment 4",
  kind: "formative",
  version: 1,
  description: "Structured and object-oriented modeling, data flow diagrams, data dictionaries, process specifications, decision tables, UML diagrams, requirements traceability, and model consistency.",
  createdAt: "2026-11-30T21:01:38+08:00",
  showOnHome: true,
  questions: [
    {
      id: "q001",
      type: "multiple_choice",
      question: "A proposed domain model contains LoginScreen, BlueButton, and ReportPage but omits Case, Evidence, Reviewer, and Decision. What is the main problem?",
      options: [
        "Every domain model must be identical to a context diagram",
        "It includes too many business concepts",
        "Replace interface artifacts with domain concepts and relationships",
        "A domain model should contain only database servers"
      ],
      correctAnswer: 2,
      explanation: "A domain model represents meaningful concepts within the business or problem domain and their relationships. Case, Evidence, Reviewer, and Decision are relevant domain concepts, while LoginScreen, BlueButton, and ReportPage are user-interface artifacts that belong primarily to interface or implementation design.",
      reference: "IT0037 Module 4 — Structured and Object-Oriented Modeling; Domain Modeling."
    },
    {
      id: "q002",
      type: "multiple_choice",
      question: "A game-analysis team must represent characters, inventory items, abilities, and behavior such as equip and use. Which model is generally most informative at this stage?",
      options: [
        "Use a domain or class model for concepts, relationships, attributes, and responsibilities",
        "A context diagram listing internal attributes",
        "A decision table containing only screen colors",
        "A purely relational ERD with no behavioral view regardless of purpose"
      ],
      correctAnswer: 0,
      explanation: "Domain and class models represent relevant concepts, their attributes, and relationships. An analysis class model can additionally capture responsibilities and operations such as equipping or using items. This makes object-oriented modeling appropriate for representing both the structure and responsibilities of game entities.",
      reference: "IT0037 Module 4 — Object-Oriented Analysis and Class Modeling; OMG UML 2.5.1."
    },
    {
      id: "q003",
      type: "multiple_choice",
      question: "Every online refund must verify the requester's identity, while supervisor review occurs only when the amount exceeds a threshold. How should these relationships be modeled?",
      options: [
        "Model both as actors",
        "Include mandatory verification; extend conditional supervisor review",
        "Use inheritance because the steps occur at different times",
        "Model both as optional extensions"
      ],
      correctAnswer: 1,
      explanation: "The UML include relationship represents required behavior incorporated into another use case. The extend relationship represents additional behavior that occurs under specified conditions. Identity verification is mandatory for every refund, while supervisor review is conditional on the refund amount.",
      reference: "IT0037 Module 4 — Use-Case Modeling; OMG UML 2.5.1, Include and Extend Relationships."
    },
    {
      id: "q004",
      type: "multiple_choice",
      question: "A customer may place zero or many orders, and every order belongs to exactly one customer. Which multiplicities are correct?",
      options: [
        "Both directions are 0..1",
        "Customer to Order is 1, and Order to Customer is 0..*",
        "Both directions are exactly 1",
        "Customer to Order is 0..*; Order to Customer is 1"
      ],
      correctAnswer: 3,
      explanation: "One customer may be associated with zero or multiple orders, represented by multiplicity 0..* at the Order end. Every order must belong to exactly one customer, represented by multiplicity 1 at the Customer end. This is a one-to-many relationship with optional participation on the customer's order collection.",
      reference: "IT0037 Module 4 — Class Diagrams and Associations; OMG UML 2.5.1, Multiplicity."
    },
    {
      id: "q005",
      type: "multiple_choice",
      question: "The flow 'Contact Details' contains name, one or more phone numbers, and an optional email address. How should the data dictionary represent it?",
      options: [
        "List only the label Contact Details",
        "Define elements, structure, repetition, optionality, formats, and domains",
        "Describe the screen color used for each field",
        "Record the programmer who created the form"
      ],
      correctAnswer: 1,
      explanation: "A data dictionary documents the meaning and structure of data elements. Contact Details should define the name, the repeating phone-number element with at least one occurrence, and the optional email address. It should also specify formats, permitted values, and validation constraints.",
      reference: "IT0037 Module 4 — Structured Analysis and Data Dictionaries."
    },
    {
      id: "q006",
      type: "multiple_choice",
      question: "After an order is confirmed, inventory reservation and payment authorization may proceed in parallel, but shipping begins only after both finish. Which activity-diagram elements express this?",
      options: [
        "Fork, then join before shipping",
        "A generalization relationship between activities",
        "One decision node with mutually exclusive branches",
        "A final node after confirmation"
      ],
      correctAnswer: 0,
      explanation: "A fork node splits an activity flow into concurrent branches. A join node synchronizes those branches before the next activity begins. Inventory reservation and payment authorization can therefore run in parallel, with a join ensuring both finish before shipping starts.",
      reference: "IT0037 Module 4 — UML Activity Diagrams; OMG UML 2.5.1, Fork and Join Nodes."
    },
    {
      id: "q007",
      type: "multiple_choice",
      question: "A primitive process applies a simple sequence with an IF condition and a repeated check for incomplete attachments. Which specification technique is appropriate?",
      options: [
        "A class diagram showing only attributes",
        "Use structured English with controlled terms and defined data",
        "A project schedule listing development dates",
        "A context diagram with no logic"
      ],
      correctAnswer: 1,
      explanation: "Structured English describes process logic using controlled natural language and structured programming constructs such as sequences, IF-THEN-ELSE conditions, and repetition. It is appropriate for specifying understandable business rules without committing to a particular programming language.",
      reference: "IT0037 Module 4 — Process Specifications and Structured English."
    },
    {
      id: "q008",
      type: "multiple_choice",
      question: "When is a DFD process normally treated as primitive?",
      options: [
        "When it is implemented by an external entity",
        "When it has no inputs or outputs",
        "When its logic is clear enough for a process specification",
        "When it is the largest process in the system"
      ],
      correctAnswer: 2,
      explanation: "A primitive process is a sufficiently detailed process in a decomposed data flow diagram. Further decomposition is unnecessary when its business logic can be clearly described using a process specification, structured English, a decision table, or another suitable specification technique.",
      reference: "IT0037 Module 4 — DFD Decomposition and Primitive Process Specifications."
    },
    {
      id: "q009",
      type: "multiple_choice",
      question: "Which name is most appropriate for a logical DFD process that checks submitted scholarship evidence?",
      options: [
        "Scholarship Form",
        "Evidence",
        "Validate Evidence",
        "Database Server"
      ],
      correctAnswer: 2,
      explanation: "A DFD process should generally be named using a verb or verb-object phrase that describes the transformation performed. Validate Evidence clearly identifies the business activity. Scholarship Form and Evidence name data objects, while Database Server identifies implementation infrastructure.",
      reference: "IT0037 Module 4 — Logical Data Flow Diagrams and Process Naming Conventions."
    },
    {
      id: "q010",
      type: "multiple_choice",
      question: "A security incident may move from Contained to Recovered only after integrity checks pass. How should this rule appear in a state model?",
      options: [
        "Guard Contained-to-Recovered with a successful integrity check",
        "As a multiplicity on the Incident class",
        "As a data store connected directly to Recovered",
        "As an unrelated actor outside the state model"
      ],
      correctAnswer: 0,
      explanation: "A guard is a Boolean condition that must evaluate to true before a state transition can occur. The transition from Contained to Recovered should include a guard such as [integrity checks passed], preventing the modeled incident from entering the recovered state before the condition is satisfied.",
      reference: "IT0037 Module 4 — State Models; OMG UML 2.5.1, State Machine Transitions and Guards."
    },
    {
      id: "q011",
      type: "multiple_choice",
      question: "In a use-case diagram, the team names an actor 'Maria Santos' and links her to every function. What is the best improvement?",
      options: [
        "Turn Maria Santos into an internal class",
        "Remove the system boundary",
        "Use role actors linked to relevant goals",
        "Add every employee name as a separate actor"
      ],
      correctAnswer: 2,
      explanation: "A use-case actor represents a role played by a person or external system interacting with the system under study. Actors should normally be named according to responsibilities, such as Reviewer or Administrator, and associated only with relevant use cases rather than every available function.",
      reference: "IT0037 Module 4 — Use-Case Diagrams and Actor Identification; OMG UML 2.5.1."
    },
    {
      id: "q012",
      type: "multiple_choice",
      question: "A sequence diagram shows a certificate being delivered before the payment service returns confirmation. What should the model reviewer do?",
      options: [
        "Keep the order because diagrams are not time-oriented",
        "Delete the payment lifeline",
        "Reorder messages so delivery follows confirmed payment",
        "Move payment confirmation into a class attribute only"
      ],
      correctAnswer: 2,
      explanation: "Sequence diagrams represent interactions and message ordering among participants. If confirmed payment is a prerequisite for certificate delivery, the payment confirmation must occur before the delivery message. Correcting the sequence ensures that the modeled interaction satisfies the required business rule.",
      reference: "IT0037 Module 4 — Sequence Diagrams and Interaction Modeling; OMG UML 2.5.1."
    },
    {
      id: "q013",
      type: "multiple_choice",
      question: "One model uses 'Student No.' while another uses 'Learner ID' for the same institutional identifier. What should the analyst do?",
      options: [
        "Standardize canonical name, aliases, domain, and meaning across models",
        "Create two database fields to preserve each label",
        "Replace both terms with a generic word such as Data",
        "Keep both terms without explanation"
      ],
      correctAnswer: 0,
      explanation: "When different labels represent the same data concept, the analyst should establish a canonical name and document recognized aliases. The data dictionary should also define its meaning, format, and value domain. This preserves semantic consistency and prevents unnecessary duplication across models.",
      reference: "IT0037 Module 4 — Data Dictionaries, Naming Standards, and Cross-Model Consistency."
    },
    {
      id: "q014",
      type: "multiple_choice",
      question: "A level-0 DFD sends an 'Approved Request' flow directly from the Approver external entity to the Request Archive data store. What is the defect?",
      options: [
        "Insert a validating process between the entity and data store",
        "Approved data may never be stored",
        "Every DFD flow must connect two external entities",
        "The data store should be drawn outside the system boundary"
      ],
      correctAnswer: 0,
      explanation: "A conventional DFD does not permit a direct data flow between an external entity and an internal data store. A process must receive and handle the incoming data before storing it. A validating process can represent the system's responsibility for checking and recording the approved request.",
      reference: "IT0037 Module 4 — DFD Construction Rules and Valid Data Flows."
    },
    {
      id: "q015",
      type: "multiple_choice",
      question: "Requirement REQ-18 says returned equipment must trigger an inspection record. The DFD stores the return but no model shows inspection creation. What should the team conclude?",
      options: [
        "Leave the gap for implementation testing",
        "Add missing traced behavior and reconcile all related models",
        "Remove REQ-18 to match the diagram",
        "The requirement is automatically satisfied because a data store exists"
      ],
      correctAnswer: 1,
      explanation: "Requirements traceability ensures that approved requirements are represented in the relevant analysis and design artifacts. Recording a return does not automatically demonstrate that an inspection record is created. The missing behavior should be added and related models reconciled with REQ-18.",
      reference: "IT0037 Module 4 — Requirements Traceability and Model Consistency."
    },
    {
      id: "q016",
      type: "multiple_choice",
      question: "A decision table for access approval has two conditions, but it omits the case where identity is verified and authorization has expired. What is the best correction?",
      options: [
        "Replace the decision table with a screen mock-up",
        "Add the missing combination and recheck completeness and consistency",
        "Assume the omitted combination will never occur",
        "Add a note telling developers to decide later"
      ],
      correctAnswer: 1,
      explanation: "Decision tables represent combinations of conditions and their corresponding actions. Omitting a feasible condition combination leaves the decision logic incomplete. The missing case must be added, assigned the appropriate action according to approved requirements, and checked for consistency with other rules.",
      reference: "IT0037 Module 4 — Decision Tables and Business Rule Specifications."
    },
    {
      id: "q017",
      type: "multiple_choice",
      question: "Process 2.0 receives 'Verified Application' and outputs 'Eligibility Result.' Its child diagram receives an additional 'Supervisor Override' from an external entity. What must the team do?",
      options: [
        "Rename the child processes without reviewing flows",
        "Reconcile parent and child flows to restore balance",
        "Ignore the new flow because child diagrams may add any external data",
        "Delete the Eligibility Result from the child diagram"
      ],
      correctAnswer: 1,
      explanation: "DFD balancing requires consistency between the boundary inputs and outputs of a parent process and its decomposition. Introducing an additional external input in the child diagram without representing the corresponding flow at the parent level creates an imbalance. The team must reconcile the diagrams while preserving the approved requirements.",
      reference: "IT0037 Module 4 — DFD Leveling, Decomposition, and Balancing."
    },
    {
      id: "q018",
      type: "multiple_choice",
      question: "A context diagram for an enrollment service shows separate internal processes for validation, payment, and section assignment. What correction is needed?",
      options: [
        "Add every internal data store to the context diagram",
        "Remove all external entities",
        "Replace data-flow labels with implementation technologies",
        "Model one system process with external entities and boundary flows"
      ],
      correctAnswer: 3,
      explanation: "A context diagram represents the entire system as one process and identifies external entities and data flows crossing the system boundary. Internal processes and data stores belong in more detailed DFD levels rather than the context diagram.",
      reference: "IT0037 Module 4 — Context Diagrams and Data Flow Diagram Levels."
    },
    {
      id: "q019",
      type: "multiple_choice",
      question: "The use case refers to a Beneficiary, the DFD sends Recipient Details, and the domain model defines Client with no aliases or mapping. What should the team do?",
      options: [
        "Delete two models and retain the easiest one",
        "Create separate concepts solely to match each label",
        "Keep all terms because different diagrams should use different vocabularies",
        "Standardize or explicitly map concepts across all affected models"
      ],
      correctAnswer: 3,
      explanation: "Cross-model consistency requires identifying whether different terms represent the same concept or genuinely different business concepts. The analyst should standardize equivalent terminology or document explicit mappings and distinctions across use cases, DFDs, data dictionaries, and domain models.",
      reference: "IT0037 Module 4 — Semantic Consistency, Data Dictionaries, and Cross-Model Validation."
    },
    {
      id: "q020",
      type: "multiple_choice",
      question: "A diagramming tool reports no syntax errors, but stakeholders say the modeled approval path is wrong. What is the best conclusion?",
      options: [
        "The stakeholders must be wrong because the tool accepted the diagram",
        "Perform a requirements-traced scenario walkthrough and correct the semantics",
        "Syntax validation replaces peer review and stakeholder validation",
        "The model should be deployed before gathering more evidence"
      ],
      correctAnswer: 1,
      explanation: "Syntactic correctness means that a model follows the formal rules of its notation. Semantic correctness means that it accurately represents the intended business behavior. A diagram may be syntactically valid while modeling the wrong workflow. Requirements-traced scenario walkthroughs and stakeholder validation help identify and correct semantic defects.",
      reference: "IT0037 Module 4 — Model Verification, Stakeholder Validation, and Semantic Consistency."
    }
  ]
});
