
window.PandoraQuizzes.register({
  id: "IT0035-FINALS-BULK-CANVAS",
  subject: "IT0035",
  module: "Exams",
  assessmentGroup: "finals",
  coverage: [1, 2, 3, 4, 5, 6],
  title: "Finals Bulk Prep - Generated",
  kind: "exam",
  version: 1,
  description: "100-item comprehensive finals reviewer covering operating system fundamentals, process management, memory allocation, virtual memory, disk scheduling, mass storage management, protection, and security.",
  createdAt: "2026-12-01T06:04:23+08:00",
  showOnHome: true,
  questions: [
    {
      id: "prep001",
      type: "multiple_choice",
      question: "Which component of an operating system is primarily responsible for managing CPU time, memory, and hardware resources?",
      options: [
        "Bootloader",
        "Command interpreter",
        "Kernel",
        "Application compiler"
      ],
      correctAnswer: 2,
      explanation: "The kernel is the core component of the operating system responsible for managing hardware resources, scheduling processes, controlling memory, and providing essential system services.",
      reference: "IT0035 Module 1 — Introduction to Operating System; Operating System Concepts, Operating-System Structures."
    },
    {
      id: "prep002",
      type: "multiple_choice",
      question: "Which type of operating system allows several programs to remain in memory so the CPU can execute another program when the current program waits for input or output?",
      options: [
        "Multiprogramming system",
        "Single-user single-task system",
        "Serial processing system",
        "Offline processing system"
      ],
      correctAnswer: 0,
      explanation: "Multiprogramming keeps multiple jobs available for execution. When one job waits for I/O, another can use the CPU, improving processor utilization.",
      reference: "IT0035 Module 1 — Introduction to Operating System; Operating System Concepts, Multiprogramming."
    },
    {
      id: "prep003",
      type: "true_false",
      question: "A distributed system may consist of multiple independent computers that communicate through a network without sharing the same physical main memory.",
      correctAnswer: true,
      explanation: "Distributed systems consist of independent computing nodes that communicate through a network. They are commonly described as loosely coupled systems because each node can have its own processor and memory.",
      reference: "IT0035 Module 1 — Distributed Operating Systems."
    },
    {
      id: "prep004",
      type: "multiple_choice",
      question: "Which operating system function prevents two applications from improperly accessing or modifying each other's allocated memory?",
      options: [
        "File naming",
        "Disk formatting",
        "Command interpretation",
        "Memory protection"
      ],
      correctAnswer: 3,
      explanation: "Memory protection enforces access restrictions on memory regions. It prevents unauthorized access to another process's memory or protected operating system memory.",
      reference: "IT0035 Module 1 — Operating System Functions and Resource Protection."
    },
    {
      id: "prep005",
      type: "multiple_choice",
      question: "A computer controls industrial equipment that must respond to sensor readings within strict deadlines. Which type of operating system is most appropriate?",
      options: [
        "Batch operating system",
        "Real-time operating system",
        "Single-task operating system without timing guarantees",
        "General-purpose file server operating system"
      ],
      correctAnswer: 1,
      explanation: "A real-time operating system is designed to satisfy timing constraints and provide predictable responses. Hard real-time applications require critical deadlines to be met.",
      reference: "IT0035 Module 1 — Types of Operating Systems; Real-Time Systems."
    },
    {
      id: "prep006",
      type: "multiple_choice",
      question: "A process has all the resources required for execution except access to the CPU. In which state is the process?",
      options: [
        "Running",
        "Terminated",
        "Ready",
        "Waiting"
      ],
      correctAnswer: 2,
      explanation: "A ready process is eligible to execute but is waiting for CPU allocation. A waiting or blocked process is unable to proceed until an event, such as I/O completion, occurs.",
      reference: "IT0035 Module 2 — Process Management; Process States."
    },
    {
      id: "prep007",
      type: "multiple_choice",
      question: "Which data structure stores a process's state, program counter, CPU registers, scheduling information, and other process-related information?",
      options: [
        "Process Control Block",
        "Page Table",
        "File Allocation Table",
        "Disk Request Queue"
      ],
      correctAnswer: 0,
      explanation: "The Process Control Block (PCB) contains information required to manage and resume a process, including its execution state and saved CPU context.",
      reference: "IT0035 Module 2 — Process Management; Process Control Block."
    },
    {
      id: "prep008",
      type: "multiple_choice",
      question: "Three processes arrive at time 0 in the order P1, P2, P3. Their CPU burst times are P1 = 6 ms, P2 = 3 ms, and P3 = 9 ms. Using FCFS scheduling, what is the average waiting time?",
      options: [
        "3 ms",
        "6 ms",
        "9 ms",
        "5 ms"
      ],
      correctAnswer: 3,
      explanation: "FCFS execution order: P1, P2, P3.\nWaiting times: P1 = 0, P2 = 6, P3 = 9.\nAverage waiting time = (0 + 6 + 9) / 3 = 5 ms.",
      reference: "IT0035 Module 2 — CPU Scheduling; FCFS, independently computed example."
    },
    {
      id: "prep009",
      type: "multiple_choice",
      question: "Three processes arrive at time 0 with CPU burst times P1 = 7 ms, P2 = 2 ms, and P3 = 4 ms. Using nonpreemptive Shortest Job First scheduling, what is the execution order?",
      options: [
        "P1, P2, P3",
        "P2, P3, P1",
        "P3, P2, P1",
        "P2, P1, P3"
      ],
      correctAnswer: 1,
      explanation: "SJF selects the available process with the shortest CPU burst. The ascending burst lengths are P2 = 2 ms, P3 = 4 ms, and P1 = 7 ms.",
      reference: "IT0035 Module 2 — CPU Scheduling; Shortest Job First."
    },
    {
      id: "prep010",
      type: "multiple_choice",
      question: "Three processes arrive at time 0 in the order P1, P2, P3. Their burst times are 5 ms, 3 ms, and 1 ms, respectively. Using Round Robin with a time quantum of 2 ms and zero context-switch overhead, which process finishes first?",
      options: [
        "P1",
        "P2",
        "P3",
        "All finish simultaneously"
      ],
      correctAnswer: 2,
      explanation: "Execution begins with P1 from 0–2, P2 from 2–4, and P3 from 4–5. P3 needs only 1 ms and therefore finishes first at time 5.",
      reference: "IT0035 Module 2 — Round Robin Scheduling; independently computed example."
    },
    {
      id: "prep011",
      type: "true_false",
      question: "A very large time quantum causes Round Robin scheduling to behave similarly to First Come First Served scheduling.",
      correctAnswer: true,
      explanation: "When the quantum is sufficiently large to allow each process to finish its CPU burst without preemption, Round Robin services the ready queue similarly to FCFS.",
      reference: "IT0035 Module 2 — CPU Scheduling; Round Robin and Time Quantum."
    },
    {
      id: "prep012",
      type: "multiple_choice",
      question: "A low-priority process waits indefinitely because higher-priority processes continue arriving. Which technique can reduce this problem?",
      options: [
        "Aging",
        "Compaction",
        "Demand paging",
        "Disk formatting"
      ],
      correctAnswer: 0,
      explanation: "Indefinite postponement is called starvation. Aging gradually increases the priority of processes that have waited for a long time, improving their opportunity to execute.",
      reference: "IT0035 Module 2 — Priority Scheduling, Starvation and Aging."
    },
    {
      id: "prep013",
      type: "multiple_choice",
      question: "A computer has 512 KB of main memory, of which 64 KB is reserved for the operating system. How much memory remains available for user processes?",
      options: [
        "384 KB",
        "576 KB",
        "512 KB",
        "448 KB"
      ],
      correctAnswer: 3,
      explanation: "Available user memory = Total memory - OS memory.\n512 - 64 = 448 KB.",
      reference: "IT0035 Module 3 — Memory Management; Contiguous Memory Allocation."
    },
    {
      id: "prep014",
      type: "multiple_choice",
      question: "The available memory partitions, in address order, are 100 KB, 500 KB, 200 KB, 300 KB, and 600 KB. A process requires 212 KB. Which partition is selected using First Fit?",
      options: [
        "300 KB",
        "500 KB",
        "200 KB",
        "600 KB"
      ],
      correctAnswer: 1,
      explanation: "First Fit selects the first available partition large enough to accommodate the process. The 100 KB partition is insufficient, while the next partition of 500 KB can accommodate 212 KB.",
      reference: "IT0035 Module 3 — Dynamic Storage Allocation; First Fit."
    },
    {
      id: "prep015",
      type: "multiple_choice",
      question: "The available memory partitions are 100 KB, 500 KB, 200 KB, 300 KB, and 600 KB. A process requires 212 KB. Which partition is selected using Best Fit?",
      options: [
        "500 KB",
        "200 KB",
        "300 KB",
        "600 KB"
      ],
      correctAnswer: 2,
      explanation: "Best Fit selects the smallest available partition that can accommodate the process. The 300 KB partition leaves 88 KB unused, which is less than the remainder from either the 500 KB or 600 KB partition.",
      reference: "IT0035 Module 3 — Dynamic Storage Allocation; Best Fit."
    },
    {
      id: "prep016",
      type: "multiple_choice",
      question: "The available memory partitions are 100 KB, 500 KB, 200 KB, 300 KB, and 600 KB. A process requires 212 KB. Which partition is selected using Worst Fit?",
      options: [
        "600 KB",
        "300 KB",
        "500 KB",
        "200 KB"
      ],
      correctAnswer: 0,
      explanation: "Worst Fit selects the largest available memory partition. Allocating 212 KB from the 600 KB partition leaves a free region of 388 KB.",
      reference: "IT0035 Module 3 — Dynamic Storage Allocation; Worst Fit."
    },
    {
      id: "prep017",
      type: "multiple_choice",
      question: "A process requires 70 KB but is assigned a fixed-size partition of 100 KB. What type and amount of fragmentation occur?",
      options: [
        "External fragmentation of 70 KB",
        "External fragmentation of 30 KB",
        "Internal fragmentation of 70 KB",
        "Internal fragmentation of 30 KB"
      ],
      correctAnswer: 3,
      explanation: "Internal fragmentation occurs when allocated memory contains unused space. The unused space inside the fixed partition is 100 - 70 = 30 KB.",
      reference: "IT0035 Module 3 — Fixed Partition Allocation and Internal Fragmentation."
    },
    {
      id: "prep018",
      type: "multiple_choice",
      question: "A system has separate free memory holes of 40 KB, 60 KB, and 80 KB. A process requires a contiguous allocation of 150 KB. Why can the process not be allocated without relocation or compaction?",
      options: [
        "The system has insufficient total free memory",
        "External fragmentation prevents a sufficiently large contiguous allocation",
        "Internal fragmentation consumes exactly 150 KB",
        "The process requires a larger CPU time quantum"
      ],
      correctAnswer: 1,
      explanation: "Total free memory is 40 + 60 + 80 = 180 KB. However, the largest individual hole is only 80 KB. External fragmentation prevents allocating the required contiguous 150 KB despite sufficient total free memory.",
      reference: "IT0035 Module 3 — Variable Partition Allocation and External Fragmentation."
    },
    {
      id: "prep019",
      type: "true_false",
      question: "Compaction can reduce external fragmentation by relocating processes and combining scattered free memory into a larger contiguous region.",
      correctAnswer: true,
      explanation: "Compaction rearranges allocated memory regions to consolidate free space. It requires suitable relocation support and may introduce processing overhead.",
      reference: "IT0035 Module 3 — Multiple Relocatable Variable Partitioning with Compaction."
    },
    {
      id: "prep020",
      type: "multiple_choice",
      question: "A system has 256 KB of memory, including 56 KB reserved for the OS. Jobs J1 and J2 occupy 70 KB and 80 KB, respectively. Job J3 requires 60 KB. If compaction is available, how much additional memory must become free before J3 can be admitted?",
      options: [
        "50 KB",
        "60 KB",
        "10 KB",
        "20 KB"
      ],
      correctAnswer: 2,
      explanation: "User memory = 256 - 56 = 200 KB.\nFree memory = 200 - 70 - 80 = 50 KB.\nJ3 needs 60 KB, so an additional 10 KB must become free. Compaction consolidates free space but does not increase its total amount.",
      reference: "IT0035 Module 3 — Variable Partition Allocation; independently computed example."
    },
    {
      id: "prep021",
      type: "multiple_choice",
      question: "A system has 128 bytes of main memory and a frame size of 8 bytes. How many physical frames are available before reserving any frames for the operating system?",
      options: [
        "16",
        "8",
        "32",
        "64"
      ],
      correctAnswer: 0,
      explanation: "Number of physical frames = Main memory size / Frame size.\n128 / 8 = 16 frames.",
      reference: "IT0035 Module 4 — Virtual Memory Mapping and Paging."
    },
    {
      id: "prep022",
      type: "multiple_choice",
      question: "A process has a logical address space of 35 bytes and uses a page size of 8 bytes. How many pages are required?",
      options: [
        "3 pages",
        "4 pages",
        "8 pages",
        "5 pages"
      ],
      correctAnswer: 3,
      explanation: "Number of pages = ceiling(Process size / Page size).\n35 / 8 = 4.375.\nThe process requires 5 pages because the remaining 3 bytes need another page.",
      reference: "IT0035 Module 4 — Paging and Page Allocation."
    },
    {
      id: "prep023",
      type: "multiple_choice",
      question: "A process requires 35 bytes and is allocated five pages of 8 bytes each. How much internal fragmentation occurs in its final page?",
      options: [
        "3 bytes",
        "5 bytes",
        "8 bytes",
        "0 bytes"
      ],
      correctAnswer: 1,
      explanation: "Allocated memory = 5 × 8 = 40 bytes.\nInternal fragmentation = 40 - 35 = 5 bytes.",
      reference: "IT0035 Module 4 — Paging and Internal Fragmentation."
    },
    {
      id: "prep024",
      type: "multiple_choice",
      question: "Given a page size of 8 bytes, what are the page number and page offset of logical address 29? Assume zero-based numbering.",
      options: [
        "Page 4, offset 5",
        "Page 5, offset 3",
        "Page 3, offset 5",
        "Page 3, offset 4"
      ],
      correctAnswer: 2,
      explanation: "Page number = floor(29 / 8) = 3.\nOffset = 29 mod 8 = 5.\nThe logical address is therefore page 3 with offset 5.",
      reference: "IT0035 Module 4 — Logical Address Translation."
    },
    {
      id: "prep025",
      type: "multiple_choice",
      question: "Given a page size of 8 bytes, logical address 29 belongs to page 3. If page 3 is mapped to physical frame 6, what is the physical address?",
      options: [
        "53",
        "48",
        "51",
        "61"
      ],
      correctAnswer: 0,
      explanation: "Offset = 29 mod 8 = 5.\nPhysical address = (Frame number × Frame size) + Offset.\n(6 × 8) + 5 = 53.",
      reference: "IT0035 Module 4 — Virtual Memory Mapping; independently computed address translation."
    },
    {
      id: "prep026",
      type: "true_false",
      question: "A page fault occurs every time a process accesses a page that is already resident in physical memory and is permitted to access it.",
      correctAnswer: false,
      explanation: "An ordinary permitted access to a resident page does not require a demand-paging page fault. A page fault can occur when a required page is not resident or when certain memory access conditions require operating system intervention.",
      reference: "IT0035 Module 4 — Demand Paging and Page Faults."
    },
    {
      id: "prep027",
      type: "multiple_choice",
      question: "Which bit indicates that a resident page has been modified and may need to be written back to secondary storage before replacement?",
      options: [
        "Reference bit",
        "Valid bit",
        "Sign bit",
        "Modify bit"
      ],
      correctAnswer: 3,
      explanation: "The modify bit, also called the dirty bit, records whether a page has been written to. A modified page may require write-back before its physical frame is reused.",
      reference: "IT0035 Module 4 — Page Replacement and Modify Bit."
    },
    {
      id: "prep028",
      type: "multiple_choice",
      question: "Given 3 initially empty frames and the reference string 1, 2, 3, 1, 4, 2, 5, using FIFO page replacement, how many page faults occur?",
      options: [
        "4",
        "5",
        "6",
        "7"
      ],
      correctAnswer: 1,
      explanation: "FIFO removes the oldest loaded page.\nReference: 1 2 3 1 4 2 5.\nResult: F F F H F H F.\nPage faults = 5.\nPage hits = 2.\nThe hit on page 1 does not change its FIFO insertion order.",
      reference: "IT0035 Module 4 — FIFO Page Replacement; independently computed reference string."
    },
    {
      id: "prep029",
      type: "multiple_choice",
      question: "Given 3 initially empty frames and the reference string 1, 2, 3, 1, 4, 2, 5, using LRU page replacement, how many page faults occur?",
      options: [
        "4",
        "5",
        "6",
        "7"
      ],
      correctAnswer: 2,
      explanation: "LRU removes the least recently referenced resident page.\nReference: 1 2 3 1 4 2 5.\nResult: F F F H F F F.\nPage faults = 6.\nPage hits = 1.",
      reference: "IT0035 Module 4 — Least Recently Used Page Replacement; independently computed reference string."
    },
    {
      id: "prep030",
      type: "multiple_choice",
      question: "Given 3 initially empty frames and the reference string 1, 2, 3, 1, 4, 2, 5, using Optimal page replacement, how many page hits occur?",
      options: [
        "2",
        "1",
        "3",
        "4"
      ],
      correctAnswer: 0,
      explanation: "Optimal replaces a page whose next reference is farthest in the future, or a page that will not be referenced again.\nResult: F F F H F H F.\nPage hits = 2 and page faults = 5.\nOptimal provides the minimum possible fault count for the given reference string and frame count.",
      reference: "IT0035 Module 4 — Optimal Page Replacement; independently computed reference string."
    },
    {
      id: "prep031",
      type: "multiple_choice",
      question: "Which term refers to the time required to move a magnetic disk's read-write head to the desired track?",
      options: [
        "Rotational latency",
        "Transfer time",
        "Response time",
        "Seek time"
      ],
      correctAnswer: 3,
      explanation: "Seek time is the time needed to position the disk head over the desired track. Rotational latency is the time waiting for the desired sector to rotate into position.",
      reference: "IT0035 Module 5 — Mass Storage Structure Concepts and Disk Access Time."
    },
    {
      id: "prep032",
      type: "multiple_choice",
      question: "After a hard disk's read-write head reaches the correct track, it waits for the requested sector to rotate beneath it. What is this waiting time called?",
      options: [
        "Seek time",
        "Rotational latency",
        "CPU burst time",
        "Transfer time"
      ],
      correctAnswer: 1,
      explanation: "Rotational latency is the delay caused by waiting for the required disk sector to rotate beneath the positioned read-write head.",
      reference: "IT0035 Module 5 — Magnetic Disk Structure and Rotational Latency."
    },
    {
      id: "prep033",
      type: "multiple_choice",
      question: "A disk rotates at 7200 RPM. Assuming uniformly distributed sector positions, what is its approximate average rotational latency?",
      options: [
        "8.33 ms",
        "2.08 ms",
        "4.17 ms",
        "12.50 ms"
      ],
      correctAnswer: 2,
      explanation: "7200 RPM / 60 = 120 revolutions per second.\nOne revolution takes 1000 / 120 = 8.33 ms.\nAverage rotational latency is half a revolution: 8.33 / 2 = approximately 4.17 ms.",
      reference: "IT0035 Module 5 — Disk Performance; independently computed rotational latency."
    },
    {
      id: "prep034",
      type: "multiple_choice",
      question: "Which free-space management technique represents each disk block using a single binary digit?",
      options: [
        "Bit vector",
        "Grouping",
        "Counting",
        "Linked allocation"
      ],
      correctAnswer: 0,
      explanation: "A bit vector or bitmap uses one bit per disk block to represent its allocation status. The meanings assigned to 0 and 1 depend on the implementation.",
      reference: "IT0035 Module 5 — Free-Space Management, Bit Vector."
    },
    {
      id: "prep035",
      type: "multiple_choice",
      question: "A free-space management system records that 15 consecutive free blocks begin at disk block 120 instead of recording every free block separately. Which technique is being used?",
      options: [
        "Bit vector",
        "Linked list",
        "Direct indexing",
        "Counting"
      ],
      correctAnswer: 3,
      explanation: "Counting represents a contiguous sequence of free blocks using its starting block address and the number of consecutive free blocks. In this case, the free range extends from block 120 through block 134.",
      reference: "IT0035 Module 5 — Free-Space Management, Counting."
    },
    {
      id: "prep036",
      type: "multiple_choice",
      question: "Given the disk request queue 40, 10, 70, 25, and an initial read-write head position of 30, what is the total head movement using FCFS?",
      options: [
        "135 tracks",
        "145 tracks",
        "120 tracks",
        "100 tracks"
      ],
      correctAnswer: 1,
      explanation: "FCFS follows the original request order.\nHead movement: 30 → 40 → 10 → 70 → 25.\nTHM = 10 + 30 + 60 + 45 = 145 tracks.",
      reference: "IT0035 Module 5 — Disk Scheduling Techniques; FCFS, independently computed example."
    },
    {
      id: "prep037",
      type: "multiple_choice",
      question: "Given the disk request queue 40, 10, 70, 25, and an initial read-write head position of 30, which request is serviced first using SSTF?",
      options: [
        "Track 40",
        "Track 10",
        "Track 25",
        "Track 70"
      ],
      correctAnswer: 2,
      explanation: "Distances from track 30 are: track 40 = 10, track 10 = 20, track 70 = 40, and track 25 = 5. SSTF selects track 25 because it is the closest pending request.",
      reference: "IT0035 Module 5 — Shortest Seek Time First."
    },
    {
      id: "prep038",
      type: "multiple_choice",
      question: "Given the disk request queue 40, 10, 70, 25, and an initial read-write head position of 30, what is the total head movement using SSTF? If two requests are equally close, select the lower-numbered track first.",
      options: [
        "80 tracks",
        "75 tracks",
        "90 tracks",
        "145 tracks"
      ],
      correctAnswer: 0,
      explanation: "Head movement: 30 → 25 → 10 → 40 → 70.\nAfter reaching track 25, tracks 10 and 40 are equally distant at 15 tracks. The specified tie-breaking rule selects track 10.\nTHM = 5 + 15 + 30 + 30 = 80 tracks.",
      reference: "IT0035 Module 5 — SSTF Disk Scheduling; independently computed example."
    },
    {
      id: "prep039",
      type: "multiple_choice",
      question: "A disk contains tracks 0–99. Pending requests are 12, 24, 45, 68, and 90. The read-write head starts at track 50 and moves toward higher tracks using SCAN. What is the total head movement until all requests have been serviced?",
      options: [
        "118 tracks",
        "127 tracks",
        "99 tracks",
        "136 tracks"
      ],
      correctAnswer: 3,
      explanation: "SCAN services requests toward higher tracks, reaches the disk boundary, and then reverses direction.\nSequence: 50 → 68 → 90 → 99 → 45 → 24 → 12.\nTHM = (99 - 50) + (99 - 12) = 49 + 87 = 136 tracks.",
      reference: "IT0035 Module 5 — SCAN Disk Scheduling; independently computed example."
    },
    {
      id: "prep040",
      type: "multiple_choice",
      question: "A disk contains tracks 0–99. Pending requests are 12, 24, 45, 68, and 90. The read-write head starts at track 50 and moves toward higher tracks using LOOK. What is the total head movement?",
      options: [
        "136 tracks",
        "118 tracks",
        "127 tracks",
        "85 tracks"
      ],
      correctAnswer: 1,
      explanation: "LOOK reverses at the highest pending request rather than traveling to the physical boundary.\nSequence: 50 → 68 → 90 → 45 → 24 → 12.\nTHM = (90 - 50) + (90 - 12) = 40 + 78 = 118 tracks.",
      reference: "IT0035 Module 5 — LOOK Disk Scheduling; independently computed example."
    },
    {
      id: "prep041",
      type: "multiple_choice",
      question: "A disk contains tracks 0–99. Pending requests are 12, 24, 45, 68, and 90. The read-write head starts at track 50 and moves toward higher tracks using C-SCAN. Including the circular return movement, what is the total head movement?",
      options: [
        "94 tracks",
        "151 tracks",
        "193 tracks",
        "136 tracks"
      ],
      correctAnswer: 2,
      explanation: "C-SCAN services requests in one direction.\nSequence: 50 → 68 → 90 → 99 → 0 → 12 → 24 → 45.\nTHM = 49 + 99 + 45 = 193 tracks.\nThe circular movement from 99 to 0 contributes 99 tracks.",
      reference: "IT0035 Module 5 — Circular SCAN; independently computed example."
    },
    {
      id: "prep042",
      type: "multiple_choice",
      question: "A disk contains tracks 0–99. Pending requests are 12, 24, 45, 68, and 90. The read-write head starts at track 50 and moves toward higher tracks using C-LOOK. Including the circular movement, what is the total head movement?",
      options: [
        "151 tracks",
        "193 tracks",
        "118 tracks",
        "73 tracks"
      ],
      correctAnswer: 0,
      explanation: "C-LOOK moves between pending requests without visiting unused disk boundaries.\nSequence: 50 → 68 → 90 → 12 → 24 → 45.\nTHM = 18 + 22 + 78 + 12 + 21 = 151 tracks.",
      reference: "IT0035 Module 5 — Circular LOOK; independently computed example."
    },
    {
      id: "prep043",
      type: "multiple_choice",
      question: "A malicious program disguises itself as a legitimate application to persuade a user to install it. Which malware category best describes this behavior?",
      options: [
        "Firewall",
        "Worm",
        "Antivirus",
        "Trojan horse"
      ],
      correctAnswer: 3,
      explanation: "A Trojan horse appears legitimate or useful while concealing malicious functionality. Unlike a worm, it does not inherently need to replicate itself across systems.",
      reference: "IT0035 Module 6 — Protection and Security; NIST Cybersecurity Glossary, Trojan Horse."
    },
    {
      id: "prep044",
      type: "multiple_choice",
      question: "A malicious program automatically spreads across vulnerable computers without needing to attach itself to another executable file. What is it?",
      options: [
        "Macro virus",
        "Worm",
        "Trojan horse",
        "Firewall"
      ],
      correctAnswer: 1,
      explanation: "A worm is malware capable of propagating itself between systems. A traditional virus normally replicates by infecting a host program, document, or other suitable object.",
      reference: "IT0035 Module 6 — Malware Classification; https://csrc.nist.gov/glossary/term/worm"
    },
    {
      id: "prep045",
      type: "multiple_choice",
      question: "An employee receives a fraudulent email specifically customized for the company's finance department and is asked to reveal account credentials. Which attack is demonstrated?",
      options: [
        "Smishing",
        "Vishing",
        "Spear phishing",
        "Disk corruption"
      ],
      correctAnswer: 2,
      explanation: "Spear phishing targets particular individuals or organizations using customized deceptive communications. Smishing uses text messages, while vishing uses voice communication.",
      reference: "IT0035 Module 6 — Phishing and Social Engineering; NIST Cybersecurity Glossary."
    },
    {
      id: "prep046",
      type: "multiple_choice",
      question: "Which security principle is applied when an ordinary employee receives only the permissions necessary to complete assigned responsibilities?",
      options: [
        "Least privilege",
        "Unrestricted access",
        "Resource replication",
        "Public authentication"
      ],
      correctAnswer: 0,
      explanation: "Least privilege limits users and processes to the permissions necessary for their legitimate functions. This reduces the potential impact of mistakes, compromised accounts, and unauthorized activity.",
      reference: "IT0035 Module 6 — Access Control and Protection; https://csrc.nist.gov/glossary/term/least_privilege"
    },
    {
      id: "prep047",
      type: "multiple_choice",
      question: "An operating system uses file permissions and authentication controls to prevent unauthorized users from accessing sensitive information. Which key property of a survivable system is primarily demonstrated?",
      options: [
        "Recognition of attacks",
        "Recovery of full services",
        "Damage reporting",
        "Resistance to attacks"
      ],
      correctAnswer: 3,
      explanation: "Resistance focuses on preventing or withstanding attacks through protective controls. Authentication and access restrictions reduce opportunities for unauthorized access.",
      reference: "IT0035 Module 6 — Role of Operating System in Security; SEI Survivable Network Analysis, Resistance."
    },
    {
      id: "prep048",
      type: "multiple_choice",
      question: "A security tool compares current system-file hashes with trusted baseline hashes to detect unauthorized modifications. Which survivability property is primarily involved?",
      options: [
        "Recovery",
        "Recognition of attacks and damage",
        "Disk scheduling",
        "Resource allocation"
      ],
      correctAnswer: 1,
      explanation: "Integrity checking detects unexpected changes to system files. In the survivable-system framework, this primarily supports recognition of attacks and damage.",
      reference: "IT0035 Module 6 — Survivable Systems; Recognition and Integrity Checking."
    },
    {
      id: "prep049",
      type: "multiple_select",
      question: "Which of the following are key properties of a survivable system? Select three.",
      options: [
        "Resistance to attacks",
        "Elimination of all system documentation",
        "Recognition of attacks and damage",
        "Recovery of essential and full services",
        "Permanent removal of backup facilities"
      ],
      correctAnswer: [0, 2, 3],
      explanation: "The three principal survivability properties discussed in the SEI framework are resistance, recognition, and recovery. They allow systems to withstand attacks, identify compromise, and restore essential or complete functionality.",
      reference: "IT0035 Module 6 — Survivable Systems; Carnegie Mellon Software Engineering Institute, Survivable Network Analysis."
    },
    {
      id: "prep050",
      type: "multiple_choice",
      question: "A ransomware incident disrupts access to critical organizational files. The organization isolates affected systems and restores clean data from verified backups. Which survivability property is most directly supported by restoring the files?",
      options: [
        "Resistance to attacks",
        "Recognition of attacks",
        "Recovery of essential and full services",
        "Unauthorized resource sharing"
      ],
      correctAnswer: 2,
      explanation: "Restoring clean data and essential functionality supports recovery. Verified backups and contingency planning help organizations resume operations after security incidents.",
      reference: "IT0035 Module 6 — Protection and Security; Survivability, Backup and Recovery."
    },
    
    {
      id: "prep051",
      type: "multiple_choice",
      question: "Which operating system component provides a mechanism for application programs to request services from the kernel?",
      options: [
        "Disk sectors",
        "System calls",
        "Page frames",
        "Boot partitions"
      ],
      correctAnswer: 1,
      explanation: "System calls provide an interface through which applications request operating system services such as file access, process creation, and memory allocation.",
      reference: "IT0035 Module 1 — Operating System Structure and System Calls."
    },
    {
      id: "prep052",
      type: "multiple_choice",
      question: "Which type of operating system processes groups of jobs with minimal direct interaction between the user and the computer during execution?",
      options: [
        "Real-time operating system",
        "Time-sharing operating system",
        "Distributed operating system",
        "Batch operating system"
      ],
      correctAnswer: 3,
      explanation: "Batch operating systems collect jobs and process them in groups, generally without continuous interactive user involvement.",
      reference: "IT0035 Module 1 — Types of Operating Systems, Batch Systems."
    },
    {
      id: "prep053",
      type: "true_false",
      question: "In a tightly coupled multiprocessor system, processors may share main memory and other hardware resources.",
      correctAnswer: true,
      explanation: "Tightly coupled multiprocessor systems generally share memory and other resources, unlike loosely coupled distributed systems whose nodes have independent memory.",
      reference: "IT0035 Module 1 — Multiprocessor and Distributed Systems."
    },
    {
      id: "prep054",
      type: "multiple_choice",
      question: "An operating system rapidly switches CPU execution among several interactive users so that each receives timely responses. Which concept is illustrated?",
      options: [
        "Time-sharing",
        "Disk compaction",
        "Single-stream batch processing",
        "Sequential file allocation"
      ],
      correctAnswer: 0,
      explanation: "Time-sharing divides CPU time among multiple processes or users to support interactive computing and responsive execution.",
      reference: "IT0035 Module 1 — Time-Sharing Operating Systems."
    },
    {
      id: "prep055",
      type: "multiple_choice",
      question: "Which of the following best describes the relationship between an operating system and computer hardware?",
      options: [
        "The operating system replaces all physical hardware.",
        "Application programs must independently manage every hardware resource.",
        "The operating system manages hardware resources and provides services to applications.",
        "The operating system is used exclusively for storing files."
      ],
      correctAnswer: 2,
      explanation: "An operating system acts as a resource manager and provides abstractions and services that allow applications to use hardware safely and efficiently.",
      reference: "IT0035 Module 1 — Operating System Functions."
    },
    {
      id: "prep056",
      type: "multiple_choice",
      question: "A running process requests data from a disk and cannot continue until the requested data becomes available. To which state does the process transition?",
      options: [
        "Ready",
        "New",
        "Waiting",
        "Terminated"
      ],
      correctAnswer: 2,
      explanation: "A running process enters the waiting or blocked state when it must wait for an event such as completion of an I/O operation.",
      reference: "IT0035 Module 2 — Process States and State Transitions."
    },
    {
      id: "prep057",
      type: "true_false",
      question: "A process in the ready state is necessarily executing instructions on the CPU.",
      correctAnswer: false,
      explanation: "A ready process is eligible to execute but is waiting for CPU allocation. Only a process in the running state is currently executing on a processor.",
      reference: "IT0035 Module 2 — Process Management."
    },
    {
      id: "prep058",
      type: "multiple_choice",
      question: "What operation saves the execution state of one process and restores the execution state of another process?",
      options: [
        "Context switching",
        "Memory compaction",
        "Disk formatting",
        "Page indexing"
      ],
      correctAnswer: 0,
      explanation: "A context switch saves the current execution context and restores another process's context, allowing the CPU to switch between processes.",
      reference: "IT0035 Module 2 — Context Switching and Process Control Blocks."
    },
    {
      id: "prep059",
      type: "multiple_choice",
      question: "Given three processes with arrival time 0 and CPU burst times P1 = 8 ms, P2 = 4 ms, and P3 = 2 ms, using FCFS in the order P1, P2, P3, what is the turnaround time of P3?",
      options: [
        "12 ms",
        "10 ms",
        "6 ms",
        "14 ms"
      ],
      correctAnswer: 3,
      explanation: "P1 executes from 0 to 8, P2 from 8 to 12, and P3 from 12 to 14. Turnaround time equals completion time minus arrival time, so P3 has a turnaround time of 14 ms.",
      reference: "IT0035 Module 2 — FCFS Scheduling; independently computed example."
    },
    {
      id: "prep060",
      type: "multiple_choice",
      question: "Given three processes with arrival time 0 and CPU burst times P1 = 8 ms, P2 = 4 ms, and P3 = 2 ms, what is the average waiting time using nonpreemptive SJF?",
      options: [
        "4.00 ms",
        "2.67 ms",
        "6.67 ms",
        "8.00 ms"
      ],
      correctAnswer: 1,
      explanation: "SJF order: P3, P2, P1. Waiting times are 0, 2, and 6 ms. Average waiting time = (0 + 2 + 6) / 3 = approximately 2.67 ms.",
      reference: "IT0035 Module 2 — Shortest Job First; independently computed example."
    },
    {
      id: "prep061",
      type: "multiple_choice",
      question: "Processes P1, P2, and P3 arrive at time 0 in that order, with burst times of 5, 4, and 2 ms respectively. Using Round Robin with a 2 ms quantum and no context-switch overhead, what is the completion time of P2?",
      options: [
        "6 ms",
        "8 ms",
        "10 ms",
        "11 ms"
      ],
      correctAnswer: 2,
      explanation: "Execution sequence: P1(0–2), P2(2–4), P3(4–6), P1(6–8), P2(8–10), P1(10–11). P2 finishes at time 10 ms.",
      reference: "IT0035 Module 2 — Round Robin Scheduling; independently computed example."
    },
    {
      id: "prep062",
      type: "multiple_choice",
      question: "A process arrives at time 3 ms, finishes at time 18 ms, and requires a total CPU burst of 7 ms without I/O waiting. What is its waiting time?",
      options: [
        "8 ms",
        "15 ms",
        "11 ms",
        "7 ms"
      ],
      correctAnswer: 0,
      explanation: "Turnaround time = 18 - 3 = 15 ms. Waiting time = Turnaround time - CPU burst time = 15 - 7 = 8 ms.",
      reference: "IT0035 Module 2 — CPU Scheduling Performance Criteria."
    },
    {
      id: "prep063",
      type: "multiple_choice",
      question: "Which scheduling algorithm may interrupt the currently running process when a newly arrived process has a shorter remaining execution time?",
      options: [
        "FCFS",
        "Nonpreemptive SJF",
        "Nonpreemptive priority scheduling",
        "Shortest Remaining Time First"
      ],
      correctAnswer: 3,
      explanation: "Shortest Remaining Time First is the preemptive form of SJF. A newly available process may preempt the current process if its remaining CPU burst is shorter.",
      reference: "IT0035 Module 2 — Preemptive CPU Scheduling."
    },
    {
      id: "prep064",
      type: "multiple_choice",
      question: "A fixed memory partition has a capacity of 128 KB. A process requiring 93 KB occupies this partition. How much internal fragmentation exists?",
      options: [
        "93 KB",
        "35 KB",
        "128 KB",
        "45 KB"
      ],
      correctAnswer: 1,
      explanation: "Internal fragmentation is unused space within an allocated partition. Internal fragmentation = 128 - 93 = 35 KB.",
      reference: "IT0035 Module 3 — Fixed Partition Allocation."
    },
    {
      id: "prep065",
      type: "multiple_choice",
      question: "The free memory holes, in address order, are 90 KB, 250 KB, 120 KB, and 180 KB. A process requires 110 KB. Which hole is selected by First Fit?",
      options: [
        "90 KB",
        "120 KB",
        "180 KB",
        "250 KB"
      ],
      correctAnswer: 3,
      explanation: "First Fit chooses the first hole large enough for the process. The 90 KB hole is insufficient, and the next hole of 250 KB satisfies the requirement.",
      reference: "IT0035 Module 3 — First Fit Allocation."
    },
    {
      id: "prep066",
      type: "multiple_choice",
      question: "The free memory holes are 90 KB, 250 KB, 120 KB, and 180 KB. A process requires 110 KB. Using Best Fit, how much free memory remains in the selected hole?",
      options: [
        "10 KB",
        "140 KB",
        "70 KB",
        "20 KB"
      ],
      correctAnswer: 0,
      explanation: "Best Fit selects the smallest sufficient hole, which is 120 KB. The remaining free space is 120 - 110 = 10 KB.",
      reference: "IT0035 Module 3 — Best Fit Allocation."
    },
    {
      id: "prep067",
      type: "multiple_choice",
      question: "The free memory holes are 90 KB, 250 KB, 120 KB, and 180 KB. A process requires 110 KB. Using Worst Fit, how much memory remains in the selected hole?",
      options: [
        "70 KB",
        "10 KB",
        "140 KB",
        "110 KB"
      ],
      correctAnswer: 2,
      explanation: "Worst Fit selects the largest available hole, which is 250 KB. The remaining free memory is 250 - 110 = 140 KB.",
      reference: "IT0035 Module 3 — Worst Fit Allocation."
    },
    {
      id: "prep068",
      type: "true_false",
      question: "Multiple variable partition allocation without compaction guarantees that external fragmentation will never occur.",
      correctAnswer: false,
      explanation: "Variable-sized contiguous allocations can leave scattered free holes when processes terminate. These holes can produce external fragmentation, particularly when compaction is unavailable.",
      reference: "IT0035 Module 3 — Multiple Variable Partition Allocation."
    },
    {
      id: "prep069",
      type: "multiple_choice",
      question: "Given total memory of 300 KB and an OS occupying 60 KB, jobs J1 and J2 occupy 100 KB and 90 KB respectively. What is the total free user memory?",
      options: [
        "60 KB",
        "50 KB",
        "110 KB",
        "150 KB"
      ],
      correctAnswer: 1,
      explanation: "User memory = 300 - 60 = 240 KB. Free memory = 240 - 100 - 90 = 50 KB.",
      reference: "IT0035 Module 3 — Memory Allocation; independently computed example."
    },
    {
      id: "prep070",
      type: "multiple_choice",
      question: "A system has 256 KB of total memory and reserves 56 KB for the OS. J1 requires 120 KB, arrives at 10:00, and runs for 10 minutes. J2 requires 100 KB, arrives at 10:03, and runs for 8 minutes. Assuming immediate allocation when sufficient contiguous memory becomes available, when can J2 first be allocated?",
      options: [
        "10:03",
        "10:08",
        "10:11",
        "10:10"
      ],
      correctAnswer: 3,
      explanation: "User memory is 200 KB. While J1 occupies 120 KB, only 80 KB remains available, which is insufficient for J2. J1 finishes at 10:10, allowing J2 to enter at that time.",
      reference: "IT0035 Module 3 — Variable Partition Allocation; independently computed example."
    },
    {
      id: "prep071",
      type: "multiple_choice",
      question: "A job arrives at 12:05, is allocated memory at 12:12, and runs for 15 minutes. Assuming uninterrupted execution after allocation, what are its waiting time and finishing time?",
      options: [
        "7 minutes; 12:27",
        "15 minutes; 12:20",
        "12 minutes; 12:27",
        "7 minutes; 12:20"
      ],
      correctAnswer: 0,
      explanation: "Waiting time = 12:12 - 12:05 = 7 minutes. Finishing time = 12:12 + 15 minutes = 12:27.",
      reference: "IT0035 Module 3 — Memory Allocation Tables and Waiting Time."
    },
    {
      id: "prep072",
      type: "multiple_choice",
      question: "Which memory management technique divides a program into logical units such as code, data, and stack, whose sizes may differ?",
      options: [
        "Paging",
        "Fixed partitioning",
        "Segmentation",
        "Disk scheduling"
      ],
      correctAnswer: 2,
      explanation: "Segmentation divides a program into logical, variable-sized segments. Paging instead divides the address space into fixed-sized pages.",
      reference: "IT0035 Module 4 — Segmentation and Paging."
    },
    {
      id: "prep073",
      type: "multiple_choice",
      question: "A segment table contains a base address of 500 and a segment limit of 100 bytes for segment 2. What is the physical address corresponding to segment 2, offset 75?",
      options: [
        "425",
        "600",
        "175",
        "575"
      ],
      correctAnswer: 3,
      explanation: "The offset of 75 is valid because it is less than the segment limit of 100. Physical address = Base + Offset = 500 + 75 = 575.",
      reference: "IT0035 Module 4 — Segmentation and Address Translation."
    },
    {
      id: "prep074",
      type: "multiple_choice",
      question: "A segment has a length of 100 bytes. Assuming zero-based offsets, which offset is invalid?",
      options: [
        "100",
        "99",
        "75",
        "0"
      ],
      correctAnswer: 0,
      explanation: "A 100-byte segment has valid offsets from 0 through 99. Offset 100 is outside the segment and must be rejected.",
      reference: "IT0035 Module 4 — Segment Table and Bounds Checking."
    },
    {
      id: "prep075",
      type: "multiple_choice",
      question: "A page size is 16 bytes, and logical page 4 maps to physical frame 9. What is the physical address corresponding to logical address 70?",
      options: [
        "144",
        "150",
        "154",
        "160"
      ],
      correctAnswer: 1,
      explanation: "Logical page = floor(70 / 16) = 4. Offset = 70 mod 16 = 6. Physical address = (9 × 16) + 6 = 150.",
      reference: "IT0035 Module 4 — Virtual Memory Mapping; independently computed example."
    },
    {
      id: "prep076",
      type: "true_false",
      question: "In a paging system, a process's logical pages must always occupy physically consecutive frames in main memory.",
      correctAnswer: false,
      explanation: "Paging allows logical pages to occupy noncontiguous physical frames. The page table records the mapping between logical page numbers and physical frame numbers.",
      reference: "IT0035 Module 4 — Paging and Physical Memory Allocation."
    },
    {
      id: "prep077",
      type: "multiple_choice",
      question: "Given 3 initially empty frames and the reference string 2, 3, 2, 1, 5, 2, 4, 5, using FIFO page replacement, how many page faults occur?",
      options: [
        "4",
        "5",
        "6",
        "7"
      ],
      correctAnswer: 2,
      explanation: "Reference: 2 3 2 1 5 2 4 5.\nFIFO result: F F H F F F F H.\nPage faults = 6; page hits = 2. Hits do not change FIFO insertion order.",
      reference: "IT0035 Module 4 — FIFO Page Replacement; independently computed example."
    },
    {
      id: "prep078",
      type: "multiple_choice",
      question: "Given 3 initially empty frames and the reference string 2, 3, 2, 1, 5, 2, 4, 5, using LRU page replacement, how many page hits occur?",
      options: [
        "3",
        "2",
        "4",
        "5"
      ],
      correctAnswer: 0,
      explanation: "Reference: 2 3 2 1 5 2 4 5.\nLRU result: F F H F F H F H.\nPage hits = 3; page faults = 5.",
      reference: "IT0035 Module 4 — LRU Page Replacement; independently computed example."
    },
    {
      id: "prep079",
      type: "multiple_choice",
      question: "Given 3 initially empty frames and the reference string 2, 3, 2, 1, 5, 2, 4, 5, using Optimal page replacement, how many page faults occur?",
      options: [
        "8",
        "6",
        "4",
        "5"
      ],
      correctAnswer: 3,
      explanation: "Optimal removes pages that will not be used again or whose next use is farthest in the future. For this reference string, the five distinct pages must each be loaded at least once, and Optimal achieves exactly 5 faults and 3 hits.",
      reference: "IT0035 Module 4 — Optimal Page Replacement; independently computed example."
    },
    {
      id: "prep080",
      type: "multiple_choice",
      question: "A page replacement algorithm processes 25 memory references and produces 10 page faults. What is its page-hit rate?",
      options: [
        "40%",
        "60%",
        "25%",
        "75%"
      ],
      correctAnswer: 1,
      explanation: "Page hits = 25 - 10 = 15. Hit rate = (15 / 25) × 100 = 60%. The page-fault rate is 40%.",
      reference: "IT0035 Module 4 — Page Replacement Performance."
    },
    {
      id: "prep081",
      type: "multiple_choice",
      question: "A virtual memory system spends most of its time transferring pages between secondary storage and RAM rather than executing useful instructions. What is this condition called?",
      options: [
        "Compaction",
        "Multiprogramming",
        "Thrashing",
        "Spooling"
      ],
      correctAnswer: 2,
      explanation: "Thrashing occurs when excessive page faults and paging operations consume most available processing time. It often happens when processes have too few frames to maintain their active working sets.",
      reference: "IT0035 Module 4 — Virtual Memory and Thrashing."
    },
    {
      id: "prep082",
      type: "multiple_choice",
      question: "Which of the following describes the main difference between magnetic tape and magnetic disk storage?",
      options: [
        "Magnetic tape is primarily sequential-access storage, while magnetic disks support direct access.",
        "Magnetic disks cannot store data permanently.",
        "Magnetic tape always provides faster random access than magnetic disks.",
        "Magnetic disks do not use magnetic recording."
      ],
      correctAnswer: 0,
      explanation: "Magnetic tape normally accesses recorded information sequentially, while disks can access specific storage locations more directly by positioning their heads and locating the required sectors.",
      reference: "IT0035 Module 5 — Mass Storage Structure Concepts."
    },
    {
      id: "prep083",
      type: "multiple_choice",
      question: "A magnetic disk requires 5 ms of seek time, 4 ms of rotational latency, and 2 ms to transfer the requested data. Ignoring other delays, what is the total access and transfer time?",
      options: [
        "9 ms",
        "7 ms",
        "13 ms",
        "11 ms"
      ],
      correctAnswer: 3,
      explanation: "Total time = Seek time + Rotational latency + Transfer time = 5 + 4 + 2 = 11 ms.",
      reference: "IT0035 Module 5 — Disk Access Time."
    },
    {
      id: "prep084",
      type: "multiple_choice",
      question: "Which disk recording technique maintains a constant rotational speed regardless of the current track radius?",
      options: [
        "Constant Linear Velocity",
        "Constant Angular Velocity",
        "Circular Seek Velocity",
        "Variable Page Velocity"
      ],
      correctAnswer: 1,
      explanation: "Constant Angular Velocity (CAV) maintains a constant angular rotational speed. Constant Linear Velocity (CLV) adjusts rotational speed to maintain a constant linear speed at the recording position.",
      reference: "IT0035 Module 5 — Magnetic Disk Characteristics and Recording Techniques."
    },
    {
      id: "prep085",
      type: "multiple_choice",
      question: "A disk has 8192 blocks. Its free-space management uses a bit vector with one bit per block. How many bytes are required for the bit vector, excluding metadata?",
      options: [
        "8192 bytes",
        "512 bytes",
        "1024 bytes",
        "2048 bytes"
      ],
      correctAnswer: 2,
      explanation: "The bitmap requires 8192 bits. Since one byte contains 8 bits, the required storage is 8192 / 8 = 1024 bytes.",
      reference: "IT0035 Module 5 — Free-Space Management and Bit Vectors."
    },
    {
      id: "prep086",
      type: "true_false",
      question: "In a counting-based free-space management system, a single entry may represent multiple contiguous free disk blocks.",
      correctAnswer: true,
      explanation: "Counting stores the starting address and length of a contiguous free-block region, reducing the need to store separate entries for every free block.",
      reference: "IT0035 Module 5 — Free-Space Management, Counting."
    },
    {
      id: "prep087",
      type: "multiple_choice",
      question: "Given disk requests 18, 75, 35, 90, and 22, with the head initially positioned at track 50, what is the total head movement using FCFS?",
      options: [
        "252 tracks",
        "220 tracks",
        "180 tracks",
        "192 tracks"
      ],
      correctAnswer: 0,
      explanation: "FCFS sequence: 50 → 18 → 75 → 35 → 90 → 22.\nTHM = 32 + 57 + 40 + 55 + 68 = 252 tracks.",
      reference: "IT0035 Module 5 — FCFS Disk Scheduling; independently computed example."
    },
    {
      id: "prep088",
      type: "multiple_choice",
      question: "Given disk requests 18, 75, 35, 90, and 22, with the head initially positioned at track 50, what is the total head movement using SSTF?",
      options: [
        "90 tracks",
        "140 tracks",
        "102 tracks",
        "104 tracks"
      ],
      correctAnswer: 3,
      explanation: "SSTF sequence: 50 → 35 → 22 → 18 → 75 → 90.\nTHM = 15 + 13 + 4 + 57 + 15 = 104 tracks.",
      reference: "IT0035 Module 5 — SSTF Disk Scheduling; independently computed example."
    },
    {
      id: "prep089",
      type: "multiple_choice",
      question: "A disk has tracks 0–99, pending requests 18, 75, 35, 90, and 22, and an initial head position of 50. Using SCAN toward lower-numbered tracks, what is the total head movement until all requests are serviced?",
      options: [
        "104 tracks",
        "140 tracks",
        "173 tracks",
        "181 tracks"
      ],
      correctAnswer: 1,
      explanation: "SCAN sequence: 50 → 35 → 22 → 18 → 0 → 75 → 90.\nTHM = (50 - 0) + (90 - 0) = 140 tracks.",
      reference: "IT0035 Module 5 — SCAN Disk Scheduling; independently computed example."
    },
    {
      id: "prep090",
      type: "multiple_choice",
      question: "A disk has tracks 0–99, pending requests 18, 75, 35, 90, and 22, and an initial head position of 50. Using LOOK toward lower-numbered tracks, what is the total head movement?",
      options: [
        "140 tracks",
        "122 tracks",
        "104 tracks",
        "72 tracks"
      ],
      correctAnswer: 2,
      explanation: "LOOK sequence: 50 → 35 → 22 → 18 → 75 → 90.\nTHM = (50 - 18) + (90 - 18) = 32 + 72 = 104 tracks.",
      reference: "IT0035 Module 5 — LOOK Disk Scheduling; independently computed example."
    },
    {
      id: "prep091",
      type: "multiple_choice",
      question: "A disk has tracks 0–99, pending requests 18, 75, 35, 90, and 22, and an initial head position of 50. Using C-SCAN toward lower-numbered tracks, including the circular return movement, what is the total head movement?",
      options: [
        "173 tracks",
        "74 tracks",
        "119 tracks",
        "140 tracks"
      ],
      correctAnswer: 0,
      explanation: "C-SCAN sequence: 50 → 35 → 22 → 18 → 0 → 99 → 90 → 75.\nTHM = 50 + 99 + 24 = 173 tracks.",
      reference: "IT0035 Module 5 — Circular SCAN; independently computed example."
    },
    {
      id: "prep092",
      type: "multiple_choice",
      question: "A disk has tracks 0–99, pending requests 18, 75, 35, 90, and 22, and an initial head position of 50. Using C-LOOK toward lower-numbered tracks, including the circular movement, what is the total head movement?",
      options: [
        "173 tracks",
        "104 tracks",
        "140 tracks",
        "119 tracks"
      ],
      correctAnswer: 3,
      explanation: "C-LOOK sequence: 50 → 35 → 22 → 18 → 90 → 75.\nTHM = (50 - 18) + (90 - 18) + (90 - 75) = 32 + 72 + 15 = 119 tracks.",
      reference: "IT0035 Module 5 — Circular LOOK; independently computed example."
    },
    {
      id: "prep093",
      type: "multiple_choice",
      question: "A user enters a password to establish identity before accessing an operating system. Which security mechanism is being performed?",
      options: [
        "Authorization",
        "Authentication",
        "Accounting",
        "File allocation"
      ],
      correctAnswer: 1,
      explanation: "Authentication verifies a claimed identity. Authorization determines which resources and actions are permitted after identity has been established.",
      reference: "IT0035 Module 6 — Operating System Security; https://csrc.nist.gov/glossary/term/authentication"
    },
    {
      id: "prep094",
      type: "multiple_choice",
      question: "A user successfully signs in but is prevented from modifying a confidential system file because the account has read-only permissions. Which mechanism enforces this restriction?",
      options: [
        "Authentication",
        "Data compression",
        "Disk formatting",
        "Authorization"
      ],
      correctAnswer: 3,
      explanation: "Authorization determines the actions an authenticated identity is allowed to perform. Read-only permissions permit viewing a file but prohibit unauthorized modification.",
      reference: "IT0035 Module 6 — Access Control; https://csrc.nist.gov/glossary/term/authorization"
    },
    {
      id: "prep095",
      type: "multiple_choice",
      question: "An attacker calls an employee, impersonates a technical support representative, and requests the employee's password. Which specific phishing technique is illustrated?",
      options: [
        "Vishing",
        "Smishing",
        "Disk spoofing",
        "Macro infection"
      ],
      correctAnswer: 0,
      explanation: "Vishing is phishing performed through voice communication, such as telephone calls. The attacker impersonates a trusted person to obtain sensitive information.",
      reference: "IT0035 Module 6 — Phishing and Social Engineering."
    },
    {
      id: "prep096",
      type: "multiple_choice",
      question: "Which malware category is most directly associated with infecting document macros and spreading through documents or templates?",
      options: [
        "Network firewall",
        "Bootloader",
        "Macro virus",
        "Password manager"
      ],
      correctAnswer: 2,
      explanation: "Macro viruses infect documents or templates that support executable macro code. They may spread when infected documents are opened or shared.",
      reference: "IT0035 Module 6 — Malware and Macro Viruses."
    },
    {
      id: "prep097",
      type: "true_false",
      question: "A firewall can be configured to permit or deny network traffic according to source IP addresses, destination IP addresses, protocols, and port numbers.",
      correctAnswer: true,
      explanation: "Packet-filtering firewall rules can examine network addressing, protocols, and transport-layer ports. More advanced firewalls may also inspect connection states and application information.",
      reference: "IT0035 Module 6 — Firewalls and Network Access Control."
    },
    {
      id: "prep098",
      type: "multiple_choice",
      question: "Which of the following primarily supports the recognition of attacks rather than the recovery of services?",
      options: [
        "Restoring files from backups",
        "Intrusion detection and integrity checking",
        "Activating a disaster recovery site",
        "Reinstalling damaged operating system components"
      ],
      correctAnswer: 1,
      explanation: "Intrusion detection and integrity checking identify malicious activity or unauthorized modifications. Restoring files, activating recovery sites, and reinstalling components primarily support recovery.",
      reference: "IT0035 Module 6 — Survivable Systems, Recognition of Attacks and Damage."
    },
    {
      id: "prep099",
      type: "multiple_select",
      question: "Which of the following are appropriate measures for improving operating system protection and security? Select three.",
      options: [
        "Applying verified security updates",
        "Granting unrestricted administrator privileges to every user",
        "Restricting access using least privilege",
        "Maintaining verified backups and recovery procedures",
        "Disabling all security monitoring"
      ],
      correctAnswer: [0, 2, 3],
      explanation: "Security updates address known vulnerabilities, least privilege limits unauthorized access and potential damage, and verified backups support recovery. Unrestricted privileges and disabled monitoring weaken security.",
      reference: "IT0035 Module 6 — Operating System Protection and Security; NIST Cybersecurity Guidance."
    },
    {
      id: "prep100",
      type: "multiple_choice",
      question: "An organization uses authentication and access control to prevent attacks, intrusion detection to identify compromise, and contingency plans to restore essential services. What overall security concept is illustrated?",
      options: [
        "Memory virtualization",
        "Disk scheduling",
        "Process synchronization",
        "System survivability"
      ],
      correctAnswer: 3,
      explanation: "System survivability combines resistance, recognition, and recovery to maintain or restore essential functionality despite attacks, failures, or other adverse conditions.",
      reference: "IT0035 Module 6 — Survivable Systems; Resistance, Recognition, and Recovery."
    }

  ]
});
