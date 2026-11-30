
window.PandoraQuizzes.register({
  id: "IT0035-M06-S03",
  subject: "IT0035",
  module: 6,
  assessmentGroup: "assessment-3",
  coverage: [5, 6],
  title: "Summative Assessment 3",
  kind: "summative",
  version: 1,
  description: "Mass storage management, free-space management, disk scheduling algorithms, operating system security, malware, phishing, and system survivability.",
  createdAt: "2026-11-30T20:19:48+08:00",
  showOnHome: true,
  questions: [
    {
      id: "q001",
      type: "multiple_choice",
      question: "How many bits represent each block in a Bit vector?",
      options: [
        "double bit",
        "single bit",
        "triple bit",
        "quadruple bit"
      ],
      correctAnswer: 1,
      explanation: "A bit vector, also called a bitmap, uses one bit to represent the allocation status of each disk block. The bit indicates whether the corresponding block is free or occupied.",
      reference: "Operating System Concepts — File-System Implementation, Free-Space Management; https://cu-cs-os-courses.github.io/base-camp-academy/lectures/20-file-system-implementation.html"
    },
    {
      id: "q002",
      type: "multiple_choice",
      question: "Another approach to space management where rather than keeping a list of n free disk addresses, the system keeps the address of the first free block and the number n of free contiguous blocks that follow the first block.",
      options: [
        "Countering",
        "separating",
        "Ordering",
        "Counting"
      ],
      correctAnswer: 3,
      explanation: "Counting represents a contiguous sequence of free blocks using its starting block address and the number of blocks in the sequence. This reduces the number of entries needed to track free disk space.",
      reference: "Operating System Concepts — Free-Space Management, Counting."
    },
    {
      id: "q003",
      type: "true_false",
      question: "The main requirement of secondary storage is to be able to store very large amount of data permanently.",
      correctAnswer: true,
      explanation: "Secondary storage provides persistent, nonvolatile storage for large quantities of data. Information remains stored even after the computer is powered off.",
      reference: "Operating System Concepts — Mass-Storage Structure."
    },
    {
      id: "q004",
      type: "multiple_choice",
      question: "In a bit vector if the bit is not free the bit is?",
      options: [
        "0",
        "2",
        "1",
        "3"
      ],
      correctAnswer: 2,
      explanation: "Under the convention where 0 means free and 1 means allocated, an occupied block is represented by 1. This is the convention assumed by the original selected answer. However, some operating system textbooks use the opposite convention, where 1 means free and 0 means allocated. The question does not explicitly specify which convention applies.",
      reference: "Free-Space Management, Bit Vector; https://ebooks.inflibnet.ac.in/csp3/chapter/file-allocation-methods/; original assessment, page 1."
    },
    {
      id: "q005",
      type: "multiple_choice",
      question: "_______ disk scheduling algorithm is sometimes called the elevator algorithm",
      options: [
        "Shortest Seek Time First",
        "LOOK",
        "First Come, First Served",
        "SCAN"
      ],
      correctAnswer: 3,
      explanation: "SCAN is known as the elevator algorithm because the disk head services pending requests while moving in one direction, reaches the disk boundary, and then reverses direction.",
      reference: "Operating System Concepts — SCAN Disk Scheduling."
    },
    {
      id: "q006",
      type: "multiple_choice",
      question: "It is when before a computer make use of a new disk, the disk must be broken into the sectors that the computer can understand.",
      options: [
        "Boot block",
        "Bad Block",
        "tape formatting",
        "Disk formatting"
      ],
      correctAnswer: 3,
      explanation: "Physical or low-level disk formatting establishes sectors that can be recognized by the disk controller. Modern hard drives generally undergo physical formatting during manufacturing.",
      reference: "Operating System Concepts — Disk Management and Disk Formatting."
    },
    {
      id: "q007",
      type: "true_false",
      question: "First Come, First Served is the simplest form of disk scheduling",
      correctAnswer: true,
      explanation: "FCFS processes disk requests in their original arrival order. It does not require selecting requests according to head distance or movement direction.",
      reference: "Operating System Concepts — FCFS Disk Scheduling."
    },
    {
      id: "q008",
      type: "multiple_choice",
      question: "The _______ disk scheduling selects the request with the minimum seek time from the current head position.",
      options: [
        "C-Scan",
        "SCAN",
        "LOOK",
        "Shortest Seek Time First"
      ],
      correctAnswer: 3,
      explanation: "Shortest Seek Time First (SSTF) selects the pending request requiring the least seek time from the current disk head position. In simplified exercises, seek time is represented by the distance between tracks.",
      reference: "Operating System Concepts — SSTF Disk Scheduling."
    },
    {
      id: "q009",
      type: "true_false",
      question: "Disks are rigid metal or glass platters covered with magnetic recording material.",
      correctAnswer: true,
      explanation: "Traditional magnetic hard disks contain rigid platters made from materials such as aluminum or glass and coated with magnetic recording material. This description applies specifically to magnetic hard disks.",
      reference: "Operating System Concepts — Magnetic Disk Structure."
    },
    {
      id: "q010",
      type: "true_false",
      question: "Floppy disks are disks coated with a hard surface, so the read-write head scans it directly on the disk surface without destroying the data.",
      correctAnswer: false,
      explanation: "Floppy disks use flexible magnetic recording media rather than rigid hard-disk platters. Although floppy disk heads may contact the recording surface, the statement's description of the medium as a hard surface is inaccurate.",
      reference: "Operating System Concepts — Magnetic Storage Media."
    },
    {
      id: "q011",
      type: "multiple_choice",
      question: "Directions: Given the following track requests in the disk queue compute for the total head movement (THM) of the R/W Head 23, 89, 32, 42, 87. Consider that the read write head is positioned at location 50. Compute for the total head movement for a 100 (0 - 99) track disk for each disk scheduling algorithm.\n\nUsing FCFS, what is the last served track request?",
      options: [
        "track 0",
        "track 100",
        "track 87",
        "track 99"
      ],
      correctAnswer: 2,
      explanation: "FCFS follows the original request order.\n\nHead movement: 50 → 23 → 89 → 32 → 42 → 87.\n\nThe last serviced request is track 87.\nTHM = 27 + 66 + 57 + 10 + 45 = 205 tracks.",
      reference: "Supplied assessment, page 3; independently computed FCFS disk scheduling."
    },
    {
      id: "q012",
      type: "multiple_choice",
      question: "Directions: Given the following track requests in the disk queue compute for the total head movement (THM) of the R/W Head 23, 89, 32, 42, 87. Consider that the read write head is positioned at location 50. Compute for the total head movement for a 100 (0 - 99) track disk for each disk scheduling algorithm.\n\nUsing SSTF, how many THM?",
      options: [
        "130 tracks",
        "95 tracks",
        "94 tracks",
        "93 tracks"
      ],
      correctAnswer: 3,
      explanation: "SSTF selects the closest pending request at every step.\n\nHead movement: 50 → 42 → 32 → 23 → 87 → 89.\n\nTHM = 8 + 10 + 9 + 64 + 2 = 93 tracks.",
      reference: "Supplied assessment, page 4; independently computed SSTF disk scheduling."
    },
    {
      id: "q013",
      type: "multiple_choice",
      question: "Directions: Given the following track requests in the disk queue compute for the total head movement (THM) of the R/W Head 23, 89, 32, 42, 87. Consider that the read write head is positioned at location 50. Compute for the total head movement for a 100 (0 - 99) track disk for each disk scheduling algorithm.\n\nUsing C-SCAN (going lower tracks direction), how many THM?",
      options: [
        "161 tracks",
        "192 tracks",
        "180 tracks",
        "130 tracks"
      ],
      correctAnswer: 0,
      explanation: "C-SCAN services requests in one direction only. When the head reaches track 0, it returns to track 99 and continues servicing requests toward lower tracks.\n\nHead movement: 50 → 42 → 32 → 23 → 0 → 99 → 89 → 87.\n\nTHM = 8 + 10 + 9 + 23 + 99 + 10 + 2 = 161 tracks.\n\nThe circular return movement is included in the total.",
      reference: "Supplied assessment, page 4; independently computed C-SCAN disk scheduling; https://sercankulcu.github.io/files/os/notes/Chapter_11_Input_Output_Lecture_Notes.html"
    },
    {
      id: "q014",
      type: "multiple_choice",
      question: "Directions: Given the following track requests in the disk queue compute for the total head movement (THM) of the R/W Head 23, 89, 32, 42, 87. Consider that the read write head is positioned at location 50. Compute for the total head movement for a 100 (0 - 99) track disk for each disk scheduling algorithm.\n\nUsing LOOK (going higher tracks direction), what is the first served track request?",
      options: [
        "track 87",
        "track 24",
        "track 100",
        "track 99"
      ],
      correctAnswer: 0,
      explanation: "LOOK initially services pending requests toward higher tracks.\n\nHead movement: 50 → 87 → 89 → 42 → 32 → 23.\n\nTrack 87 is the first pending request above the initial head position.",
      reference: "Supplied assessment, page 5; independently computed LOOK disk scheduling."
    },
    {
      id: "q015",
      type: "multiple_choice",
      question: "Directions: Given the following track requests in the disk queue compute for the total head movement (THM) of the R/W Head 5, 16, 13, 30, 46. Consider that the read write head is positioned at location 25. Compute for the total head movement for a 50 (0 - 49) track disk for each disk scheduling algorithm.\n\nUsing LOOK (going lower tracks direction), how many THM?",
      options: [
        "70 tracks",
        "72 tracks",
        "61 tracks",
        "71 tracks"
      ],
      correctAnswer: 2,
      explanation: "LOOK moves toward lower tracks until it reaches the lowest pending request, then reverses direction.\n\nHead movement: 25 → 16 → 13 → 5 → 30 → 46.\n\nTHM = 9 + 3 + 8 + 25 + 16 = 61 tracks.",
      reference: "Supplied assessment, page 5; independently computed LOOK disk scheduling."
    },
    {
      id: "q016",
      type: "multiple_choice",
      question: "Directions: Given the following track requests in the disk queue compute for the total head movement (THM) of the R/W Head 23, 89, 32, 42, 87. Consider that the read write head is positioned at location 50. Compute for the total head movement for a 100 (0 - 99) track disk for each disk scheduling algorithm.\n\nUsing LOOK (going lower tracks direction), what is the first served track request?",
      options: [
        "track 24",
        "track 0",
        "track 16",
        "track 42"
      ],
      correctAnswer: 3,
      explanation: "LOOK initially moves toward lower tracks.\n\nHead movement: 50 → 42 → 32 → 23 → 87 → 89.\n\nThe first pending request encountered below track 50 is track 42.",
      reference: "Supplied assessment, page 6; independently computed LOOK disk scheduling."
    },
    {
      id: "q017",
      type: "multiple_choice",
      question: "Directions: Given the following track requests in the disk queue compute for the total head movement (THM) of the R/W Head 5, 16, 13, 30, 46. Consider that the read write head is positioned at location 25. Compute for the total head movement for a 50 (0 - 49) track disk for each disk scheduling algorithm.\n\nUsing FCFS, how many THM?",
      options: [
        "69 tracks",
        "70 tracks",
        "67 tracks",
        "68 tracks"
      ],
      correctAnswer: 2,
      explanation: "FCFS follows the original order of requests.\n\nHead movement: 25 → 5 → 16 → 13 → 30 → 46.\n\nTHM = 20 + 11 + 3 + 17 + 16 = 67 tracks.",
      reference: "Supplied assessment, page 6; independently computed FCFS disk scheduling."
    },
    {
      id: "q018",
      type: "multiple_choice",
      question: "Directions: Given the following track requests in the disk queue compute for the total head movement (THM) of the R/W Head 23, 89, 32, 42, 87. Consider that the read write head is positioned at location 50. Compute for the total head movement for a 100 (0 - 99) track disk for each disk scheduling algorithm.\n\nUsing LOOK (going lower tracks direction), how many THM?",
      options: [
        "94 tracks",
        "90 tracks",
        "93 tracks",
        "95 tracks"
      ],
      correctAnswer: 2,
      explanation: "LOOK reverses direction at the lowest pending request rather than traveling to track 0.\n\nHead movement: 50 → 42 → 32 → 23 → 87 → 89.\n\nTHM = 8 + 10 + 9 + 64 + 2 = 93 tracks.",
      reference: "Supplied assessment, page 7; independently computed LOOK disk scheduling."
    },
    {
      id: "q019",
      type: "multiple_choice",
      question: "Directions: Given the following track requests in the disk queue compute for the total head movement (THM) of the R/W Head 23, 89, 32, 42, 87. Consider that the read write head is positioned at location 50. Compute for the total head movement for a 100 (0 - 99) track disk for each disk scheduling algorithm.\n\nUsing SSTF, what is the first served track request?",
      options: [
        "track 32",
        "track 89",
        "track 0",
        "track 42"
      ],
      correctAnswer: 3,
      explanation: "The distances from track 50 are:\nTrack 23 = 27 tracks.\nTrack 89 = 39 tracks.\nTrack 32 = 18 tracks.\nTrack 42 = 8 tracks.\nTrack 87 = 37 tracks.\n\nTrack 42 has the shortest distance and is therefore serviced first.",
      reference: "Supplied assessment, page 7; independently computed SSTF disk scheduling."
    },
    {
      id: "q020",
      type: "multiple_choice",
      question: "Directions: Given the following track requests in the disk queue compute for the total head movement (THM) of the R/W Head 23, 89, 32, 42, 87. Consider that the read write head is positioned at location 50. Compute for the total head movement for a 100 (0 - 99) track disk for each disk scheduling algorithm.\n\nUsing C-SCAN (going lower tracks direction), what is the shortest distance between 2 tracks?",
      options: [
        "5 tracks",
        "3 tracks",
        "2 tracks",
        "1 track"
      ],
      correctAnswer: 2,
      explanation: "C-SCAN head movement: 50 → 42 → 32 → 23 → 0 → 99 → 89 → 87.\n\nIndividual movements: 8, 10, 9, 23, 99, 10, and 2 tracks.\n\nThe shortest movement is from track 89 to track 87, a distance of 2 tracks.",
      reference: "Supplied assessment, page 8; independently computed C-SCAN disk scheduling."
    },
    {
      id: "q021",
      type: "multiple_choice",
      question: "Directions: Given the following track requests in the disk queue compute for the total head movement (THM) of the R/W Head 23, 89, 32, 42, 87. Consider that the read write head is positioned at location 50. Compute for the total head movement for a 100 (0 - 99) track disk for each disk scheduling algorithm.\n\nUsing SCAN (heading towards 0 point), what is the last served track request?",
      options: [
        "track 99",
        "track 87",
        "track 0",
        "track 89"
      ],
      correctAnswer: 3,
      explanation: "SCAN initially services requests toward track 0, reaches the boundary, and reverses direction.\n\nHead movement: 50 → 42 → 32 → 23 → 0 → 87 → 89.\n\nThe last pending request serviced is track 89. Tracks 0 and 99 are boundaries, not pending requests.",
      reference: "Supplied assessment, page 8; independently computed SCAN disk scheduling."
    },
    {
      id: "q022",
      type: "multiple_choice",
      question: "Directions: Given the following track requests in the disk queue compute for the total head movement (THM) of the R/W Head 23, 89, 32, 42, 87. Consider that the read write head is positioned at location 50. Compute for the total head movement for a 100 (0 - 99) track disk for each disk scheduling algorithm.\n\nUsing SSTF, what is the last served track request?",
      options: [
        "track 0",
        "track 89",
        "track 99",
        "track 87"
      ],
      correctAnswer: 1,
      explanation: "SSTF repeatedly selects the nearest pending track.\n\nHead movement: 50 → 42 → 32 → 23 → 87 → 89.\n\nTrack 89 is the last serviced request.",
      reference: "Supplied assessment, page 9; independently computed SSTF disk scheduling."
    },
    {
      id: "q023",
      type: "multiple_choice",
      question: "Directions: Given the following track requests in the disk queue compute for the total head movement (THM) of the R/W Head 23, 89, 32, 42, 87. Consider that the read write head is positioned at location 50. Compute for the total head movement for a 100 (0 - 99) track disk for each disk scheduling algorithm.\n\nUsing SCAN (heading towards 0 point), what is the first served track from the initial head position?",
      options: [
        "track 32",
        "track 87",
        "track 24",
        "track 42"
      ],
      correctAnswer: 3,
      explanation: "SCAN initially moves toward track 0.\n\nHead movement: 50 → 42 → 32 → 23 → 0 → 87 → 89.\n\nTrack 42 is the first pending request encountered in the specified direction.",
      reference: "Supplied assessment, page 9; independently computed SCAN disk scheduling."
    },
    {
      id: "q024",
      type: "multiple_choice",
      question: "Directions: Given the following track requests in the disk queue compute for the total head movement (THM) of the R/W Head 23, 89, 32, 42, 87. Consider that the read write head is positioned at location 50. Compute for the total head movement for a 100 (0 - 99) track disk for each disk scheduling algorithm.\n\nUsing C-LOOK (going higher tracks direction), how many THM?",
      options: [
        "129 tracks",
        "125 tracks",
        "59 tracks",
        "124 tracks"
      ],
      correctAnswer: 3,
      explanation: "C-LOOK services requests toward higher tracks, then jumps from the highest pending request to the lowest pending request.\n\nHead movement: 50 → 87 → 89 → 23 → 32 → 42.\n\nTHM = 37 + 2 + 66 + 9 + 10 = 124 tracks.\n\nThe circular movement from track 89 to track 23 is included.",
      reference: "Supplied assessment, page 10; independently computed C-LOOK disk scheduling."
    },
    {
      id: "q025",
      type: "multiple_choice",
      question: "Directions: Given the following track requests in the disk queue compute for the total head movement (THM) of the R/W Head 23, 89, 32, 42, 87. Consider that the read write head is positioned at location 50. Compute for the total head movement for a 100 (0 - 99) track disk for each disk scheduling algorithm.\n\nUsing LOOK (going higher tracks direction), what is the last served track request?",
      options: [
        "track 99",
        "track 23",
        "track 32",
        "track 39"
      ],
      correctAnswer: 1,
      explanation: "LOOK first services higher-track requests, then reverses at the highest pending request.\n\nHead movement: 50 → 87 → 89 → 42 → 32 → 23.\n\nTrack 23 is the last serviced request.\nTHM = 37 + 2 + 47 + 10 + 9 = 105 tracks.",
      reference: "Supplied assessment, page 10; independently computed LOOK disk scheduling."
    },
    {
      id: "q026",
      type: "multiple_choice",
      question: "Software to combat viruses that can be preventive, diagnostic, or both.",
      options: [
        "Firewalls",
        "Fireballs",
        "Antivirus software",
        "Shieldware"
      ],
      correctAnswer: 2,
      explanation: "Antivirus software helps prevent, detect, quarantine, and remove malicious software. It can perform preventive protection and diagnostic scanning.",
      reference: "NIST Small Business Cybersecurity Glossary; https://www.nist.gov/itl/smallbusinesscyber/training/glossary"
    },
    {
      id: "q027",
      type: "true_false",
      question: "\"Resistance to attacks\" is not one of the key properties of a survivable system",
      correctAnswer: false,
      explanation: "Resistance to attacks is a fundamental property of a survivable system. Other key properties include recognition of attacks and recovery of services.",
      reference: "Carnegie Mellon Software Engineering Institute — Survivable Network Analysis Method; https://www.sei.cmu.edu/library/survivable-network-analysis-method/"
    },
    {
      id: "q028",
      type: "multiple_choice",
      question: "It is a variation of phishing in which the phisher sends fake emails to a certain organization's employees.",
      options: [
        "Spare-Phishing",
        "Smishing",
        "Spear-Phishing",
        "Vishing"
      ],
      correctAnswer: 2,
      explanation: "Spear phishing targets specific individuals, groups, or organizations. Smishing uses text messages, while vishing uses voice communications.",
      reference: "MITRE ATT&CK — Phishing, T1566; https://attack.mitre.org/techniques/T1566/"
    },
    {
      id: "q029",
      type: "true_false",
      question: "The \"Ease of protection\" of a LAN connected (without Internet) is \"Low\"",
      correctAnswer: false,
      explanation: "A LAN without Internet connectivity generally has fewer externally reachable attack paths than an Internet-connected network. In the apparent classroom comparison, its ease of protection is not classified as Low. Actual protection difficulty depends on network architecture, configuration, physical access, and internal threats.",
      reference: "Supplied assessment, page 11; network isolation and attack-surface reduction principles. Original course comparison table was not supplied."
    },
    {
      id: "q030",
      type: "multiple_choice",
      question: "It is a malware that disables a computer or smart phone until the victim pays a fee, or ransom",
      options: [
        "Ransomware",
        "Ransomeware",
        "Victimware",
        "Blackmailware"
      ],
      correctAnswer: 0,
      explanation: "Ransomware restricts access to data or systems and demands payment from the victim. It may encrypt files, lock devices, or use other forms of extortion.",
      reference: "NIST Cybersecurity Glossary — Ransomware; https://www.nist.gov/itl/smallbusinesscyber/training/glossary"
    },
    {
      id: "q031",
      type: "true_false",
      question: "Any vulnerability at the Operating System opens the entire system to attacks.",
      correctAnswer: true,
      explanation: "Operating system vulnerabilities can expose critical system resources, processes, and data to exploitation. The intended statement emphasizes the importance of OS security. However, not every vulnerability necessarily results in complete system compromise; impact depends on exploitability, privileges, and security controls.",
      reference: "NIST Cybersecurity Glossary — Operating Systems and Vulnerabilities; supplied assessment, page 12."
    },
    {
      id: "q032",
      type: "true_false",
      question: "A breach of security level does not affect the system's credibility",
      correctAnswer: false,
      explanation: "A security breach can undermine confidence in a system by compromising confidentiality, integrity, or availability. It can also damage organizational reputation and user trust.",
      reference: "Information Security — Confidentiality, Integrity, Availability, and Security Breach Impact."
    },
    {
      id: "q033",
      type: "true_false",
      question: "The less complex and weak the Operating System, the more it is likely to have vulnerabilities to attacks.",
      correctAnswer: false,
      explanation: "The statement combines reduced complexity with weak security. Weak security increases exposure, but reduced complexity does not inherently increase vulnerability. More complex systems may contain additional attack surfaces and implementation errors. Security depends on design, implementation, configuration, and maintenance rather than complexity alone.",
      reference: "Operating System Security — Attack Surface and Security Design; supplied assessment, page 12."
    },
    {
      id: "q034",
      type: "true_false",
      question: "\"Resistance to attacks\" is one of the key properties of a survivable system",
      correctAnswer: true,
      explanation: "Resistance refers to a system's ability to withstand or repel attacks through protective mechanisms such as authentication, access control, and isolation.",
      reference: "Carnegie Mellon Software Engineering Institute — Survivable Network Analysis Method; https://www.sei.cmu.edu/library/survivable-network-analysis-method/"
    },
    {
      id: "q035",
      type: "true_false",
      question: "A virus must be self-executing and self-replicating",
      correctAnswer: false,
      explanation: "A computer virus is self-replicating but normally depends on an infected host program or document to execute. Independent execution is more characteristic of a computer worm.",
      reference: "NIST CSRC Glossary — Virus; https://csrc.nist.gov/glossary/term/virus"
    },
    {
      id: "q036",
      type: "true_false",
      question: "\"Integrity checking\" is not an example strategy of the key property \"Resistance to Attacks\".",
      correctAnswer: true,
      explanation: "In the SEI survivable-system framework, integrity checking is categorized primarily under recognition of attacks and damage. It detects unauthorized modifications. Resistance strategies instead focus on preventing or repelling attacks, such as authentication and access controls.",
      reference: "Carnegie Mellon Software Engineering Institute — Survivable Network Analysis, Key Properties and Example Strategies."
    },
    {
      id: "q037",
      type: "true_false",
      question: "\"Contingency Planning\" is an example strategy of the key property \"Recovery of essential and full services after attack\".",
      correctAnswer: true,
      explanation: "Contingency planning prepares an organization to maintain or restore critical services following a disruptive incident. It supports system recovery, alongside backups, redundancy, and restoration procedures.",
      reference: "NIST SP 800-12 — Preparing for Contingencies and Disasters; https://csrc.nist.rip/publications/nistpubs/800-12/800-12-html/chapter11.html"
    },
    {
      id: "q038",
      type: "multiple_choice",
      question: "It is a type of phishing that involves the use of short messages service (SMS) texting.",
      options: [
        "Smising",
        "Smithing",
        "Smishing",
        "Smishine"
      ],
      correctAnswer: 2,
      explanation: "Smishing is phishing conducted through SMS or text messages. Attackers use deceptive messages to persuade recipients to disclose information or perform unsafe actions.",
      reference: "NHS Counter Fraud Authority — Cyber-Enabled Fraud Glossary; https://cfa.nhs.uk/fraud-prevention/reference-guide/cyber-enabled-fraud/glossary"
    },
    {
      id: "q039",
      type: "multiple_choice",
      question: "A technique whereby system intruders gain access to information about a legitimate user to learn active passwords.",
      options: [
        "Socializing",
        "Social Distancing",
        "Social Engineering",
        "Social"
      ],
      correctAnswer: 2,
      explanation: "Social engineering manipulates people into revealing confidential information or performing actions that compromise security. It exploits human behavior rather than relying exclusively on technical vulnerabilities.",
      reference: "NIST CSRC Glossary — Social Engineering; Information Security and Human Factors."
    },
    {
      id: "q040",
      type: "true_false",
      question: "Firewall maintains access control based on senders' or receivers' IP addresses",
      correctAnswer: true,
      explanation: "Packet-filtering firewalls can permit or deny network traffic according to source and destination IP addresses. Firewall rules may also consider ports, protocols, connection state, and application information.",
      reference: "NIST Cybersecurity Glossary — Firewall; https://www.nist.gov/itl/smallbusinesscyber/training/glossary"
    },
    {
      id: "q041",
      type: "true_false",
      question: "Macro viruses works by attaching itself to a template (such as NORMAL.DOT).",
      correctAnswer: true,
      explanation: "Macro viruses infect documents or templates containing executable macro code. Historically, Microsoft Word macro viruses could infect the NORMAL.DOT global template and spread to other documents. Not every macro virus necessarily uses that particular template.",
      reference: "Computer Malware — Macro Viruses and Microsoft Word Templates."
    },
    {
      id: "q042",
      type: "true_false",
      question: "\"Resistance to attacks\" is not one of the key properties of a survivable system",
      correctAnswer: false,
      explanation: "Resistance is a recognized property of survivable systems, together with recognition and recovery. It describes the ability to prevent or withstand attacks.",
      reference: "Carnegie Mellon Software Engineering Institute — Survivable Network Analysis Method; https://www.sei.cmu.edu/library/survivable-network-analysis-method/"
    },
    {
      id: "q043",
      type: "true_false",
      question: "\"Recovery of essential and full services after attack\" is described as \"Strategies for limiting damage\".",
      correctAnswer: true,
      explanation: "The SEI survivable-system framework includes damage limitation as part of recovery. Recovery also involves restoring compromised information and functionality, maintaining essential services, and eventually restoring full services. Limiting damage is therefore a valid, although incomplete, description.",
      reference: "Carnegie Mellon Software Engineering Institute — Survivable Network Analysis, Recovery Strategies."
    },
    {
      id: "q044",
      type: "true_false",
      question: "The \"Ease of protection\" of a single computer (without E-mail or internet) is \"Medium\".",
      correctAnswer: false,
      explanation: "A standalone computer without Internet or email access generally has fewer network-based attack paths. The apparent classroom classification treats it as easier to protect than connected systems. Offline computers can still face threats from removable media, physical access, and malicious insiders. The exact categorical rating depends on the course comparison table.",
      reference: "Supplied assessment, page 15; system isolation and attack-surface reduction principles. Original course comparison table was not supplied."
    },
    {
      id: "q045",
      type: "multiple_choice",
      question: "It is the act of fraudulently using email to try to get the recipient to reveal personal data.",
      options: [
        "Sniffers",
        "Pishing",
        "Spoofing",
        "Phishing"
      ],
      correctAnswer: 3,
      explanation: "Phishing uses deceptive communications, frequently email, to persuade recipients to disclose sensitive information or perform actions that compromise security. Spoofing involves falsifying an identity or source and may be used as part of phishing.",
      reference: "NIST CSRC Glossary — Phishing; https://csrc.nist.gov/glossary/term/phishing"
    }
  ]
});
