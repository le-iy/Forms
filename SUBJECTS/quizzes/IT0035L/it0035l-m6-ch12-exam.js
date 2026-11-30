window.PandoraQuizzes.register({
  id: "IT0035L-M6-CH12-EXAM",
  subject: "IT0035L",
  module: 6,
  assessmentGroup: "netacad-practice",
  title: "Chapter 12 Exam - Netacad",
  kind: "exam",
  version: 1,
  description: "Consolidated Chapter 12 exam containing 14 unique questions collected from five exam attempts, covering computer hardware, CPU architectures, physical and virtual memory, bus systems, storage devices, disk partitioning, device filenames, video connectors, device drivers, and hardware information commands.",
  createdAt: "2026-11-30T00:23:00+08:00",
  showOnHome: true,

  questions: [
    {
      id: "q1",
      type: "multiple_select",
      question: "Choose all of the following statements that are true in regard to virtual RAM:\n\n(Choose three)",
      options: [
        "Virtual RAM is stored on a hard drive",
        "Virtual RAM is stored in the CPU",
        "Virtual RAM is also called swap space",
        "Virtual RAM is used when available physical RAM is low."
      ],
      correctAnswer: [0, 2, 3],
      explanation: "In the context of this chapter, virtual RAM refers to swap space, which uses storage to supplement physical RAM. When memory pressure increases, the operating system can move memory pages to swap space. Technically, virtual memory is a broader memory management concept, and swap space can reside on an HDD, SSD, or other supported storage.",
      reference: "Module 6 — Chapter 12 — Virtual Memory and Swap Space"
    },
    {
      id: "q2",
      type: "multiple_select",
      question: "Which of the following are common busing systems?\n\n(Choose two)",
      options: [
        "CPU",
        "BIOS",
        "RAM",
        "USB",
        "PCI"
      ],
      correctAnswer: [3, 4],
      explanation: "USB stands for Universal Serial Bus, while PCI stands for Peripheral Component Interconnect. Both are bus technologies used to facilitate communication between computer components or peripheral devices. CPU and RAM are hardware components, while BIOS is firmware.",
      reference: "Module 6 — Chapter 12 — Computer Bus Systems"
    },
    {
      id: "q3",
      type: "multiple_choice",
      question: "A division of a hard drive may be referred to as a _______ .",
      options: [
        "portion",
        "block",
        "label",
        "partition"
      ],
      correctAnswer: 3,
      explanation: "A partition is a logical division of a storage device. Partitioning allows a single physical disk to contain multiple separately managed storage regions, which may contain different filesystems, operating systems, or swap areas.",
      reference: "Module 6 — Chapter 12 — Disk Partitions"
    },
    {
      id: "q4",
      type: "multiple_select",
      question: "Which of the following are valid partitioning types?\n\n(Choose two)",
      options: [
        "GPT",
        "MBR",
        "PC",
        "BIOS"
      ],
      correctAnswer: [0, 1],
      explanation: "MBR stands for Master Boot Record, and GPT stands for GUID Partition Table. Both are partition table formats used to describe the layout of partitions on a storage device. GPT is a newer standard that supports larger storage devices and more partitions than traditional MBR.",
      reference: "Module 6 — Chapter 12 — MBR and GPT Partition Tables"
    },
    {
      id: "q5",
      type: "true_false",
      question: "The fdisk command is a tool used for working with the MBR partitioned disks.",
      correctAnswer: true,
      explanation: "The fdisk command is traditionally associated with viewing and managing MBR partition tables. It allows users to inspect, create, delete, and modify disk partitions. Modern versions of fdisk also support GPT and other partition table formats.",
      reference: "Module 6 — Chapter 12 — MBR Partitioning Utilities"
    },
    {
      id: "q6",
      type: "multiple_select",
      question: "Which of the following are valid video cable connector types?\n\n(Choose two)",
      options: [
        "DVI",
        "VGA",
        "AMD",
        "HDA"
      ],
      correctAnswer: [0, 1],
      explanation: "DVI stands for Digital Visual Interface, while VGA stands for Video Graphics Array. Both are display connector standards used to transmit video signals between computers and monitors. AMD is a hardware manufacturer, and HDA commonly refers to High Definition Audio rather than a video connector.",
      reference: "Module 6 — Chapter 12 — Video and Display Connectors"
    },
    {
      id: "q7",
      type: "multiple_select",
      question: "Which of the following commands will display CPU information?\n\n(Choose two)",
      options: [
        "cpuinfo",
        "lspic",
        "lscpu",
        "showcpu",
        "arch"
      ],
      correctAnswer: [2, 4],
      explanation: "The lscpu command displays detailed CPU architecture information, including processor architecture, cores, threads, and other characteristics. The arch command displays the machine architecture, such as x86_64. Additional CPU information can be obtained from /proc/cpuinfo, although cpuinfo by itself is not a standard Linux command.",
      reference: "Module 6 — Chapter 12 — Viewing CPU Information"
    },
    {
      id: "q8",
      type: "multiple_select",
      question: "What are the advantages of solid state disks when compared to traditional spinning platter hard disks?\n\n(Choose three)",
      options: [
        "Less heat",
        "Faster system boot times",
        "Low cost",
        "Higher capacity",
        "Low power consumption"
      ],
      correctAnswer: [0, 1, 4],
      explanation: "Solid-state drives use electronic storage without the moving mechanical components found in traditional hard disk drives. They generally provide faster access times and system boot times, lower power consumption, and less heat generation under comparable workloads. Traditional HDDs generally offer a lower cost per unit of storage.",
      reference: "Module 6 — Chapter 12 — Solid-State Drives and Hard Disk Drives"
    },
    {
      id: "q9",
      type: "multiple_choice",
      question: "Software that allows hardware devices to communicate with the installed operating system is called?",
      options: [
        "Packages",
        "Instructions",
        "Programs",
        "Drivers"
      ],
      correctAnswer: 3,
      explanation: "Device drivers are software components that enable an operating system to communicate with and control hardware devices. They provide the necessary interfaces for managing devices such as network adapters, graphics cards, printers, and storage controllers.",
      reference: "Module 6 — Chapter 12 — Device Drivers"
    },
    {
      id: "q10",
      type: "multiple_select",
      question: "Which of the following commands will check hard disk MBR partitions?\n\n(Choose three)",
      options: [
        "cfdisk",
        "gfdisk",
        "gdisk",
        "sfdisk",
        "fdisk"
      ],
      correctAnswer: [0, 3, 4],
      explanation: "The fdisk, cfdisk, and sfdisk utilities are traditionally used for inspecting and managing MBR partition tables. The fdisk utility provides interactive command-based management, cfdisk provides a text-based interface, and sfdisk is particularly useful for scripted partitioning operations. Modern versions of these utilities also support GPT.",
      reference: "Module 6 — Chapter 12 — MBR Partitioning Utilities"
    },
    {
      id: "q11",
      type: "multiple_select",
      question: "Which of the following are valid CPU types for Intel-based platforms?\n\n(Choose two)",
      options: [
        "48-bit",
        "24-bit",
        "32-bit",
        "64-bit"
      ],
      correctAnswer: [2, 3],
      explanation: "The common Intel-based CPU architecture types discussed in this chapter are 32-bit and 64-bit. The 32-bit x86 architecture is commonly associated with i386 and i686 platforms, while the 64-bit extension is commonly identified as x86_64 or Intel 64.",
      reference: "Module 6 — Chapter 12 — CPU Architectures"
    },
    {
      id: "q12",
      type: "true_false",
      question: "64 bit platforms can access more memory than 32 bit platforms.",
      correctAnswer: true,
      explanation: "A 64-bit architecture provides a substantially larger potential memory address space than a 32-bit architecture. A conventional 32-bit byte-addressed space contains approximately 4 GiB of addresses. Actual memory limits depend on the processor, operating system, hardware configuration, and features such as Physical Address Extension.",
      reference: "Module 6 — Chapter 12 — CPU Architecture and Memory Addressing"
    },
    {
      id: "q13",
      type: "multiple_choice",
      question: "Which of the following is the valid device file name for the first IDE hard drive on the system?",
      options: [
        "/dev/sda",
        "/dev/hda",
        "/dev/ide",
        "/dev/hd1"
      ],
      correctAnswer: 1,
      explanation: "Under the traditional Linux IDE device naming convention, /dev/hda represents the first IDE hard drive, /dev/hdb represents the second, and subsequent letters identify additional drives. Modern Linux systems commonly use the libata subsystem, which may assign /dev/sdX device names even to IDE drives. The grading-confirmed answer follows the traditional naming convention.",
      reference: "Module 6 — Chapter 12 — Hard Drive Device Filenames"
    },
    {
      id: "q14",
      type: "multiple_select",
      question: "Which of the following commands will check hard disk GPT partitions?\n\n(Choose three)",
      options: [
        "sgdisk",
        "gdisk",
        "cgdisk",
        "gfdisk",
        "sfdisk"
      ],
      correctAnswer: [0, 1, 2],
      explanation: "The gdisk, cgdisk, and sgdisk utilities are part of the GPT fdisk tool family. The gdisk utility provides interactive command-based GPT partition management, cgdisk provides a text-based interface, and sgdisk supports command-line and scripted operations. Modern sfdisk versions also support GPT, but the expected exam answers follow the traditional distinction between the two utility families.",
      reference: "Module 6 — Chapter 12 — GPT Partitioning Utilities"
    }
  ]
});