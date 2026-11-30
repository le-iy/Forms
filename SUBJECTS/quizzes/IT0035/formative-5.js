
window.PandoraQuizzes.register({
  id: "IT0035-M05-F05",
  subject: "IT0035",
  module: 5,
  assessmentGroup: "assessment-3",
  coverage: [5],
  title: "Formative Assessment 5",
  kind: "formative",
  version: 1,
  description: "Mass Storage Management, magnetic disks, secondary storage, disk management, and disk scheduling algorithms.",
  createdAt: "2026-11-30T19:07:20+08:00",
  showOnHome: true,
  questions: [
    {
      id: "q001",
      type: "multiple_choice",
      question: "A ______ disk system has several disk platters.",
      options: [
        "Electrical",
        "Hard",
        "Soft",
        "Magnetic"
      ],
      correctAnswer: 3,
      explanation: "Magnetic disk systems commonly use rotating platters coated with magnetic material. Hard disks also use magnetic platters, making Hard a plausible alternative, but Magnetic is the intended classification in this question.",
      reference: "IT0035 Module 5 — Mass Storage Structure Concepts; Operating System Concepts — Mass-Storage Structure."
    },
    {
      id: "q002",
      type: "multiple_choice",
      question: "The main requirement of secondary storage is to be able to store very large amount of data _______.",
      options: [
        "sometime",
        "everyday",
        "permanently",
        "temporarily"
      ],
      correctAnswer: 2,
      explanation: "Secondary storage provides persistent, nonvolatile storage. Unlike volatile main memory, it retains data when electrical power is removed.",
      reference: "IT0035 Module 5 — Mass Storage Structure Concepts."
    },
    {
      id: "q003",
      type: "multiple_choice",
      question: "In a disk the information is recorded on the __",
      options: [
        "inside",
        "outside",
        "surface",
        "edge"
      ],
      correctAnswer: 2,
      explanation: "Magnetic information is recorded on the coated surfaces of disk platters. Each recording surface contains tracks divided into sectors.",
      reference: "IT0035 Module 5 — Physical Structure of Magnetic Disks."
    },
    {
      id: "q004",
      type: "multiple_choice",
      question: "Which of the given is considered aspects of disk management for which an operating system is responsible.",
      options: [
        "Bad-block recovery",
        "Booting from disk",
        "all of these",
        "disk formatting"
      ],
      correctAnswer: 2,
      explanation: "Disk management includes formatting, supporting system booting, and handling defective storage blocks. Modern disk controllers and firmware may also perform parts of these functions.",
      reference: "IT0035 Module 5 — Disk Management; Operating System Concepts — Mass-Storage Structure."
    },
    {
      id: "q005",
      type: "multiple_choice",
      question: "It is the time it takes to move the read-write head to the correct track.",
      options: [
        "Rotation time",
        "Seek time",
        "Latency time",
        "Transfer time"
      ],
      correctAnswer: 1,
      explanation: "Seek time measures how long the disk head takes to move to the required track. Rotational latency is the waiting time for the desired sector to rotate beneath the head, while transfer time is the time spent transferring data.",
      reference: "IT0035 Module 5 — Disk Access Time and Disk Scheduling Techniques."
    },
    {
      id: "q006",
      type: "multiple_choice",
      question: "It is a way to read and write data on disks, where the density of bits (bits/unit length) per track is uniform.",
      options: [
        "Constant Line Velocity",
        "Constant Angular Velocity",
        "Constant Circular Velocity",
        "Constant Linear Velocity"
      ],
      correctAnswer: 3,
      explanation: "Constant Linear Velocity (CLV) maintains a constant linear speed between the recording surface and the read-write mechanism. The rotational speed changes depending on the track radius, supporting uniform linear recording density.",
      reference: "IT0035 Module 5 — Mass Storage Structure Concepts; Constant Linear Velocity."
    },
    {
      id: "q007",
      type: "multiple_choice",
      question: "The size of a logical block is usually ____ bytes.",
      options: [
        "512",
        "215",
        "125",
        "64"
      ],
      correctAnswer: 0,
      explanation: "Traditional disk storage commonly uses 512-byte logical sectors or blocks. Modern drives may instead use 4096-byte sectors or emulate 512-byte logical sectors.",
      reference: "IT0035 Module 5 — Disk Structure; Operating System Concepts — Mass-Storage Systems."
    },
    {
      id: "q008",
      type: "multiple_choice",
      question: "The system stores information by recording it ______ on the sector under the read-write head.",
      options: [
        "mechanically",
        "mentally",
        "logically",
        "magnetically"
      ],
      correctAnswer: 3,
      explanation: "A magnetic disk records binary information by changing the magnetic state of material on the disk surface. The read-write head accesses these magnetic patterns.",
      reference: "IT0035 Module 5 — Magnetic Disk Structure."
    },
    {
      id: "q009",
      type: "multiple_choice",
      question: "One of the earliest secondary-storage media is the _______.",
      options: [
        "Floppy Disk",
        "Magnetic Tape",
        "Compact Disc",
        "Duct Tape"
      ],
      correctAnswer: 1,
      explanation: "Magnetic tape was among the earliest widely used secondary storage media for computers. It stores information sequentially and predates floppy disks and compact discs.",
      reference: "IT0035 Module 5 — Secondary Storage and Magnetic Tape."
    },
    {
      id: "q010",
      type: "multiple_choice",
      question: "A typical hard disk have a rotation speed from __",
      options: [
        "4500 to 7200",
        "500 to 1200",
        "3500 to 6200",
        "3500 to 7200"
      ],
      correctAnswer: 0,
      explanation: "The intended answer is 4500 to 7200 revolutions per minute. Common consumer hard drives operate at 5400 or 7200 RPM. Actual rotational speeds vary by drive model, and some enterprise drives operate at higher speeds.",
      reference: "IT0035 Module 5 — Magnetic Disk Characteristics and Rotational Speed."
    },
    {
      id: "q011",
      type: "true_false",
      question: "SCAN disk scheduling algorithm is sometimes called the elevator algorithm",
      correctAnswer: true,
      explanation: "SCAN is called the elevator algorithm because the disk head services requests while moving in one direction, then reverses direction at the disk boundary, similar to an elevator.",
      reference: "IT0035 Module 5 — SCAN Disk Scheduling; https://www.cs.csustan.edu/~john/Classes/Previous_Semesters/CS3750_OperatingSys_I/2018_02_Spr/Notes/10_Mass_Storage_Structure.html"
    },
    {
      id: "q012",
      type: "true_false",
      question: "The First Come First Served disk scheduling selects the request according to the order in the disk queue",
      correctAnswer: true,
      explanation: "First Come First Served (FCFS) processes disk requests in their arrival order without rearranging them according to track position.",
      reference: "IT0035 Module 5 — FCFS Disk Scheduling."
    },
    {
      id: "q013",
      type: "true_false",
      question: "The Shortest Seek Time First disk scheduling selects the request with the maximum seek time from the current head position.",
      correctAnswer: false,
      explanation: "Shortest Seek Time First (SSTF) chooses the request with the minimum estimated seek time from the current head position, not the maximum.",
      reference: "IT0035 Module 5 — SSTF Disk Scheduling."
    },
    {
      id: "q014",
      type: "true_false",
      question: "The Shortest Seek Time First disk scheduling selects the request with the minimum seek time from the current head position.",
      correctAnswer: true,
      explanation: "SSTF prioritizes the pending request that requires the shortest seek time. In simplified track-based exercises, this is usually the request closest to the current head position.",
      reference: "IT0035 Module 5 — SSTF Disk Scheduling."
    },
    {
      id: "q015",
      type: "true_false",
      question: "Since most jobs depend heavily on the disk for loading and input and output files, it is important that disk service be as fast as possible.",
      correctAnswer: true,
      explanation: "Disk input and output can significantly affect application performance. Efficient storage access and scheduling help reduce waiting time and improve system throughput.",
      reference: "IT0035 Module 5 — Disk Scheduling Techniques and Storage Performance."
    },
    {
      id: "q016",
      type: "multiple_choice",
      question: "Directions: Given the following track requests in the disk queue compute for the total head movement (THM) of the R/W Head 39, 14, 38, 17. Consider that the read write head is positioned at location 10. Compute for the total head movement for a 100 (0 - 99) track disk for each disk scheduling algorithm.\n\nUsing LOOK (going higher tracks direction), what is the first served track request?",
      options: [
        "track 14",
        "track 79",
        "track 24",
        "track 99"
      ],
      correctAnswer: 0,
      explanation: "LOOK services requests in the current direction without unnecessarily traveling to the disk boundary.\n\nHead movement: 10 → 14 → 17 → 38 → 39.\n\nTrack 14 is the first pending request encountered in the higher-track direction. Total head movement is 29 tracks.",
      reference: "IT0035 Module 5 — LOOK Disk Scheduling; computation using the supplied request queue."
    },
    {
      id: "q017",
      type: "multiple_choice",
      question: "Given the following track requests in the disk queue compute for the total head movement (THM) of the R/W Head 98, 53, 22, 16, 24. Consider that the read write head is positioned at location 32. Compute for the total head movement for a 100 (0 - 99) track disk for each disk scheduling algorithm.\n\nUsing LOOK (going higher tracks direction), what is the last served track request?",
      options: [
        "track 24",
        "track 16",
        "track 98",
        "track 53"
      ],
      correctAnswer: 1,
      explanation: "LOOK initially moves toward higher tracks and reverses after servicing track 98, the highest pending request.\n\nHead movement: 32 → 53 → 98 → 24 → 22 → 16.\n\nThe final serviced request is track 16. Total head movement is 148 tracks.",
      reference: "IT0035 Module 5 — LOOK Disk Scheduling; computation using the supplied request queue."
    },
    {
      id: "q018",
      type: "multiple_choice",
      question: "Directions: Given the following track requests in the disk queue compute for the total head movement (THM) of the R/W Head 39, 14, 38, 17. Consider that the read write head is positioned at location 10. Compute for the total head movement for a 100 (0 - 99) track disk for each disk scheduling algorithm.\n\nUsing FCFS, what is the first served track request?",
      options: [
        "track 0",
        "track 39",
        "track 99",
        "track 10"
      ],
      correctAnswer: 1,
      explanation: "FCFS services requests in the exact order in which they appear in the queue.\n\nHead movement: 10 → 39 → 14 → 38 → 17.\n\nThe first serviced request is track 39. Total head movement is 99 tracks.",
      reference: "IT0035 Module 5 — FCFS Disk Scheduling; computation using the supplied request queue."
    },
    {
      id: "q019",
      type: "multiple_choice",
      question: "Given the following track requests in the disk queue compute for the total head movement (THM) of the R/W Head 98, 53, 22, 16, 24. Consider that the read write head is positioned at location 32. Compute for the total head movement for a 100 (0 - 99) track disk for each disk scheduling algorithm.\n\nUsing C-SCAN (going lower tracks direction), what is the farthest distance between 2 tracks?",
      options: [
        "130 tracks",
        "98 tracks",
        "143 tracks",
        "121 tracks"
      ],
      correctAnswer: 2,
      explanation: "The intended available answer is 143 tracks, assuming the question refers to total head movement excluding the circular return.\n\nC-SCAN sequence: 32 → 24 → 22 → 16 → 0 → 99 → 98 → 53.\n\nExcluding circular return: 32 + 46 = 78 tracks.\nIncluding circular return: 32 + 99 + 46 = 177 tracks.\n\nTherefore, 143 tracks is not mathematically supported by the supplied queue under standard C-SCAN conventions. The largest individual movement including the circular return is 99 tracks, which is not listed. This item has no unambiguously correct option. The original selected answer is retained provisionally for compatibility with the supplied assessment.",
      reference: "IT0035 Module 5 — C-SCAN Disk Scheduling; original assessment, page 5; independent computation of supplied track requests."
    },
    {
      id: "q020",
      type: "multiple_choice",
      question: "Given the following track requests in the disk queue compute for the total head movement (THM) of the R/W Head 98, 53, 22, 16, 24. Consider that the read write head is positioned at location 32. Compute for the total head movement for a 100 (0 - 99) track disk for each disk scheduling algorithm.\n\nUsing SCAN, what is the last served track request?",
      options: [
        "track 1",
        "track 98",
        "track 99",
        "track 0"
      ],
      correctAnswer: 1,
      explanation: "Assuming the initial direction is toward lower tracks, SCAN follows 32 → 24 → 22 → 16 → 0 → 53 → 98. The last serviced request is track 98.\n\nTracks 0 and 99 are disk boundaries, not pending requests. Track 1 is also absent from the queue. If the initial direction were toward higher tracks instead, track 16 would be the last serviced request. The question omits the initial direction, so track 98 is the only defensible listed answer.",
      reference: "IT0035 Module 5 — SCAN Disk Scheduling; computation using the supplied request queue."
    }
  ]
});
