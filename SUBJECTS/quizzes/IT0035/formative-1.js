
window.PandoraQuizzes.register({
  id: "IT0035-M1-FORMATIVE-01",
  subject: "IT0035",
  module: 1,
  assessmentGroup: "assessment-1",
  title: "Formative Assessment 1",
  kind: "formative",
  version: 1,
  description: "AI Assisted Formative 1 covering operating system fundamentals, multiprocessing, distributed systems, interrupts, virtualization, and cloud services.",
  createdAt: "2026-11-30T04:59:00+08:00",
  showOnHome: true,

  questions: [
    {
      id: "q1",
      type: "multiple_choice",
      question: "It is the central part of an OS which manages system resources and is always resident in memory.",
      options: [
        "BIOS",
        "Kernel",
        "Bootloader",
        "IOS"
      ],
      correctAnswer: 1,
      explanation: "The kernel is the core component of an operating system. It manages hardware resources, processes, memory, and communication between hardware and software.",
      reference: "AI Assisted Formative 1 - Operating System Fundamentals"
    },
    {
      id: "q2",
      type: "true_false",
      question: "A portion of main memory is dedicated to OS.",
      correctAnswer: true,
      explanation: "The operating system uses a portion of main memory for its kernel, system data structures, and other essential functions.",
      reference: "AI Assisted Formative 1 - Memory Management"
    },
    {
      id: "q3",
      type: "multiple_choice",
      question: "Distributed systems use ______ control processors to serve multiple real time applications and multiple users.",
      options: [
        "multiple",
        "dual",
        "zero",
        "single"
      ],
      correctAnswer: 0,
      explanation: "Distributed systems use multiple processors or computers that communicate and coordinate to handle workloads and serve users.",
      reference: "AI Assisted Formative 1 - Distributed Systems"
    },
    {
      id: "q4",
      type: "true_false",
      question: "Distributed systems is also known as loosely coupled system.",
      correctAnswer: true,
      explanation: "Distributed systems are commonly described as loosely coupled because their computing nodes operate with separate resources and communicate through a network.",
      reference: "AI Assisted Formative 1 - Distributed Systems"
    },
    {
      id: "q5",
      type: "true_false",
      question: "Kernel is the first program that loads after the bootloader.",
      correctAnswer: true,
      explanation: "In a typical boot sequence, the bootloader loads the operating system kernel into memory and transfers control to it so the operating system can initialize.",
      reference: "AI Assisted Formative 1 - Boot Process"
    },
    {
      id: "q6",
      type: "multiple_choice",
      question: "Operating system ______ and coordinates the use of the hardware among the various application programs for the various users.",
      options: [
        "checks",
        "controls",
        "terminates",
        "receives"
      ],
      correctAnswer: 1,
      explanation: "The operating system controls and coordinates hardware resource allocation among applications and users.",
      reference: "AI Assisted Formative 1 - Operating System Functions"
    },
    {
      id: "q7",
      type: "true_false",
      question: "Windows 10 is an example of hand-held operating system.",
      correctAnswer: false,
      explanation: "Windows 10 is primarily a desktop operating system. Handheld operating systems are generally designed for mobile devices, such as Android and iOS.",
      reference: "AI Assisted Formative 1 - Operating System Types"
    },
    {
      id: "q8",
      type: "multiple_choice",
      question: "A type of OS where the user has no direct interaction with the computer.",
      options: [
        "Time-Sharing OS",
        "BIOS",
        "Real Time OS",
        "Batch OS"
      ],
      correctAnswer: 3,
      explanation: "A batch operating system processes groups of jobs without requiring direct user interaction during execution.",
      reference: "AI Assisted Formative 1 - Batch Operating Systems"
    },
    {
      id: "q9",
      type: "true_false",
      question: "Distributed system is also known as tightly coupled system.",
      correctAnswer: false,
      explanation: "Distributed systems are generally classified as loosely coupled systems. Tightly coupled systems typically share memory or other closely integrated computing resources.",
      reference: "AI Assisted Formative 1 - System Coupling"
    },
    {
      id: "q10",
      type: "true_false",
      question: "Using the computer hardware in an efficient manner is one of the goals of OS.",
      correctAnswer: true,
      explanation: "One goal of an operating system is to use computer resources efficiently while supporting applications and users.",
      reference: "AI Assisted Formative 1 - Operating System Goals"
    },
    {
      id: "q11",
      type: "true_false",
      question: "A computer system is made up of various components such as hardware and software.",
      correctAnswer: true,
      explanation: "A computer system consists of hardware components and software, including the operating system and application programs.",
      reference: "AI Assisted Formative 1 - Computer System Components"
    },
    {
      id: "q12",
      type: "true_false",
      question: "Asymmetric clustering has one machine in hot-standby mode.",
      correctAnswer: true,
      explanation: "In asymmetric clustering, one machine may remain in hot-standby mode while another runs applications. The standby machine can take over when a failure occurs.",
      reference: "AI Assisted Formative 1 - Clustering"
    },
    {
      id: "q13",
      type: "multiple_choice",
      question: "Also known as parallel system or multicore.",
      options: [
        "Multi-Tasking",
        "Multiprocessor System",
        "Multi-Threading",
        "Multiprocessor Systems"
      ],
      correctAnswer: 3,
      explanation: "Multiprocessor systems use two or more processors or processing cores to execute workloads. They are often associated with parallel processing. The source assessment identifies 'Multiprocessor Systems' as the correct option.",
      reference: "AI Assisted Formative 1 - Multiprocessor Systems"
    },
    {
      id: "q14",
      type: "true_false",
      question: "File-server is an example of client server computing.",
      correctAnswer: true,
      explanation: "A file server provides shared file storage and access services to client computers, making it an example of client-server computing.",
      reference: "AI Assisted Formative 1 - Client-Server Computing"
    },
    {
      id: "q15",
      type: "multiple_choice",
      question: "______ interrupt arises due to illegal and erroneous use of an instruction or data.",
      options: [
        "Lost",
        "Hardware",
        "System",
        "Software"
      ],
      correctAnswer: 3,
      explanation: "A software interrupt or exception may arise when a program executes an invalid instruction, accesses memory incorrectly, or requests an operating system service.",
      reference: "AI Assisted Formative 1 - Interrupts"
    },
    {
      id: "q16",
      type: "true_false",
      question: "In Asymmetric multiprocessing, all processors are considered peers.",
      correctAnswer: false,
      explanation: "In asymmetric multiprocessing, processors may have different assigned responsibilities, often under a master processor. Symmetric multiprocessing treats processors as peers.",
      reference: "AI Assisted Formative 1 - Multiprocessing"
    },
    {
      id: "q17",
      type: "multiple_choice",
      question: "Parallel systems are also known as ______ coupled systems.",
      options: [
        "Simply",
        "Sweet",
        "Tightly",
        "Loosely"
      ],
      correctAnswer: 2,
      explanation: "Parallel multiprocessor systems are commonly described as tightly coupled because processors can share main memory and closely integrated system resources.",
      reference: "AI Assisted Formative 1 - Parallel Systems"
    },
    {
      id: "q18",
      type: "multiple_choice",
      question: "It is a technology that allows OS to run as applications within other operating system.",
      options: [
        "Operating System",
        "Distributed System",
        "Clustered System",
        "Virtualization"
      ],
      correctAnswer: 3,
      explanation: "Virtualization allows guest operating systems to run in virtual machines hosted by another operating system or a hypervisor.",
      reference: "AI Assisted Formative 1 - Virtualization"
    },
    {
      id: "q19",
      type: "multiple_choice",
      question: "A software-generated interrupt caused either by an error or a user request is called ______.",
      options: [
        "Lost interrupt",
        "System call",
        "Trap",
        "Interrupt"
      ],
      correctAnswer: 2,
      explanation: "A trap is a software-generated interrupt or exception that can result from an error or an explicit request for an operating system service.",
      reference: "AI Assisted Formative 1 - Traps and Interrupts"
    },
    {
      id: "q20",
      type: "true_false",
      question: "Google Apps and Dropbox are examples of SaaS.",
      correctAnswer: true,
      explanation: "Google Apps, now known as Google Workspace, and Dropbox provide software services to users over the Internet. They are examples of Software as a Service.",
      reference: "AI Assisted Formative 1 - Cloud Computing"
    }
  ]
});
