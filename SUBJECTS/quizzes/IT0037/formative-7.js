
window.PandoraQuizzes.register({
  id: "IT0037-M07-F07",
  subject: "IT0037",
  module: 7,
  assessmentGroup: "assessment-4",
  coverage: [7],
  title: "Formative Assessment 7",
  kind: "formative",
  version: 1,
  description: "Quality assurance, quality control, software testing, requirements traceability, implementation readiness, accessibility, migration, defect management, and proposal evaluation.",
  createdAt: "2026-11-30T20:37:37+08:00",
  showOnHome: true,
  questions: [
    {
      id: "q001",
      type: "multiple_choice",
      question: "The approved requirement requires consent withdrawal, but the prototype, data model, and evaluation plan omit it. What should the team do before defense?",
      options: [
        "Run a controlled consistency review, correct affected artifacts, update traceability, and record the justified revision",
        "Present the newest artifact and ignore the approved requirement",
        "Keep the contradiction so the panel can choose the preferred design",
        "Remove consent withdrawal from the presentation without stakeholder review"
      ],
      correctAnswer: 0,
      explanation: "Approved requirements must remain consistent across design artifacts, prototypes, data models, and evaluation plans. A controlled consistency review identifies affected components, restores alignment, and documents the revision through requirements traceability and change management.",
      reference: "NASA Systems Engineering Processes and Requirements — Requirements Management and Validation; https://nodis3.gsfc.nasa.gov/displayAll.cfm?Internal_ID=N_PR_7123_001C_&page_name=all"
    },
    {
      id: "q002",
      type: "multiple_choice",
      question: "Before accepting a permit system, authorized clerks complete representative approval, rejection, and correction tasks using agreed criteria. What is the primary purpose of this activity?",
      options: [
        "Measure only whether the screen colors match the style guide",
        "Replace unit and integration testing with user opinions gathered during one demonstration without approved acceptance criteria",
        "Allow developers to redefine business acceptance after the demonstration",
        "Determine whether the system supports the approved business work and is acceptable to its authorized users"
      ],
      correctAnswer: 3,
      explanation: "User Acceptance Testing (UAT) determines whether a system meets agreed business requirements and supports the intended workflows of its authorized users. It complements rather than replaces lower-level technical testing.",
      reference: "ISTQB Certified Tester Foundation Level Syllabus v4.0.1 — Acceptance Testing; https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf"
    },
    {
      id: "q003",
      type: "multiple_choice",
      question: "A panel asks why the design uses a phased rollout instead of direct conversion. Which response is strongest?",
      options: [
        "Avoid discussing limitations because they may weaken the proposal",
        "List the rollout phases and implementation dates without linking them to project evidence, risk thresholds, or exit conditions",
        "Say phased rollout is always the safest method",
        "Cite continuity risk, pilot evidence, resource limits, exit criteria, remaining trade-offs, and the condition for wider rollout"
      ],
      correctAnswer: 3,
      explanation: "A defensible implementation strategy connects the selected rollout method to operational risks, available resources, evidence, and measurable readiness conditions. Phased rollout can limit disruption, but it also introduces coordination costs and other trade-offs that must be acknowledged.",
      reference: "NASA Systems Engineering Handbook — Product Transition and Technical Risk Management; https://www.nasa.gov/reference/system-engineering-handbook-appendix/"
    },
    {
      id: "q004",
      type: "multiple_choice",
      question: "A new scheduling service changes approval roles, but the plan provides one generic video and no escalation path. Which improvement is strongest?",
      options: [
        "Provide role-based practice, readiness checks, job aids, communication, support ownership, and escalation routes",
        "Add more promotional graphics to the generic video",
        "Limit training to developers because they understand the system best",
        "Require users to discover the changed roles after launch"
      ],
      correctAnswer: 0,
      explanation: "Organizational readiness requires preparing users for their specific responsibilities. Role-based training, practical exercises, documented procedures, readiness evaluation, and established support channels help users adopt changed workflows safely and effectively.",
      reference: "NASA Systems Engineering Handbook — Product Transition and Operational Readiness."
    },
    {
      id: "q005",
      type: "multiple_choice",
      question: "The proposal portfolio contains diagrams and mock-ups but no governed requirements baseline, quality criteria, risk roadmap, or implementation assumptions. What is the main handoff risk?",
      options: [
        "The next team cannot reliably build, evaluate, or operate the intended solution because key decisions and acceptance evidence are missing",
        "The portfolio may be shorter than expected and therefore appear less detailed to reviewers during the final presentation",
        "The panel may ask for a different color palette",
        "The presentation may contain too little animation"
      ],
      correctAnswer: 0,
      explanation: "An effective project handoff requires more than visual design artifacts. The receiving team needs approved requirements, measurable quality expectations, documented risks, implementation assumptions, and decision records to build and evaluate the intended solution consistently.",
      reference: "NASA Systems Engineering Processes and Requirements — Technical Data Management and Requirements Management."
    },
    {
      id: "q006",
      type: "multiple_choice",
      question: "Functional tests pass, but the release has no rollback owner, backup verification, support route, or approved cutover checklist. What is the sound release decision?",
      options: [
        "Release because functional success proves complete readiness",
        "Deploy first and ask users to design recovery procedures during an outage",
        "Delete the missing activities from scope so the checklist appears complete",
        "Hold the release until the operational gaps are resolved or formally governed as accepted residual risk"
      ],
      correctAnswer: 3,
      explanation: "Passing functional tests does not establish complete operational readiness. Backup verification, rollback procedures, assigned responsibilities, and approved cutover activities are necessary release considerations. Unresolved risks must be addressed or explicitly accepted by the appropriate authority.",
      reference: "NASA Systems Engineering Handbook — Product Transition, Operational Readiness, and Risk Management."
    },
    {
      id: "q007",
      type: "multiple_choice",
      question: "An enrollment field accepts 1 to 30 units. Which small test set provides the clearest boundary evidence?",
      options: [
        "Test 15 units four times because it is the most common value",
        "Ask users whether the field seems reasonable without entering data",
        "Test 0, 1, 30, and 31 units and record the permitted and rejected outcomes",
        "Test only 30 units because the maximum represents every valid value"
      ],
      correctAnswer: 2,
      explanation: "Boundary Value Analysis tests values near the limits of an input range.\n\n0 = invalid, below the minimum.\n1 = valid minimum.\n30 = valid maximum.\n31 = invalid, above the maximum.\n\nThese values provide evidence that both acceptance and rejection rules work at the boundaries.",
      reference: "ISTQB Certified Tester Foundation Level Syllabus v4.0.1 — Boundary Value Analysis."
    },
    {
      id: "q008",
      type: "multiple_choice",
      question: "Five students praise a portal, yet only two complete the scholarship-submission task without assistance. Which conclusion is strongest?",
      options: [
        "The task result should be ignored because satisfaction is easier to report",
        "The portal is unusable in every context because three participants needed help",
        "Combine task success, errors, time, and participant explanation before judging usability",
        "The positive comments prove the workflow is usable"
      ],
      correctAnswer: 2,
      explanation: "Usability evaluation should consider effectiveness, efficiency, and satisfaction together. Although all five participants expressed positive opinions, only two completed the task independently, producing a 40% unaided completion rate. Task performance and qualitative feedback should be examined together before drawing conclusions.",
      reference: "ISO 9241-11:2018 — Usability: Definitions and Concepts."
    },
    {
      id: "q009",
      type: "multiple_choice",
      question: "A quality matrix lists many tests but cannot show which requirements, risks, or release decisions they support. Which revision is most defensible?",
      options: [
        "Add more test names without changing the missing relationships",
        "Remove requirement identifiers so evaluators can focus on execution",
        "Link each requirement or risk to an indicator, threshold, method, evidence source, result, owner, and decision rule",
        "Sort the tests alphabetically, add execution dates, and treat the resulting list as evidence of complete coverage"
      ],
      correctAnswer: 2,
      explanation: "A quality evaluation matrix should establish traceability between requirements, risks, measurable indicators, test methods, collected evidence, and acceptance decisions. This allows stakeholders to determine whether important requirements have been adequately evaluated.",
      reference: "ISTQB Certified Tester Foundation Level Syllabus v4.0.1 — Traceability Between the Test Basis and Testware."
    },
    {
      id: "q010",
      type: "multiple_choice",
      question: "A team claims its mobile service is reliable. Which criterion makes that claim most testable?",
      options: [
        "Ask the project leader whether the service appears dependable",
        "List every ISO quality characteristic without selecting indicators",
        "State that the service should work well for most users under ordinary conditions and ask the team to monitor complaints later",
        "Specify the workload and period, permitted failure rate, recovery target, evidence source, and action when the threshold is missed"
      ],
      correctAnswer: 3,
      explanation: "A testable reliability requirement specifies measurable performance conditions and acceptance thresholds. Workload, observation period, permitted failures, recovery targets, and evidence sources make reliability objectively assessable and support consistent decisions when requirements are not met.",
      reference: "ISO/IEC 25010:2023 — Product Quality Model, Reliability; ISTQB Foundation Level — Non-Functional Testing."
    },
    {
      id: "q011",
      type: "multiple_choice",
      question: "A public profile page has a severe data-exposure flaw, while a cosmetic defect blocks no task. Which triage statement is strongest?",
      options: [
        "Both defects have identical severity because each requires a code change",
        "The exposure flaw can wait because the page is not part of the login screen",
        "The exposure flaw has high severity and should normally receive urgent priority based on reachability and risk",
        "The cosmetic defect must be fixed first because every visible issue has equal risk"
      ],
      correctAnswer: 2,
      explanation: "Severity describes the impact of a defect, while priority determines the urgency of addressing it. A publicly reachable data-exposure vulnerability can compromise confidentiality and therefore normally requires urgent attention compared with a cosmetic issue that does not affect functionality.",
      reference: "ISTQB Certified Tester Foundation Level Syllabus v4.0.1 — Defect Management and Risk-Based Testing."
    },
    {
      id: "q012",
      type: "multiple_choice",
      question: "During a planning meeting, the team assigns standards reviews, work-product inspection, and execution of test cases. Which allocation uses the quality terms correctly?",
      options: [
        "Quality assurance reviews the process, quality control inspects outputs, and testing executes behavior",
        "Testing replaces process reviews because executing software proves every quality claim",
        "Quality control approves the project budget, while testing writes requirements",
        "Quality assurance begins only after users reject the deployed system"
      ],
      correctAnswer: 0,
      explanation: "Quality assurance focuses on establishing and improving processes that support quality. Quality control evaluates work products against quality requirements. Dynamic testing evaluates software behavior through execution, while static testing can evaluate work products without execution. The first option provides the appropriate allocation for the activities described.",
      reference: "ISTQB Certified Tester Foundation Level Syllabus v4.0.1 — Testing and Quality Assurance; Static and Dynamic Testing."
    },
    {
      id: "q013",
      type: "multiple_choice",
      question: "A tester receives a requirement ID and a short test title but cannot reproduce the evaluation. Which addition is most important?",
      options: [
        "Record only whether the interface looked professional",
        "Replace the requirement ID with the developer's name",
        "Add preconditions, data, steps, expected results, environment, and evidence requirements",
        "Remove the expected result so the evaluator can decide after execution"
      ],
      correctAnswer: 2,
      explanation: "A reproducible test case requires sufficient information for another evaluator to perform the same procedure under comparable conditions. Preconditions, input data, execution steps, expected outcomes, environment details, and evidence requirements enable consistent evaluation.",
      reference: "ISTQB Certified Tester Foundation Level Syllabus v4.0.1 — Test Design, Test Implementation, and Testware."
    },
    {
      id: "q014",
      type: "multiple_choice",
      question: "A proposal title emphasizes blockchain, but the documented problem is slow manual verification and no evidence shows a need for distributed trust. What is the best correction?",
      options: [
        "Align the title and design with the evidenced problem, value, constraints, and justified technology contribution",
        "Keep blockchain because technology names are sufficient justification",
        "Add more emerging technologies so the title appears innovative",
        "Remove the problem evidence from the proposal because it limits the solution and makes the preferred technology difficult to defend"
      ],
      correctAnswer: 0,
      explanation: "Technology selection should follow validated stakeholder needs, documented problems, feasibility constraints, and expected value. Blockchain is not justified merely because it is an emerging technology. Its contribution must address a genuine requirement that warrants its architectural complexity.",
      reference: "NASA Systems Engineering Processes and Requirements — Stakeholder Expectations Definition and Design Solution Definition."
    },
    {
      id: "q015",
      type: "multiple_choice",
      question: "A search response exceeds the approved two-second limit, but the evaluator changes the expected result to five seconds after the run. What is the proper correction?",
      options: [
        "Delete the run so the quality report contains only successful evidence",
        "Restore the approved expectation, retain the actual measurement, mark the result accordingly, and investigate",
        "Keep the revised expectation because observed behavior defines the requirement",
        "Average the two limits and declare the result acceptable"
      ],
      correctAnswer: 1,
      explanation: "Test results must be evaluated against the approved acceptance criteria. Changing the expected result after observing a failure compromises evidence integrity. The original two-second threshold and actual measurement should be retained, the failure recorded, and any proposed requirement change handled through formal change control.",
      reference: "ISTQB Certified Tester Foundation Level Syllabus v4.0.1 — Test Execution, Defect Management, and Configuration Management."
    },
    {
      id: "q016",
      type: "multiple_choice",
      question: "An automated scanner reports no errors on an online form. What should the team do next?",
      options: [
        "Test only on the developer's preferred browser and screen size",
        "Verify keyboard operation, focus order, labels, errors, status announcements, zoom, reflow, and assistive-technology behavior",
        "Declare full accessibility because automation covered the source code",
        "Remove visible labels so only assistive technology reads the form"
      ],
      correctAnswer: 1,
      explanation: "Automated accessibility tools detect only a subset of accessibility problems. Manual evaluation is necessary to assess keyboard navigation, logical focus order, accessible labels, error handling, status messages, responsive reflow, and interactions with assistive technologies.",
      reference: "W3C Web Accessibility Initiative — Accessibility Conformance Challenges; https://www.w3.org/TR/accessibility-conformance-challenges/"
    },
    {
      id: "q017",
      type: "multiple_choice",
      question: "A migration preserves the number of customer rows but changes account relationships and total balances. What does the result show?",
      options: [
        "Row counts alone are insufficient; keys, relationships, totals, classifications, and exceptions must be reconciled",
        "The migration passed because source and target row counts match",
        "The source should be deleted immediately to prevent comparison",
        "The changed balances are acceptable if the interface loads successfully"
      ],
      correctAnswer: 0,
      explanation: "Matching record counts establishes only that the number of records is unchanged. Migration validation must also verify relational integrity, key mappings, business classifications, financial totals, and exception handling. Incorrect relationships and balances indicate that data integrity has not been preserved.",
      reference: "System Implementation and Data Migration — Data Integrity, Reconciliation, and Validation."
    },
    {
      id: "q018",
      type: "multiple_choice",
      question: "A developer reports that a duplicate-payment defect is fixed. What should happen before closure?",
      options: [
        "Erase the original report so the release record shows no failures",
        "Retest the failed case, run relevant regression checks, preserve evidence, and record the closure decision",
        "Close the defect immediately because code was changed",
        "Change the defect to a training issue without reviewing the correction"
      ],
      correctAnswer: 1,
      explanation: "Confirmation testing verifies whether the original defect has been corrected. Regression testing evaluates whether the correction introduces unintended problems elsewhere. Relevant evidence must be preserved before recording and approving defect closure.",
      reference: "ISTQB Certified Tester Foundation Level Syllabus v4.0.1 — Confirmation Testing, Regression Testing, and Defect Management."
    },
    {
      id: "q019",
      type: "multiple_choice",
      question: "After changing the tax-calculation rule, the team verifies the corrected case and reruns invoice, refund, and reporting tests. What evidence is being collected?",
      options: [
        "Only usability evidence because users can see the totals",
        "Migration evidence because historical records exist",
        "Acceptance evidence that replaces all lower-level tests",
        "Retest evidence for the correction and regression evidence for affected behavior"
      ],
      correctAnswer: 3,
      explanation: "Retesting or confirmation testing checks whether the changed tax-calculation rule produces the intended correction. Regression testing checks related functionality, including invoicing, refunds, and reporting, for unintended consequences caused by that change.",
      reference: "ISTQB Certified Tester Foundation Level Syllabus v4.0.1 — Confirmation Testing and Regression Testing."
    },
    {
      id: "q020",
      type: "multiple_choice",
      question: "A requirement states that supervisors may export case files, while analysts may view but not export them. Which test evidence is most relevant?",
      options: [
        "Show allowed supervisor export, denied analyst export, audit records, and protected file handling",
        "Count the number of buttons displayed on the export page",
        "Verify that the database table names follow a naming convention",
        "Demonstrate that both roles can open the dashboard"
      ],
      correctAnswer: 0,
      explanation: "Role-based access control must enforce permissions according to assigned roles. Testing should verify both authorized and unauthorized actions: supervisors can export, analysts cannot export, and access decisions are appropriately enforced. Audit records and secure handling of exported files provide additional evidence of accountability and confidentiality.",
      reference: "NIST Role-Based Access Control Model — Authorization and Role Permissions; OWASP Web Security Testing Guide — Authorization Testing."
    }
  ]
});
