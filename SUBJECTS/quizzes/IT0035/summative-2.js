
window.PandoraQuizzes.register({
  id: "IT0035-M04-S02",
  subject: "IT0035",
  module: 4,
  assessmentGroup: "assessment-2",
  coverage: [3, 4],
  title: "Summative Assessment 2",
  kind: "summative",
  version: 1,
  description: "Memory management, segmentation, paging, variable partition allocation, virtual memory mapping, demand paging, and page replacement algorithms.",
  createdAt: "2026-11-30T19:36:56+08:00",
  showOnHome: true,
  questions: [
    {
      id: "q001",
      type: "true_false",
      question: "Segmentation is a memory management technique in which each job is divided into several segments of different sizes.",
      correctAnswer: true,
      explanation: "Segmentation divides a program into logical, variable-sized units such as code, data, and stack segments.",
      reference: "Operating System Concepts — Main Memory, Segmentation; supplied assessment, page 1."
    },
    {
      id: "q002",
      type: "true_false",
      question: "In segmentation, a logical address space is a collection of segments.",
      correctAnswer: true,
      explanation: "A segmented logical address space consists of segments. Each logical address contains a segment number and an offset within that segment.",
      reference: "Operating System Concepts — Segmentation; supplied assessment, page 1."
    },
    {
      id: "q003",
      type: "true_false",
      question: "In paging, the translation process of logical address to physical address is possible through the use of a segment table.",
      correctAnswer: false,
      explanation: "Paging uses a page table to map logical page numbers to physical frame numbers. A segment table is used in segmentation.",
      reference: "Operating System Concepts — Paging and Address Translation."
    },
    {
      id: "q004",
      type: "true_false",
      question: "In segmentation, a logical address space is a collection of pages.",
      correctAnswer: false,
      explanation: "Segmentation divides the logical address space into variable-sized segments. Paging divides it into fixed-sized pages.",
      reference: "Operating System Concepts — Paging and Segmentation."
    },
    {
      id: "q005",
      type: "true_false",
      question: "In paging, there is no internal fragmentation.",
      correctAnswer: false,
      explanation: "Paging eliminates external fragmentation in frame allocation but can still produce internal fragmentation when the last allocated page is not completely occupied.",
      reference: "Operating System Concepts — Paging and Fragmentation."
    },
    {
      id: "q006",
      type: "true_false",
      question: "In paging, the page size is equal to the frame size.",
      correctAnswer: true,
      explanation: "Logical memory is divided into pages and physical memory into equally sized frames. Matching sizes allow pages to be placed into available frames.",
      reference: "Operating System Concepts — Paging."
    },
    {
      id: "q007",
      type: "true_false",
      question: "The portion of the hard disk that acts as physical memory is called a frame file.",
      correctAnswer: false,
      explanation: "Disk space used as backing storage for virtual memory is commonly called swap space, a swap file, or a paging file. A frame is a fixed-sized block of physical memory.",
      reference: "Operating System Concepts — Virtual Memory and Swapping."
    },
    {
      id: "q008",
      type: "true_false",
      question: "In paging, the OS divides main memory into fixed-sized blocks called frames.",
      correctAnswer: true,
      explanation: "Physical memory is divided into frames, while logical memory is divided into pages of the same size.",
      reference: "Operating System Concepts — Paging."
    },
    {
      id: "q009",
      type: "true_false",
      question: "In multiple relocatable variable partition, compaction is the process of shuffling the memory contents to place all free memory together in one large block.",
      correctAnswer: true,
      explanation: "Compaction relocates allocated memory regions so that scattered free spaces can be combined into a larger contiguous free block.",
      reference: "Operating System Concepts — Contiguous Memory Allocation and Compaction."
    },
    {
      id: "q010",
      type: "true_false",
      question: "This non-physical memory, which is called virtual memory, is actually a section of a floppy disk that's set up to emulate the computer's RAM.",
      correctAnswer: false,
      explanation: "Virtual memory provides an abstraction of memory that may use secondary storage as backing storage. It is not specifically a section of a floppy disk.",
      reference: "Operating System Concepts — Virtual Memory."
    },
    {
      id: "q011",
      type: "multiple_choice",
      question: "Virtual Memory Mapping\n\nGiven the following details below:\nMain Memory Size = 64 bytes\nProcess Size = 32 bytes\nPage or Frame Size = 4 bytes\n\nCompute for the process pages.",
      options: [
        "8",
        "16",
        "12",
        "4"
      ],
      correctAnswer: 0,
      explanation: "Number of process pages = Process Size / Page Size = 32 / 4 = 8 pages. The main memory contains 64 / 4 = 16 frames, which is a different quantity.",
      reference: "Supplied assessment, page 3; Paging and Memory Mapping."
    },
    {
      id: "q012",
      type: "multiple_choice",
      question: "Complete the table below using Multiple Relocatable Variable Partitioning (w/ compaction).\n\nGiven:\nOS size = 56 K\nMemory Size = 256 K\n\nJob | Size (K) | Arrival | Run Time (mins)\nJ1 | 60 | 10:00 | 10\nJ2 | 100 | 10:05 | 15\nJ3 | 50 | 10:05 | 20\nJ4 | 50 | 10:10 | 8\nJ5 | 30 | 10:15 | 15\n\nWhich job has the longest waiting time?",
      options: [
        "J4",
        "J5",
        "J2",
        "J3"
      ],
      correctAnswer: 3,
      explanation: "Usable memory = 256 - 56 = 200 K.\n\nAssuming arrival-order allocation and immediate compaction:\nJ1: 10:00–10:10, wait 0 minutes.\nJ2: 10:05–10:20, wait 0 minutes.\nJ3: 10:10–10:30, wait 5 minutes.\nJ4: 10:10–10:18, wait 0 minutes.\nJ5: 10:18–10:33, wait 3 minutes.\n\nJ3 has the longest waiting time of 5 minutes.",
      reference: "Supplied assessment, pages 3–4; independently computed variable partition allocation."
    },
    {
      id: "q013",
      type: "multiple_choice",
      question: "Virtual Memory Mapping\n\nPage Table:\nPage 0 → Frame 5\nPage 1 → Frame 6\nPage 2 → Frame 1\nPage 3 → Frame 2\n\nAccording to the page table, page 3 is mapped to what frame?",
      options: [
        "6",
        "1",
        "5",
        "2"
      ],
      correctAnswer: 3,
      explanation: "The page table directly maps logical page 3 to physical frame 2.",
      reference: "Supplied assessment, pages 4–5; Virtual Memory Mapping diagram."
    },
    {
      id: "q014",
      type: "multiple_choice",
      question: "Virtual Memory Mapping\n\nPage size = 4 bytes\nLogical addresses:\nPage 0: 0–3 (a, b, c, d)\nPage 1: 4–7 (e, f, g, h)\nPage 2: 8–11 (i, j, k, l)\nPage 3: 12–15 (m, n, o, p)\n\nPage Table:\nPage 0 → Frame 5\nPage 1 → Frame 6\nPage 2 → Frame 1\nPage 3 → Frame 2\n\nWhat is the physical address of letter \"o\"?",
      options: [
        "10",
        "24",
        "11",
        "10"
      ],
      correctAnswer: 0,
      explanation: "Letter o has logical address 14. Its page number is floor(14 / 4) = 3 and its offset is 14 mod 4 = 2. Page 3 maps to frame 2.\n\nPhysical address = (2 × 4) + 2 = 10.\n\nThe original choices contain 10 twice. The first occurrence is keyed, but both identical options are mathematically correct.",
      reference: "Supplied assessment, pages 5–6; independently computed address translation."
    },
    {
      id: "q015",
      type: "multiple_choice",
      question: "Complete the table below using Multiple Relocatable Variable Partitioning (w/ compaction).\n\nGiven:\nOS size = 56 K\nMemory Size = 256 K\n\nJob | Size (K) | Arrival | Run Time (mins)\nJ1 | 60 | 10:00 | 10\nJ2 | 100 | 10:05 | 15\nJ3 | 50 | 10:05 | 20\nJ4 | 50 | 10:10 | 8\nJ5 | 30 | 10:15 | 15\n\nAt what time was J5 allocated in the memory?",
      options: [
        "10:15",
        "10:05",
        "10:18",
        "10:10"
      ],
      correctAnswer: 2,
      explanation: "Under arrival-order allocation with compaction, J2, J3, and J4 occupy all 200 K of usable memory at 10:10. J5 arrives at 10:15 but cannot enter until J4 finishes at 10:18 and releases 50 K. J5 is therefore allocated at 10:18.",
      reference: "Supplied assessment, pages 6–7; independently computed memory allocation."
    },
    {
      id: "q016",
      type: "multiple_choice",
      question: "Virtual Memory Mapping\n\nPage Table:\nPage 0 → Frame 5\nPage 1 → Frame 6\nPage 2 → Frame 1\nPage 3 → Frame 2\n\nAccording to the page table, page 0 is mapped to what frame?",
      options: [
        "6",
        "1",
        "2",
        "5"
      ],
      correctAnswer: 3,
      explanation: "The page table directly maps logical page 0 to physical frame 5.",
      reference: "Supplied assessment, pages 7–8; Virtual Memory Mapping diagram."
    },
    {
      id: "q017",
      type: "multiple_choice",
      question: "Complete the table below using Multiple Variable Partition Allocation Technique (without compaction).\n\nGiven:\nOS size = 56 K\nMemory Size = 256 K\n\nJob | Size (K) | Arrival | Run Time (mins)\nJ1 | 60 | 10:00 | 10\nJ2 | 100 | 10:05 | 15\nJ3 | 50 | 10:05 | 20\nJ4 | 50 | 10:10 | 8\nJ5 | 30 | 10:15 | 15\n\nWhat is the waiting time in minutes of Job 4?",
      options: [
        "1",
        "5",
        "0",
        "10"
      ],
      correctAnswer: 3,
      explanation: "Assuming first-fit allocation without compaction, J1 releases its 60 K partition at 10:10. J3 occupies 50 K of that space, leaving a 10 K hole and a separate 40 K hole. Neither can accommodate J4's 50 K requirement. J4 must wait until J2 finishes at 10:20.\n\nWaiting time = 10:20 - 10:10 = 10 minutes.",
      reference: "Supplied assessment, pages 8–9; contiguous variable partition allocation using first fit."
    },
    {
      id: "q018",
      type: "multiple_choice",
      question: "Complete the table below using Multiple Variable Partition Allocation Technique (without compaction).\n\nGiven:\nOS size = 56 K\nMemory Size = 256 K\n\nJob | Size (K) | Arrival | Run Time (mins)\nJ1 | 60 | 10:00 | 10\nJ2 | 100 | 10:05 | 15\nJ3 | 50 | 10:05 | 20\nJ4 | 50 | 10:10 | 8\nJ5 | 30 | 10:15 | 15\n\nWhat was the memory available when J3 was allocated?",
      options: [
        "70K",
        "30K",
        "50K",
        "40K"
      ],
      correctAnswer: 2,
      explanation: "Usable memory = 256 - 56 = 200 K. When J3 enters at 10:10, J1 has finished and J2 still occupies 100 K. J3 requires 50 K.\n\nTotal free memory = 200 - 100 - 50 = 50 K.\n\nWithout compaction, this free memory consists of separate 10 K and 40 K holes.",
      reference: "Supplied assessment, page 9; independently computed memory allocation."
    },
    {
      id: "q019",
      type: "multiple_choice",
      question: "Complete the table below using Multiple Variable Partition Allocation Technique (without compaction).\n\nGiven:\nOS size = 56 K\nMemory Size = 256 K\n\nJob | Size (K) | Arrival | Run Time (mins)\nJ1 | 60 | 10:00 | 10\nJ2 | 100 | 10:05 | 15\nJ3 | 50 | 10:05 | 20\nJ4 | 50 | 10:10 | 8\nJ5 | 30 | 10:15 | 15\n\nAt what time J5 was allocated in the memory?",
      options: [
        "10:15",
        "10:05",
        "10:10",
        "10:20"
      ],
      correctAnswer: 0,
      explanation: "At 10:15, a contiguous 40 K hole is available. J5 requires only 30 K and can enter immediately if the allocation policy allows a smaller waiting job to bypass J4, which cannot fit. Under strict head-of-line FCFS allocation, the result could differ. The intended answer is 10:15 under the bypass policy.",
      reference: "Supplied assessment, page 10; variable partition allocation without compaction."
    },
    {
      id: "q020",
      type: "multiple_choice",
      question: "Virtual Memory Mapping\n\nPage size = 4 bytes\nLogical addresses:\nPage 0: 0–3 (a, b, c, d)\nPage 1: 4–7 (e, f, g, h)\nPage 2: 8–11 (i, j, k, l)\nPage 3: 12–15 (m, n, o, p)\n\nPage Table:\nPage 0 → Frame 5\nPage 1 → Frame 6\nPage 2 → Frame 1\nPage 3 → Frame 2\n\nWhat is the physical address of letter \"f\"?",
      options: [
        "11",
        "10",
        "25",
        "24"
      ],
      correctAnswer: 2,
      explanation: "Letter f has logical address 5. Page number = floor(5 / 4) = 1. Offset = 5 mod 4 = 1. Page 1 maps to frame 6.\n\nPhysical address = (6 × 4) + 1 = 25.",
      reference: "Supplied assessment, pages 10–11; independently computed address translation."
    },
    {
      id: "q021",
      type: "true_false",
      question: "Demand paging system used a frame replacement scheme.",
      correctAnswer: true,
      explanation: "Demand paging uses page replacement when a required page must be loaded and no free physical frame is available.",
      reference: "Operating System Concepts — Demand Paging and Page Replacement."
    },
    {
      id: "q022",
      type: "true_false",
      question: "This bit is set to valid to indicate that a corresponding page is in Random Access Memory (RAM).",
      correctAnswer: true,
      explanation: "In the simplified demand-paging model, a valid or present bit indicates that the corresponding page is resident in physical memory. Exact bit terminology varies by architecture.",
      reference: "Operating System Concepts — Demand Paging and Valid-Invalid Bit."
    },
    {
      id: "q023",
      type: "multiple_choice",
      question: "The _______ for a page is set whenever any word or byte is written into, indicating that the page has been modified.",
      options: [
        "modify bit",
        "end bit",
        "none of these",
        "start bit"
      ],
      correctAnswer: 0,
      explanation: "The modify bit, also called the dirty bit, records that a page has been written to. A modified page may need to be written back to secondary storage before replacement.",
      reference: "Operating System Concepts — Page Replacement and Modify Bit."
    },
    {
      id: "q024",
      type: "multiple_choice",
      question: "It is an instance where the page-fault rate may increase as the number of physical memory frames increases.",
      options: [
        "Belagio's Anomaly",
        "Bellady's Anomaly",
        "Page Anomaly",
        "Belady's Anomaly"
      ],
      correctAnswer: 3,
      explanation: "Belady's anomaly occurs when increasing the number of available frames increases the number of page faults for a particular reference string. FIFO can exhibit this anomaly.",
      reference: "Operating System Concepts — FIFO Page Replacement and Belady's Anomaly."
    },
    {
      id: "q025",
      type: "multiple_choice",
      question: "The first step in page fault service routine is \"Find the ____ of the desired page on the disk.",
      options: [
        "memory",
        "space",
        "location",
        "none of these"
      ],
      correctAnswer: 2,
      explanation: "The page fault service routine must identify the location of the required page in backing storage before reading it into memory. In a complete fault handler, address validity may be checked first.",
      reference: "Operating System Concepts — Basic Page Replacement and Page Fault Handling."
    },
    {
      id: "q026",
      type: "multiple_choice",
      question: "In virtual memory, a program would no longer be constrained by the amount of ______ memory that is available.",
      options: [
        "virtual",
        "all of these",
        "physical",
        "logical"
      ],
      correctAnswer: 2,
      explanation: "Virtual memory allows a program's logical address space to exceed the amount of available physical memory by keeping only necessary portions resident in RAM.",
      reference: "Operating System Concepts — Virtual Memory."
    },
    {
      id: "q027",
      type: "true_false",
      question: "Page replacement is one of the two major problems in the implementation of demand paging where there is an uncertainty to how the operating system will select pages that are to be removed from memory to give way for incoming pages.",
      correctAnswer: true,
      explanation: "Demand paging must determine both how many frames to allocate and which resident page to replace when a required page cannot be loaded into a free frame.",
      reference: "Operating System Concepts — Page Replacement and Allocation of Frames."
    },
    {
      id: "q028",
      type: "multiple_choice",
      question: "One of the two major problems in the implementation of demand paging is ______.",
      options: [
        "frame allocation",
        "frame replacement",
        "memory allocation",
        "all of these"
      ],
      correctAnswer: 0,
      explanation: "The two standard demand-paging design problems are frame allocation and page replacement. Frame allocation determines how many physical frames are assigned to a process.",
      reference: "Operating System Concepts — Allocation of Frames."
    },
    {
      id: "q029",
      type: "multiple_choice",
      question: "Belady's anomaly refers to an instance where the page-fault rate may increase as the number of ______ increases.",
      options: [
        "pages",
        "memory frames",
        "Cache memory",
        "logical memory"
      ],
      correctAnswer: 1,
      explanation: "Belady's anomaly describes a situation where increasing available physical memory frames can increase page faults, particularly under FIFO replacement.",
      reference: "Operating System Concepts — Belady's Anomaly."
    },
    {
      id: "q030",
      type: "multiple_choice",
      question: "Pure demand paging: never bring a page into memory until it is ____.",
      options: [
        "available",
        "used",
        "required",
        "none of these"
      ],
      correctAnswer: 2,
      explanation: "Pure demand paging loads a page only when execution requires it. Referencing a required page that is not resident triggers a page fault.",
      reference: "Operating System Concepts — Pure Demand Paging."
    },
    {
      id: "q031",
      type: "multiple_choice",
      question: "Directions: Solve the given reference string below using 3 frames in the following page replacement algorithms.\n\n1 3 0 3 5 6 3 4 3 5 5\n\nUsing Least Recently Used (LRU) algorithm, the number of hits is _______.",
      options: [
        "2",
        "4",
        "1",
        "3"
      ],
      correctAnswer: 1,
      explanation: "LRU replaces the page that has not been accessed for the longest time.\n\nReference: 1 3 0 3 5 6 3 4 3 5 5\nResult: F F F H F F H F H F H\n\nHits = 4.\nFaults = 7.\nTotal references = 11.\n\nH = hit; F = fault.",
      reference: "Supplied assessment, page 14; independently simulated LRU; https://sercankulcu.github.io/files/os/notes/Chapter_09_Virtual_Memory_Lecture_Notes.html"
    },
    {
      id: "q032",
      type: "multiple_choice",
      question: "Directions: Solve the given reference string below using 3 frames in the following page replacement algorithms.\n\n7 0 1 2 0 3 0 4 2 3 0 3 2 1 2\n\nUsing OPTIMAL algorithm, the number of page hits is _______.",
      options: [
        "13",
        "7",
        "12",
        "8"
      ],
      correctAnswer: 1,
      explanation: "Optimal replacement removes the resident page whose next reference is farthest in the future.\n\nReference: 7 0 1 2 0 3 0 4 2 3 0 3 2 1 2\nResult: F F F F H F H F H H F H H F H\n\nHits = 7.\nFaults = 8.\nTotal references = 15.",
      reference: "Supplied assessment, page 15; independently simulated Optimal replacement; https://sercankulcu.github.io/files/os/notes/Chapter_09_Virtual_Memory_Lecture_Notes.html"
    },
    {
      id: "q033",
      type: "multiple_choice",
      question: "Directions: Solve the given reference string below using 4 frames in the following page replacement algorithms.\n\n9 5 7 9 1 1 0 4 1 0 2 8 2 0 0 7 8 1 4 1 2 1 0\n\nUsing OPTIMAL algorithm, the number of page hits is _______.",
      options: [
        "13",
        "8",
        "9",
        "10"
      ],
      correctAnswer: 0,
      explanation: "Optimal replacement selects the resident page with the farthest future use, or a page that will not be used again.\n\nTotal references = 23.\nPage faults = 10.\nPage hits = 23 - 10 = 13.\n\nHit/fault sequence: F F F H F H F F H H F F H H H H H F F H H H H.",
      reference: "Supplied assessment, page 15; independently simulated Optimal page replacement."
    },
    {
      id: "q034",
      type: "multiple_choice",
      question: "Directions: Solve the given reference string below using 4 frames in the following page replacement algorithms.\n\n9 5 7 9 1 1 0 4 1 0 2 8 2 0 0 7 8 1 4 1 2 1 0\n\nUsing Least Recently Used (LRU) algorithm, the number of page faults is _______.",
      options: [
        "10",
        "11",
        "13",
        "14"
      ],
      correctAnswer: 2,
      explanation: "LRU removes the least recently accessed resident page.\n\nHit/fault sequence: F F F H F H F F H H F F H H H F H F F H F H F.\n\nPage faults = 13.\nPage hits = 10.\nTotal references = 23.",
      reference: "Supplied assessment, page 16; independently simulated LRU replacement."
    },
    {
      id: "q035",
      type: "multiple_choice",
      question: "Directions: Solve the given reference string below using 4 frames in the following page replacement algorithms.\n\n9 5 7 9 1 1 0 4 1 0 2 8 2 0 0 7 8 1 4 1 2 1 0\n\nUsing First-In-First-Out (FIFO) algorithm, the number of page faults is _______.",
      options: [
        "14",
        "13",
        "12",
        "11"
      ],
      correctAnswer: 1,
      explanation: "FIFO removes the page that entered physical memory earliest. A page hit does not change its original insertion order.\n\nHit/fault sequence: F F F H F H F F H H F F H H H F H F F H F H F.\n\nPage faults = 13.\nPage hits = 10.",
      reference: "Supplied assessment, page 16; independently simulated FIFO replacement."
    },
    {
      id: "q036",
      type: "multiple_choice",
      question: "Directions: Solve the given reference string below using 3 frames in the following page replacement algorithms.\n\n7 0 1 2 0 3 0 4 2 3 0 3 2 1 2\n\nUsing First-In-First-Out (FIFO) algorithm, the number of page faults is _______.",
      options: [
        "12",
        "11",
        "14",
        "9"
      ],
      correctAnswer: 0,
      explanation: "FIFO replaces the oldest loaded resident page whenever all frames are occupied.\n\nHit/fault sequence: F F F F H F F F F F F H H F F.\n\nPage faults = 12.\nPage hits = 3.\nTotal references = 15.",
      reference: "Supplied assessment, page 17; independently simulated FIFO replacement."
    },
    {
      id: "q037",
      type: "multiple_choice",
      question: "Directions: Solve the given reference string below using 4 frames in the following page replacement algorithms.\n\n9 5 7 9 1 1 0 4 1 0 2 8 2 0 0 7 8 1 4 1 2 1 0\n\nUsing Least Recently Used (LRU) algorithm, the number of hits is _______.",
      options: [
        "9",
        "11",
        "8",
        "10"
      ],
      correctAnswer: 3,
      explanation: "Applying LRU produces 13 page faults across the 23 page references.\n\nPage hits = Total references - Page faults = 23 - 13 = 10.",
      reference: "Supplied assessment, page 17; independently simulated LRU replacement."
    },
    {
      id: "q038",
      type: "multiple_choice",
      question: "Directions: Solve the given reference string below using 3 frames in the following page replacement algorithms.\n\n7 0 1 2 0 3 0 4 2 3 0 3 2 1 2\n\nUsing OPTIMAL algorithm, the number of page faults is _______.",
      options: [
        "7",
        "9",
        "10",
        "8"
      ],
      correctAnswer: 3,
      explanation: "Optimal replacement produces 7 hits across the 15 references.\n\nPage faults = Total references - Page hits = 15 - 7 = 8.",
      reference: "Supplied assessment, page 18; independently simulated Optimal replacement."
    },
    {
      id: "q039",
      type: "multiple_choice",
      question: "Directions: Solve the given reference string below using 4 frames in the following page replacement algorithms.\n\n9 5 7 9 1 1 0 4 1 0 2 8 2 0 0 7 8 1 4 1 2 1 0\n\nUsing First-In-First-Out (FIFO) algorithm, the number of page hits is _______.",
      options: [
        "11",
        "13",
        "12",
        "10"
      ],
      correctAnswer: 3,
      explanation: "FIFO produces 13 page faults across the 23 references.\n\nPage hits = Total references - Page faults = 23 - 13 = 10.",
      reference: "Supplied assessment, page 18; independently simulated FIFO replacement."
    },
    {
      id: "q040",
      type: "multiple_choice",
      question: "Directions: Solve the given reference string below using 3 frames in the following page replacement algorithms.\n\n1 3 0 3 5 6 3 4 3 5 5\n\nBased from the given above, optimal algorithm has the ____ page-fault rate of all algorithms.",
      options: [
        "infinite",
        "highest",
        "lowest",
        "indefinite"
      ],
      correctAnswer: 2,
      explanation: "For the given reference string and 3 frames:\n\nFIFO: 8 faults, 3 hits.\nLRU: 7 faults, 4 hits.\nOptimal: 6 faults, 5 hits.\n\nOptimal has the lowest page-fault rate because it uses future reference information to select the best replacement candidate. It provides a theoretical minimum for a fixed reference string and frame count.",
      reference: "Supplied assessment, page 19; independently simulated FIFO, LRU, and Optimal replacement; https://homepage.cs.uiowa.edu/~jones/opsys/spring02/notes/11.html"
    }
  ]
});
