
window.PandoraQuizzes.register({
  id: "IT0035-M6-FORMATIVE-06",
  subject: "IT0035",
  module: 6,
  assessmentGroup: "assessment-3",
  title: "Formative Assessment 6",
  kind: "formative",
  version: 1,
  description: "20-item formative assessment covering system vulnerabilities, survivability, operating system security, malware, attacks, spoofing, and phishing.",
  createdAt: "2026-11-30T04:59:00+08:00",
  showOnHome: true,

  questions: [
    {
      id: "q1",
      type: "multiple_choice",
      question: "Which among the given is a vulnerability of a LAN connected without internet?",
      options: [
        "FTP",
        "Sniffers",
        "Web Servers",
        "Email"
      ],
      correctAnswer: 1,
      explanation: "Sniffers can capture network traffic within a local area network, even without an Internet connection. An isolated LAN can still be vulnerable to internal traffic interception.",
      reference: "Formative 6 - Network Vulnerabilities"
    },
    {
      id: "q2",
      type: "multiple_choice",
      question: "Which of the configurations is vulnerable to “Sniffers”?",
      options: [
        "Desktop Computer without E-mail",
        "Desktop Computer without internet",
        "Laptop without Internet",
        "LAN connected with or without Internet"
      ],
      correctAnswer: 3,
      explanation: "Network sniffers monitor packets traveling across a network. A LAN can be affected regardless of whether it is connected to the Internet.",
      reference: "Formative 6 - Packet Sniffing"
    },
    {
      id: "q3",
      type: "multiple_choice",
      question: "\"virus\" is a vulnerability of which configuration?",
      options: [
        "Single Computer (without E-mail or internet)",
        "Laptop with E-mail",
        "all of these",
        "LAN connected with internet"
      ],
      correctAnswer: 2,
      explanation: "Viruses can reach computers through infected removable media, files, software, and network transfers. Internet connectivity and email are not required for every infection. Technically, a virus is a threat rather than a vulnerability, but 'all of these' is the source assessment's answer.",
      reference: "Formative 6 - Computer Viruses"
    },
    {
      id: "q4",
      type: "multiple_choice",
      question: "Which of the given is an example strategy of the key property “Recover of essential and full services after attack”?",
      options: [
        "access controls",
        "integrity checking",
        "Encryption",
        "contingency planning"
      ],
      correctAnswer: 3,
      explanation: "Contingency planning prepares an organization to restore critical operations and services following an attack or disruption.",
      reference: "Formative 6 - Recovery and Survivability"
    },
    {
      id: "q5",
      type: "multiple_choice",
      question: "Which of the following example strategies does not belong to the key property “Recover of essential and full services after attack”?",
      options: [
        "all of these",
        "intrusion detection",
        "authentication",
        "encryption"
      ],
      correctAnswer: 0,
      explanation: "Intrusion detection mainly supports identifying attacks, while authentication and encryption primarily help prevent unauthorized access and protect information. None is principally a service-recovery strategy in the assessment's classification.",
      reference: "Formative 6 - Recovery Strategies"
    },
    {
      id: "q6",
      type: "multiple_choice",
      question: "Which of the following example strategies does not belong to the key property “Resistance to attacks”?",
      options: [
        "authentication",
        "access controls",
        "encryption",
        "intrusion detection"
      ],
      correctAnswer: 3,
      explanation: "Intrusion detection primarily identifies suspicious or malicious activity. Authentication, access controls, and encryption are more directly associated with resisting attacks.",
      reference: "Formative 6 - Resistance to Attacks"
    },
    {
      id: "q7",
      type: "multiple_choice",
      question: "What is the “ease of protection” of a LAN connected with internet?",
      options: [
        "low",
        "none of these",
        "high",
        "medium"
      ],
      correctAnswer: 0,
      explanation: "An Internet-connected LAN has additional exposure to external threats, making protection more complex than for an isolated network. The assessment classifies its ease of protection as low.",
      reference: "Formative 6 - Network Security Configurations"
    },
    {
      id: "q8",
      type: "multiple_choice",
      question: "Which of these are the key properties of a survivable system?",
      options: [
        "Resistance to attacks",
        "all of the above",
        "Recognition of attacks and resulting damage",
        "Recovery of essential services after an attack"
      ],
      correctAnswer: 1,
      explanation: "The three key properties are resistance to attacks, recognition of attacks and their effects, and recovery of essential services after an attack.",
      reference: "Formative 6 - Survivable Systems"
    },
    {
      id: "q9",
      type: "multiple_choice",
      question: "What is the “Relative risk” of a LAN connected with internet?",
      options: [
        "low",
        "High",
        "medium",
        "none of these"
      ],
      correctAnswer: 1,
      explanation: "Internet-connected networks are exposed to additional external threats and attack opportunities. The assessment categorizes their relative risk as high.",
      reference: "Formative 6 - Relative Network Risk"
    },
    {
      id: "q10",
      type: "multiple_choice",
      question: "__________ must be on guard to arm their operating systems with all available defense against attack.",
      options: [
        "System Analyst",
        "System Administrators",
        "Programmers",
        "Project Managers"
      ],
      correctAnswer: 1,
      explanation: "System administrators are responsible for managing and securing operating systems, including configuring protective measures, applying updates, and monitoring systems.",
      reference: "Formative 6 - Operating System Security"
    },
    {
      id: "q11",
      type: "true_false",
      question: "Antivirus softwares combat viruses.",
      correctAnswer: true,
      explanation: "Antivirus software helps detect, block, quarantine, and remove computer viruses and other recognized malware.",
      reference: "Formative 6 - Antivirus Software"
    },
    {
      id: "q12",
      type: "true_false",
      question: "Blended threats are considered as intentional attacks.",
      correctAnswer: true,
      explanation: "Blended threats combine multiple attack techniques, such as exploiting vulnerabilities, spreading malware, and using social engineering, to compromise systems.",
      reference: "Formative 6 - Blended Threats"
    },
    {
      id: "q13",
      type: "true_false",
      question: "Security breach can happen due to uneducated users and unauthorized access to system resources",
      correctAnswer: true,
      explanation: "Insufficient security awareness can lead to unsafe actions or successful social engineering. Unauthorized access to system resources can also cause security breaches.",
      reference: "Formative 6 - Security Breaches"
    },
    {
      id: "q14",
      type: "multiple_choice",
      question: "These refer to entering systems by guessing authentic passwords.",
      options: [
        "Repeated trials",
        "Browsing",
        "Trap Doors",
        "Phishing"
      ],
      correctAnswer: 0,
      explanation: "Repeated trials refer to attempts to gain access by trying passwords until a valid one is found. This is associated with password guessing and brute-force attacks.",
      reference: "Formative 6 - Password Attacks"
    },
    {
      id: "q15",
      type: "true_false",
      question: "Worm is a program to use to enhance the speed of your computer.",
      correctAnswer: false,
      explanation: "A computer worm is self-replicating malware that can spread between systems. It is not designed to improve computer performance and can consume resources or cause damage.",
      reference: "Formative 6 - Computer Worms"
    },
    {
      id: "q16",
      type: "multiple_choice",
      question: "These refers to an unspecified and undocumented entry point to the system.",
      options: [
        "Wire Tapping",
        "Browsing",
        "Repeated trials",
        "Trap doors"
      ],
      correctAnswer: 3,
      explanation: "A trap door, also called a backdoor, is a hidden or undocumented way to access a system while bypassing normal access controls.",
      reference: "Formative 6 - Trap Doors"
    },
    {
      id: "q17",
      type: "multiple_choice",
      question: "It is when an unauthorized users gain access to search through secondary storage directories or files for information they should not have the privilege to read.",
      options: [
        "Browsing",
        "Denial of Service (DoS) attack",
        "Wire Tapping",
        "Trap doors"
      ],
      correctAnswer: 0,
      explanation: "Browsing refers to unauthorized examination of files, directories, or stored information that the user does not have permission to access.",
      reference: "Formative 6 - Unauthorized Browsing"
    },
    {
      id: "q18",
      type: "true_false",
      question: "Vishing is similar to smishing except that the victims receive a voice mail telling them to call a phone number or access a website.",
      correctAnswer: true,
      explanation: "Vishing is voice-based phishing that may use phone calls or voicemail messages to trick victims into providing information or visiting malicious websites. Smishing uses SMS messages.",
      reference: "Formative 6 - Vishing and Smishing"
    },
    {
      id: "q19",
      type: "true_false",
      question: "Hoax site is an example of spoofing",
      correctAnswer: true,
      explanation: "A fraudulent website can impersonate a legitimate service or organization, making it an example of website spoofing. Not every deceptive or hoax website necessarily involves impersonation.",
      reference: "Formative 6 - Website Spoofing"
    },
    {
      id: "q20",
      type: "true_false",
      question: "Vishing is a type of phishing that involves the use of short messages service (SMS) texting.",
      correctAnswer: false,
      explanation: "Smishing uses SMS text messages for phishing. Vishing uses voice communication, such as phone calls or voicemail.",
      reference: "Formative 6 - Phishing Techniques"
    }
  ]
});
