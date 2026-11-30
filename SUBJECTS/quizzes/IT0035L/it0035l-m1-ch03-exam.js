window.PandoraQuizzes.register({
  id: "IT0035L-M1-CH03-EXAM",
  subject: "IT0035L",
  module: 1,
  assessmentGroup: "netacad-practice",
  title: "Chapter 03 Exam - Netacad",
  kind: "exam",
  version: 1,
  description: "Consolidated Chapter 03 exam containing 34 unique questions collected from nine exam attempts, covering Linux applications, package management, programming languages, shells, virtualization, cloud computing, security, and privacy.",
  createdAt: "2026-11-29T20:35:00+08:00",
  showOnHome: true,

  questions: [
    {
      id: "q1",
      type: "multiple_choice",
      question: "The Samba application is a:",
      options: [
        "File Server",
        "Web Server",
        "Security Server",
        "Mail Server"
      ],
      correctAnswer: 0,
      explanation: "Samba provides file and printer sharing services through the SMB protocol, allowing Linux and Windows systems to share resources over a network.",
      reference: "Module 1 — Chapter 03 — File Sharing"
    },
    {
      id: "q2",
      type: "multiple_select",
      question: "Which of the following are examples of desktop software?\n\n(Choose two)",
      options: [
        "File share",
        "Web browser",
        "Web server",
        "Music player",
        "Compiler"
      ],
      correctAnswer: [1, 3],
      explanation: "Web browsers and music players are desktop applications commonly used by end users for Internet browsing and multimedia playback.",
      reference: "Module 1 — Chapter 03 — Desktop Software"
    },
    {
      id: "q3",
      type: "multiple_choice",
      question: "POP and IMAP are related to:",
      options: [
        "Serving web pages",
        "Sharing files",
        "Reading and writing music",
        "Letting users log in to multiple servers with 1 set of credentials",
        "Email"
      ],
      correctAnswer: 4,
      explanation: "POP and IMAP are email protocols used by email clients to retrieve and access messages stored on mail servers.",
      reference: "Module 1 — Chapter 03 — Email Protocols"
    },
    {
      id: "q4",
      type: "multiple_choice",
      question: "Which package manager is used in Fedora, a Red Hat derived system?",
      options: [
        "tar",
        "bash",
        "yum",
        "apt-get",
        "vim"
      ],
      correctAnswer: 2,
      explanation: "YUM is the traditional package manager used by Fedora and Red Hat-derived distributions. Modern Fedora versions primarily use DNF, but YUM is the expected answer among the provided options.",
      reference: "Module 1 — Chapter 03 — Section 3.4"
    },
    {
      id: "q5",
      type: "multiple_choice",
      question: "Which server software would you use to create a company directory that you could search and authenticate against?",
      options: [
        "ISC DHCP",
        "OpenLDAP",
        "Netatalk",
        "bind",
        "Samba"
      ],
      correctAnswer: 1,
      explanation: "OpenLDAP implements the Lightweight Directory Access Protocol, which provides centralized directory services for searching organizational information and authenticating users.",
      reference: "Module 1 — Chapter 03 — Directory Services"
    },
    {
      id: "q6",
      type: "multiple_choice",
      question: "A Mail Transfer Agent’s primary purpose is to:",
      options: [
        "Act as a gateway between faxes and email",
        "Filter out spam",
        "Manage the end user’s inbox",
        "Serve email to end clients",
        "Deliver mail between servers"
      ],
      correctAnswer: 4,
      explanation: "A Mail Transfer Agent, or MTA, transfers email messages between mail servers, typically using the Simple Mail Transfer Protocol or SMTP.",
      reference: "Module 1 — Chapter 03 — Section 3.2.2.4"
    },
    {
      id: "q7",
      type: "multiple_select",
      question: "Which of the following are traits of a multiuser operating system?\n\n(Choose three)",
      options: [
        "Resources are shared between users",
        "Each user can only log in once per day",
        "Many users can log in simultaneously with a unique account",
        "An administrative user gets a dedicated CPU",
        "Users can protect their information from other users"
      ],
      correctAnswer: [0, 2, 4],
      explanation: "A multiuser operating system allows multiple users to access shared computing resources simultaneously through individual accounts while protecting their information through permissions and access controls.",
      reference: "Module 1 — Chapter 03 — Multiuser Operating Systems"
    },
    {
      id: "q8",
      type: "multiple_choice",
      question: "If you want to store logins and passwords for different websites in a secure manner, you could use:",
      options: [
        "KeePassX",
        "A text file in your home directory",
        "A LibreOffice document",
        "In a spiral bound notebook in your file cabinet",
        "A sticky note on your monitor"
      ],
      correctAnswer: 0,
      explanation: "KeePassX is a password management application that stores credentials in an encrypted database, helping users protect and organize their passwords.",
      reference: "Module 1 — Chapter 03 — Password Management"
    },
    {
      id: "q9",
      type: "multiple_select",
      question: "Two components that provide the ability to implement a firewall include:\n\n(Choose two)",
      options: [
        "ipfw",
        "iptables",
        "gufw",
        "ifconfig",
        "Cerberus"
      ],
      correctAnswer: [1, 2],
      explanation: "iptables provides Linux packet filtering and firewall configuration capabilities. GUFW is a graphical interface for configuring the Uncomplicated Firewall.",
      reference: "Module 1 — Chapter 03 — Section 3.6"
    },
    {
      id: "q10",
      type: "multiple_select",
      question: "What can be done to prevent unauthorized users from accessing your computer remotely?\n\n(Choose two)",
      options: [
        "Turn on a firewall",
        "Block all cookies",
        "Use strong passwords on all user accounts",
        "Don't use wireless networks - only wired",
        "Block third party cookies"
      ],
      correctAnswer: [0, 2],
      explanation: "A firewall helps restrict unauthorized network connections, while strong passwords reduce the risk of unauthorized access through compromised user credentials.",
      reference: "Module 1 — Chapter 03 — System Security"
    },
    {
      id: "q11",
      type: "multiple_select",
      question: "A package manager:\n\n(Choose two)",
      options: [
        "Performs a fresh install of Linux",
        "Downloads software from the Internet",
        "Keeps track of which files belong to which packages",
        "Emails you when software is out of date",
        "Can optionally repartition your disk to make room for Linux"
      ],
      correctAnswer: [1, 2],
      explanation: "Package managers download software packages from repositories and maintain records of installed packages and their associated files. They also help manage updates and dependencies.",
      reference: "Module 1 — Chapter 03 — Section 3.4"
    },
    {
      id: "q12",
      type: "multiple_choice",
      question: "Which of the following are true about compiled programming languages?",
      options: [
        "Compiled languages are great for system administration tasks like scripting",
        "A programmer is usually more productive when using a compiled language",
        "Ruby is a compiled language",
        "C is a compiled language",
        "Perl is a compiled language"
      ],
      correctAnswer: 3,
      explanation: "C is traditionally a compiled programming language. Its source code is translated into executable machine instructions by a compiler before execution.",
      reference: "Module 1 — Chapter 03 — Section 3.5"
    },
    {
      id: "q13",
      type: "multiple_select",
      question: "Which of the following are examples of a web server?\n\n(Choose two)",
      options: [
        "Apache",
        "WordPress",
        "NFS",
        "postfix",
        "Nginx"
      ],
      correctAnswer: [0, 4],
      explanation: "Apache and Nginx are web server applications that process HTTP requests and deliver web content to clients. WordPress is a content management system, NFS provides file sharing, and Postfix transfers email.",
      reference: "Module 1 — Chapter 03 — Section 3.2.2.1"
    },
    {
      id: "q14",
      type: "multiple_select",
      question: "In virtualization, what are the host and guest?\n\n(Choose two)",
      options: [
        "A guest is a virtual machine",
        "The guest is the machine that runs the virtual machines",
        "The host is the machine that runs the virtual machines",
        "The terms can be used interchangeably",
        "A host is a virtual machine"
      ],
      correctAnswer: [0, 2],
      explanation: "The host is the system that provides the computing resources and runs the virtual machines. A guest is a virtual machine operating within the host's virtualized environment.",
      reference: "Module 1 — Chapter 03 — Section 3.7.1"
    },
    {
      id: "q15",
      type: "multiple_choice",
      question: "The term for individual computers running multiple systems at the same time is:",
      options: [
        "Cloud priority",
        "Virtualization",
        "Googleization",
        "MultiRun",
        "Distribution"
      ],
      correctAnswer: 1,
      explanation: "Virtualization allows a single computer to run multiple virtual machines or operating system environments simultaneously by sharing its physical computing resources.",
      reference: "Module 1 — Chapter 03 — Section 3.7.1"
    },
    {
      id: "q16",
      type: "true_false",
      question: "Social network “like” buttons can track your activity across the Internet.",
      correctAnswer: true,
      explanation: "Embedded social network buttons can communicate with third-party services and may use cookies or other tracking technologies to monitor browsing activity across different websites.",
      reference: "Module 1 — Chapter 03 — Section 3.7"
    },
    {
      id: "q17",
      type: "multiple_select",
      question: "Which of the following are properties of a strong password?\n\n(Choose three)",
      options: [
        "Includes symbols",
        "Based on easy to remember items like birthdays",
        "Long so that it can be reused on multiple sites",
        "At least 10 characters long",
        "A mix of upper and lower case"
      ],
      correctAnswer: [0, 3, 4],
      explanation: "The assessment identifies sufficient length, symbols, and a mixture of uppercase and lowercase characters as strong password properties. Passwords should not rely on predictable personal information or be reused across multiple services.",
      reference: "Module 1 — Chapter 03 — Password Security"
    },
    {
      id: "q18",
      type: "multiple_select",
      question: "Which of the following pieces of software deal with file sharing?\n\n(Choose three)",
      options: [
        "Samba",
        "NFS",
        "PostgreSQL",
        "Netatalk",
        "X-Windows"
      ],
      correctAnswer: [0, 1, 3],
      explanation: "Samba supports SMB file sharing, NFS provides network file sharing commonly used by UNIX and Linux systems, and Netatalk provides Apple Filing Protocol services. PostgreSQL is a database system, while X-Windows provides graphical display capabilities.",
      reference: "Module 1 — Chapter 03 — File Sharing Services"
    },
    {
      id: "q19",
      type: "multiple_choice",
      question: "Which application would you use to edit and piece together sound files to make a podcast?",
      options: [
        "Audacity",
        "Bash",
        "Audiolicious",
        "Thunderbird",
        "GIMP"
      ],
      correctAnswer: 0,
      explanation: "Audacity is an audio recording and editing application that supports combining audio tracks, removing unwanted sections, applying effects, and exporting completed audio projects.",
      reference: "Module 1 — Chapter 03 — Multimedia Applications"
    },
    {
      id: "q20",
      type: "multiple_select",
      question: "The two main families of Linux shells are:\n\n(Choose two)",
      options: [
        "Bourne Shell",
        "Korn shell",
        "Emacs",
        "Python Shell",
        "C Shell"
      ],
      correctAnswer: [0, 4],
      explanation: "The two major traditional UNIX and Linux shell families are the Bourne Shell family and the C Shell family. Bash and Korn shell belong to the Bourne-style family.",
      reference: "Module 1 — Chapter 03 — Linux Shell Families"
    },
    {
      id: "q21",
      type: "multiple_choice",
      question: "Cloud computing is:",
      options: [
        "Is made possible by faster internet speeds",
        "All are correct",
        "Requires fewer resources because systems are shared among many users",
        "Allows users in different geographical regions to work together in real time",
        "Is useful for both business and home users"
      ],
      correctAnswer: 1,
      explanation: "Cloud computing benefits from network connectivity, resource sharing, geographically distributed collaboration, and services that can be used by both businesses and individuals. Therefore, all the listed statements are considered correct in the assessment.",
      reference: "Module 1 — Chapter 03 — Cloud Computing"
    },
    {
      id: "q22",
      type: "multiple_select",
      question: "What are tradeoffs of increasing the level of privacy you have in your web browser?\n\n(Choose two)",
      options: [
        "Sites may not work properly",
        "Images won’t load properly",
        "You may have to explicitly permit some cookies to be saved",
        "You may get viruses",
        "Websites may load slower"
      ],
      correctAnswer: [0, 2],
      explanation: "Increasing browser privacy may restrict cookies and tracking mechanisms required by certain websites. Consequently, some website features may stop working properly, and users may need to manually permit certain cookies.",
      reference: "Module 1 — Chapter 03 — Section 3.7"
    },
    {
      id: "q23",
      type: "multiple_choice",
      question: "If you wanted to create and print an invoice, which software could you use?",
      options: [
        "Evolution",
        "Firefox",
        "LibreOffice",
        "Compiz",
        "GNOME"
      ],
      correctAnswer: 2,
      explanation: "LibreOffice is an office productivity suite that includes word processing and spreadsheet applications suitable for creating, formatting, and printing invoices.",
      reference: "Module 1 — Chapter 03 — Office Productivity Software"
    },
    {
      id: "q24",
      type: "multiple_select",
      question: "The Linux shell:\n\n(Choose three)",
      options: [
        "Has a scripting language",
        "Is customizable",
        "Allows you to launch programs",
        "Has a built-in text editor",
        "Is responsible for tracking the location of configuration files"
      ],
      correctAnswer: [0, 1, 2],
      explanation: "The Linux shell provides a command-line interface for launching programs, supports scripting for automation, and allows customization through variables, aliases, functions, and configuration settings.",
      reference: "Module 1 — Chapter 03 — Linux Shell"
    },
    {
      id: "q25",
      type: "multiple_choice",
      question: "If you wanted to let a Linux machine share files with Windows clients and servers, you would use:",
      options: [
        "DNS",
        "NFS",
        "Samba",
        "bind",
        "Netatalk"
      ],
      correctAnswer: 2,
      explanation: "Samba implements the SMB protocol used by Windows systems, allowing Linux computers to share files and printers with Windows clients and servers.",
      reference: "Module 1 — Chapter 03 — Cross-Platform File Sharing"
    },
    {
      id: "q26",
      type: "multiple_choice",
      question: "If you wanted to write a report that was to be printed, you would probably use:",
      options: [
        "Firefox",
        "A wiki",
        "LibreOffice",
        "Chrome",
        "Adobe Flash"
      ],
      correctAnswer: 2,
      explanation: "LibreOffice includes Writer, a word processing application used to create, format, edit, and print documents such as academic reports and business correspondence.",
      reference: "Module 1 — Chapter 03 — Office Productivity Software"
    },
    {
      id: "q27",
      type: "multiple_select",
      question: "In graphical mode, you can get to a shell by running which applications?\n\n(Choose two)",
      options: [
        "Guiterm",
        "console",
        "Xterm",
        "Terminal",
        "Gbash"
      ],
      correctAnswer: [2, 3],
      explanation: "Xterm and Terminal are terminal emulator applications that allow users to access a command-line shell from a graphical desktop environment.",
      reference: "Module 1 — Chapter 03 — Terminal Emulators"
    },
    {
      id: "q28",
      type: "multiple_select",
      question: "Which of the following are traits of cloud computing?\n\n(Choose two)",
      options: [
        "Resources can be accessed from anywhere over a network",
        "Only Linux works in cloud computing",
        "Scales IT resources so you pay for what you use",
        "You own the hardware but pay for it over time",
        "You don’t have to worry about performance any more"
      ],
      correctAnswer: [0, 2],
      explanation: "Cloud computing provides network-accessible resources and scalable computing services that can use consumption-based pricing. It is not limited to Linux, and performance management remains important.",
      reference: "Module 1 — Chapter 03 — Cloud Computing"
    },
    {
      id: "q29",
      type: "multiple_choice",
      question: "Which of the following is a tool that helps you anonymize your Internet browsing?",
      options: [
        "AnonFirefox",
        "Tor Browser",
        "Web proxy",
        "Iptables",
        "CookieCleaner"
      ],
      correctAnswer: 1,
      explanation: "Tor Browser helps improve browsing anonymity by routing Internet traffic through the Tor network, reducing the ability of websites and network observers to associate browsing activity directly with the user's IP address.",
      reference: "Module 1 — Chapter 03 — Online Privacy"
    },
    {
      id: "q30",
      type: "true_false",
      question: "To protect your privacy online, you can configure your computer to check for updates periodically.",
      correctAnswer: true,
      explanation: "Regular software updates can address security vulnerabilities that might otherwise expose personal information or allow unauthorized access. Configuring periodic update checks helps maintain system security and privacy.",
      reference: "Module 1 — Chapter 03 — Software Updates and Privacy"
    },
    {
      id: "q31",
      type: "multiple_choice",
      question: "If you wanted to set up a blog, which software would be most helpful?",
      options: [
        "Postfix",
        "Samba",
        "WordPress",
        "MySQL",
        "Dovecot"
      ],
      correctAnswer: 2,
      explanation: "WordPress is a content management system commonly used to create and manage blogs and websites. It provides tools for publishing articles, managing themes, and organizing website content.",
      reference: "Module 1 — Chapter 03 — Section 3.2.2.1"
    },
    {
      id: "q32",
      type: "multiple_select",
      question: "An interpreted programming language:\n\n(Choose two)",
      options: [
        "Requires a linking step but no compilation step",
        "Tends to offer more features than compiled languages",
        "Requires a compilation step but no linking step",
        "Takes fewer resources to run than a compiled language",
        "Is converted into machine specific instructions as the program runs"
      ],
      correctAnswer: [1, 4],
      explanation: "Interpreted languages execute programs through an interpreter at runtime and often provide convenient high-level features. The assessment identifies these two properties as correct, although actual language features and execution methods vary between implementations.",
      reference: "Module 1 — Chapter 03 — Section 3.5"
    },
    {
      id: "q33",
      type: "multiple_choice",
      question: "Virtualization means:",
      options: [
        "Many users can share one hard drive",
        "A user can connect to a server over the network and use a virtual console",
        "Two users get different memory spaces on the same machine",
        "A single host can be split up into multiple guests",
        "A machine can swap memory to disk"
      ],
      correctAnswer: 3,
      explanation: "Virtualization allows the physical resources of a host computer to be allocated among multiple guest virtual machines, enabling separate operating system environments to run on the same hardware.",
      reference: "Module 1 — Chapter 03 — Section 3.7.1"
    },
    {
      id: "q34",
      type: "multiple_select",
      question: "Which of the following are examples of text editors?\n\n(Choose four)",
      options: [
        "vim",
        "pico",
        "nano",
        "Yum",
        "emacs"
      ],
      correctAnswer: [0, 1, 2, 4],
      explanation: "Vim, Pico, Nano, and Emacs are text editors used to create and modify text files, configuration files, and source code. YUM is a package manager, not a text editor.",
      reference: "Module 1 — Chapter 03 — Text Editors"
    }
  ]
});