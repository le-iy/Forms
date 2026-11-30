window.PandoraQuizzes.register({
  id: "IT0035L-M3-CH06-EXAM",
  subject: "IT0035L",
  module: 3,
  assessmentGroup: "netacad-practice",
  title: "Chapter 06 Exam - Netacad",
  kind: "exam",
  version: 1,
  description: "Consolidated Chapter 06 exam containing 24 unique questions collected from seven exam attempts, covering Linux documentation, manual pages, info pages, documentation navigation, and file location commands.",
  createdAt: "2026-11-29T21:17:00+08:00",
  showOnHome: true,

  questions: [
    {
      id: "q1",
      type: "multiple_select",
      question: "Which two pager commands are used by the man command to control movement within the document?\n\n(Choose two)",
      options: [
        "grep",
        "more",
        "less",
        "page"
      ],
      correctAnswer: [1, 2],
      explanation: "The more and less commands are pagers that display text one screen at a time. They allow users to navigate through manual pages and other lengthy documents. The grep command searches text rather than providing interactive document navigation.",
      reference: "Module 3 — Chapter 06 — Section 6.2.1"
    },
    {
      id: "q2",
      type: "multiple_select",
      question: "To search the man page sections for the keyword example, which of the following command lines could you execute?\n\n(Choose two)",
      options: [
        "whatis example",
        "man -k example",
        "man -f example",
        "apropos example"
      ],
      correctAnswer: [1, 3],
      explanation: "Both man -k and apropos search manual page names and short descriptions for a specified keyword. The whatis and man -f commands instead display short descriptions associated with specified manual page names.",
      reference: "Module 3 — Chapter 06 — Section 6.2.4"
    },
    {
      id: "q3",
      type: "multiple_choice",
      question: "The statement that describes the difference between a man page and an info page is:",
      options: [
        "The info page is like a guide; a man page is a more concise reference.",
        "The man page is like a guide; the info page is a more concise reference.",
        "The man page is a long detailed reference; the info page is very terse.",
        "There is very little difference between them."
      ],
      correctAnswer: 0,
      explanation: "Man pages generally provide concise command references, including syntax, options, and descriptions. Info pages often provide more extensive documentation organized into interconnected topics, similar to an instructional guide or electronic book.",
      reference: "Module 3 — Chapter 06 — Section 6.4"
    },
    {
      id: "q4",
      type: "multiple_choice",
      question: "If you are reading the synopsis of a command from a man page, then items in square [] brackets are:",
      options: [
        "Required options",
        "Required arguments",
        "Comments",
        "Optional"
      ],
      correctAnswer: 3,
      explanation: "Square brackets in a command synopsis indicate optional arguments or options. These elements may be omitted when executing the command. The square brackets themselves are normally not typed as part of the command.",
      reference: "Module 3 — Chapter 06 — Manual Page Synopsis"
    },
    {
      id: "q5",
      type: "multiple_select",
      question: "The following sections commonly appear on a man page:\n\n(Choose three)",
      options: [
        "NAME",
        "SYNOPSIS",
        "DESCRIPTION",
        "LICENSE"
      ],
      correctAnswer: [0, 1, 2],
      explanation: "The NAME section identifies the command and provides a brief description. The SYNOPSIS section presents command syntax, while the DESCRIPTION section explains the command's purpose and behavior. LICENSE is not one of the three commonly expected sections in this assessment.",
      reference: "Module 3 — Chapter 06 — Section 6.2.4"
    },
    {
      id: "q6",
      type: "multiple_choice",
      question: "To start searching a man page, the first key you press is:",
      options: [
        "s",
        "!",
        "/",
        "f"
      ],
      correctAnswer: 2,
      explanation: "When viewing a manual page with a compatible pager such as less, pressing the forward slash starts a forward text search. Enter the desired search term and press Enter to locate matching text.",
      reference: "Module 3 — Chapter 06 — Manual Page Navigation"
    },
    {
      id: "q7",
      type: "multiple_choice",
      question: "To exit the info page, press:",
      options: [
        "Q",
        "x",
        "x",
        "z"
      ],
      correctAnswer: 0,
      explanation: "The q command quits the GNU Info documentation viewer. The assessment displays Q as the correct option. The duplicate x choices are retained from the original examination.",
      reference: "Module 3 — Chapter 06 — Info Page Navigation"
    },
    {
      id: "q8",
      type: "multiple_choice",
      question: "The _____ command is normally executed to search for a command or man page.",
      options: [
        "man -k",
        "whereis",
        "find",
        "updatedb"
      ],
      correctAnswer: 1,
      explanation: "The whereis command locates binary executables, source files, and manual pages associated with a specified command. It searches standard system locations rather than performing a general file search.",
      reference: "Module 3 — Chapter 06 — Section 6.3.1"
    },
    {
      id: "q9",
      type: "multiple_choice",
      question: "The _____ command can be used to find any file, not just commands or man pages.",
      options: [
        "whatis",
        "locate",
        "apropos",
        "whereis"
      ],
      correctAnswer: 1,
      explanation: "The locate command searches an indexed database of filesystem paths to find files and directories matching a specified pattern. Unlike whereis, it is not limited to command-related files or manual pages.",
      reference: "Module 3 — Chapter 06 — File Location Commands"
    },
    {
      id: "q10",
      type: "true_false",
      question: "The info command merges all available documentation into a single “book”.",
      correctAnswer: true,
      explanation: "The GNU Info system organizes available Info documentation into an interconnected collection of manuals and topics. Users can navigate between documentation nodes through a central directory, creating an electronic book-like experience.",
      reference: "Module 3 — Chapter 06 — Section 6.4"
    },
    {
      id: "q11",
      type: "multiple_choice",
      question: "What is the standard option to provide a command line program to view its documentation?",
      options: [
        "--doc",
        "-h",
        "--help",
        "--info"
      ],
      correctAnswer: 2,
      explanation: "The --help option is a widely used convention for displaying command usage, supported options, and brief documentation. Although some commands also support -h, its meaning is not consistent across all programs.",
      reference: "Module 3 — Chapter 06 — Section 6.5.1"
    },
    {
      id: "q12",
      type: "true_false",
      question: "The command man -k is the same as the command apropos.",
      correctAnswer: true,
      explanation: "Both man -k and apropos search manual page names and short descriptions for specified keywords. They are useful when users know the desired functionality but do not know the exact command name.",
      reference: "Module 3 — Chapter 06 — Section 6.2.4"
    },
    {
      id: "q13",
      type: "multiple_choice",
      question: "The directory where additional documentation for software packages most likely can be found is:",
      options: [
        "/usr/share/doc",
        "/usr/software/doc",
        "/var/share/doc",
        "/var/lib/doc"
      ],
      correctAnswer: 0,
      explanation: "The /usr/share/doc directory commonly contains package-specific documentation, including README files, changelogs, copyright information, examples, and supplementary usage instructions.",
      reference: "Module 3 — Chapter 06 — Additional Software Documentation"
    },
    {
      id: "q14",
      type: "multiple_choice",
      question: "Commands typically executed by a user are covered in what section of the manual?",
      options: [
        "5",
        "1",
        "3",
        "2"
      ],
      correctAnswer: 1,
      explanation: "Section 1 of the manual contains user commands and executable programs commonly invoked from the command line. Section 2 contains system calls, Section 3 contains library calls, and Section 5 covers file formats and conventions.",
      reference: "Module 3 — Chapter 06 — Section 6.2.4"
    },
    {
      id: "q15",
      type: "multiple_choice",
      question: "To get help while using the info command, press:",
      options: [
        "Shift+H",
        "Shift+z",
        "g",
        "A"
      ],
      correctAnswer: 0,
      explanation: "Pressing Shift+H produces an uppercase H, which opens help information in the GNU Info viewer. This provides guidance on navigation and available keyboard commands.",
      reference: "Module 3 — Chapter 06 — Info Command Help"
    },
    {
      id: "q16",
      type: "multiple_choice",
      question: "The _____ command is normally executed daily to update the database of all files that are on the system.",
      options: [
        "search",
        "find",
        "updatedb",
        "locate"
      ],
      correctAnswer: 2,
      explanation: "The updatedb command builds or refreshes the filesystem database used by locate. Many Linux systems configure it to run periodically through a scheduled job. Its exact schedule and indexed locations depend on system configuration.",
      reference: "Module 3 — Chapter 06 — File Location Database"
    },
    {
      id: "q17",
      type: "multiple_choice",
      question: "Section 9 of man pages relates to what?",
      options: [
        "Library Calls",
        "Miscellaneous",
        "Kernel Routines",
        "Games",
        "System Calls"
      ],
      correctAnswer: 2,
      explanation: "Section 9 of the manual traditionally contains documentation for kernel routines and internal kernel interfaces. Library calls belong to Section 3, miscellaneous information to Section 7, games to Section 6, and system calls to Section 2.",
      reference: "Module 3 — Chapter 06 — Section 6.2.4"
    },
    {
      id: "q18",
      type: "true_false",
      question: "The whatis command will only return the first result for which section a man page is stored in.",
      correctAnswer: false,
      explanation: "The whatis command can display multiple matching manual page descriptions when a name appears in several manual sections. It is not limited to returning only the first matching section.",
      reference: "Module 3 — Chapter 06 — Section 6.3"
    },
    {
      id: "q19",
      type: "true_false",
      question: "The whatis command is the same as man -w.",
      correctAnswer: false,
      explanation: "The whatis command is equivalent to man -f, which displays short descriptions of manual pages. The man -w command instead displays the filesystem location of the manual page.",
      reference: "Module 3 — Chapter 06 — Section 6.2.4"
    },
    {
      id: "q20",
      type: "multiple_choice",
      question: "In order to exit viewing a man page, press:",
      options: [
        "x",
        "z",
        "y",
        "q"
      ],
      correctAnswer: 3,
      explanation: "Pressing q quits the standard pager used to display manual pages and returns the user to the shell prompt.",
      reference: "Module 3 — Chapter 06 — Section 6.2.1"
    },
    {
      id: "q21",
      type: "multiple_choice",
      question: "When interpreting the SYNOPSIS of a command found on a man page, the \"|\" means:",
      options: [
        "The items it separates cannot be used together",
        "The items it separates can be used together"
      ],
      correctAnswer: 0,
      explanation: "A vertical bar in a command synopsis separates alternative choices. It generally indicates that one of the listed alternatives should be selected rather than combining them. This notation is different from the shell pipe operator used to connect commands.",
      reference: "Module 3 — Chapter 06 — Manual Page Synopsis"
    },
    {
      id: "q22",
      type: "true_false",
      question: "The man command searches each of the sections in order until it finds a match.",
      correctAnswer: true,
      explanation: "When no specific manual section is provided, the man command searches available sections according to its configured search order and normally displays the first matching manual page. A specific section can be requested explicitly when necessary.",
      reference: "Module 3 — Chapter 06 — Manual Page Search Order"
    },
    {
      id: "q23",
      type: "multiple_select",
      question: "To get help on using the info command, execute:\n\n(Choose two)",
      options: [
        "help info",
        "man info",
        "info -q",
        "info info"
      ],
      correctAnswer: [1, 3],
      explanation: "The man info command displays the manual page for the GNU Info command. The info info command opens the Info documentation explaining how to use the Info viewer. Both provide documentation about using the command.",
      reference: "Module 3 — Chapter 06 — Section 6.4"
    },
    {
      id: "q24",
      type: "multiple_choice",
      question: "Section 5 of the manual pages covers:",
      options: [
        "System administration commands",
        "File Formats",
        "User commands",
        "Games"
      ],
      correctAnswer: 1,
      explanation: "Section 5 documents file formats and conventions, including the structure of various configuration files. System administration commands belong to Section 8, user commands to Section 1, and games to Section 6.",
      reference: "Module 3 — Chapter 06 — Section 6.2.4"
    }
  ]
});