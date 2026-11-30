window.PandoraQuizzes.register({
  id: "IT0035L-M3-CH07-EXAM",
  subject: "IT0035L",
  module: 3,
  assessmentGroup: "netacad-practice",
  title: "Chapter 07 Exam - Netacad",
  kind: "exam",
  version: 1,
  description: "Consolidated Chapter 07 exam containing 18 unique questions collected from eight exam attempts, covering the Linux filesystem, absolute and relative paths, directory navigation, hidden files, file listings, command aliases, and file sorting.",
  createdAt: "2026-11-29T21:35:00+08:00",
  showOnHome: true,

  questions: [
    {
      id: "q1",
      type: "multiple_choice",
      question: "Hidden files are files that begin with what character?",
      options: [
        "A plus (+)",
        "A period (.)",
        "A dash (-)",
        "An asterisk (*)"
      ],
      correctAnswer: 1,
      explanation: "In Linux, files and directories whose names begin with a period are treated as hidden. These files are not displayed by the standard ls command unless an appropriate option such as -a is used.",
      reference: "Module 3 — Chapter 07 — Section 7.4.1"
    },
    {
      id: "q2",
      type: "multiple_choice",
      question: "What option for the ls command will display all files, including hidden files?",
      options: [
        "-L",
        "-a",
        "-H",
        "-w"
      ],
      correctAnswer: 1,
      explanation: "The -a option stands for all. Running ls -a displays all directory entries, including hidden files whose names begin with a period, as well as the current and parent directory entries.",
      reference: "Module 3 — Chapter 07 — Section 7.4.1"
    },
    {
      id: "q3",
      type: "multiple_choice",
      question: "The top-level directory on a Linux system is represented as:",
      options: [
        "C:",
        "/home",
        "/root",
        "/"
      ],
      correctAnswer: 3,
      explanation: "The forward slash represents the root directory, which is the highest level of the Linux filesystem hierarchy. All other directories and files exist beneath this directory. The /root directory is normally the home directory of the root user.",
      reference: "Module 3 — Chapter 07 — Section 7.2"
    },
    {
      id: "q4",
      type: "multiple_choice",
      question: "The tilde (~) is used to represent:",
      options: [
        "Nothing; it has no special meaning",
        "Any two single characters",
        "The directory above the current working directory",
        "A user's home directory"
      ],
      correctAnswer: 3,
      explanation: "The tilde character represents a user's home directory through shell expansion. A tilde by itself normally expands to the current user's home directory, while a tilde followed by a username expands to that particular user's home directory.",
      reference: "Module 3 — Chapter 07 — Home Directory Navigation"
    },
    {
      id: "q5",
      type: "multiple_select",
      question: "Which of the following commands can be used to access the home directory of the user \"bob\" while logged in as root?\n\n(Choose two)",
      options: [
        "cd ~bob",
        "cd &&",
        "cd /home/bob",
        "~bob"
      ],
      correctAnswer: [0, 2],
      explanation: "The command cd ~bob uses tilde expansion to navigate to Bob's home directory. The command cd /home/bob uses an absolute path to access Bob's home directory, assuming it is located at /home/bob. The root user generally has sufficient permissions to access this directory.",
      reference: "Module 3 — Chapter 07 — Section 7.2.3"
    },
    {
      id: "q6",
      type: "multiple_choice",
      question: "What command will allow you to change your current working directory?",
      options: [
        "cd",
        "ls",
        "chdir",
        "list"
      ],
      correctAnswer: 0,
      explanation: "The cd command stands for change directory. It changes the current working directory of the shell to the specified directory. If no directory is provided, it normally changes to the user's home directory.",
      reference: "Module 3 — Chapter 07 — Section 7.2.3"
    },
    {
      id: "q7",
      type: "multiple_choice",
      question: "The double dot (..) can be used to represent the directory...",
      options: [
        "...above the current directory only when using the cd command.",
        "...above the current directory.",
        "...with any two single numbers.",
        "...below the current directory."
      ],
      correctAnswer: 1,
      explanation: "The double dot represents the parent directory, which is one level above the current directory. It can be used in filesystem paths with various commands and is not limited to the cd command.",
      reference: "Module 3 — Chapter 07 — Section 7.3.3"
    },
    {
      id: "q8",
      type: "multiple_choice",
      question: "Which option for the ls command, when used in conjunction with the -l option, will display human-readable file sizes?",
      options: [
        "-M",
        "-h",
        "-H",
        "-S"
      ],
      correctAnswer: 1,
      explanation: "The lowercase -h option displays human-readable file sizes when combined with the -l option. For example, ls -lh displays sizes using units such as K, M, and G instead of raw byte counts. Uppercase -H has a different meaning and is not the correct answer.",
      reference: "Module 3 — Chapter 07 — Section 7.4.3"
    },
    {
      id: "q9",
      type: "multiple_choice",
      question: "Which of the following commands will prevent any aliased options to the ls command?",
      options: [
        "`ls",
        "\\ls",
        "/ls",
        "%ls"
      ],
      correctAnswer: 1,
      explanation: "Placing a backslash before the command name prevents shell alias expansion. Running \\ls bypasses an alias defined for ls, allowing the command to execute without the options automatically supplied by that alias.",
      reference: "Module 3 — Chapter 07 — Command Aliases"
    },
    {
      id: "q10",
      type: "true_false",
      question: "The ls command color codes results by default.",
      correctAnswer: false,
      explanation: "The ls command does not enable color-coded output by default. Many Linux distributions configure an alias such as ls --color=auto to provide colored listings automatically in interactive shells.",
      reference: "Module 3 — Chapter 07 — Section 7.4"
    },
    {
      id: "q11",
      type: "multiple_choice",
      question: "Is the following path absolute or relative?\n\n/etc/ppp",
      options: [
        "Absolute",
        "Relative"
      ],
      correctAnswer: 0,
      explanation: "The path /etc/ppp is an absolute path because it begins with a forward slash, representing the root directory. An absolute path specifies a filesystem location independently of the current working directory.",
      reference: "Module 3 — Chapter 07 — Absolute Paths"
    },
    {
      id: "q12",
      type: "multiple_choice",
      question: "The cd command by itself will take you to what directory?",
      options: [
        "The directory above the current working directory",
        "None; it is not a valid command",
        "Your home directory",
        "The system root directory"
      ],
      correctAnswer: 2,
      explanation: "Executing cd without arguments changes the current working directory to the user's home directory, normally determined by the HOME environment variable.",
      reference: "Module 3 — Chapter 07 — Section 7.2.3"
    },
    {
      id: "q13",
      type: "multiple_choice",
      question: "The ls command without options or arguments...",
      options: [
        "...generates an error as this command requires arguments.",
        "...lists the contents of a user's home directory.",
        "...lists the contents of the current directory.",
        "...prompts for a directory to list."
      ],
      correctAnswer: 2,
      explanation: "When executed without options or arguments, the ls command lists the non-hidden contents of the current working directory. A directory argument can be provided to list the contents of a different directory.",
      reference: "Module 3 — Chapter 07 — Section 7.4"
    },
    {
      id: "q14",
      type: "multiple_choice",
      question: "The first character in a long listing (ls -l) indicates:",
      options: [
        "The owner",
        "If something is a file, directory, or symbolic link",
        "The size",
        "The permissions"
      ],
      correctAnswer: 1,
      explanation: "The first character in the mode field displayed by ls -l identifies the file type. A dash indicates a regular file, d indicates a directory, and l indicates a symbolic link. The following nine characters normally represent user, group, and other permissions.",
      reference: "Module 3 — Chapter 07 — Long File Listings"
    },
    {
      id: "q15",
      type: "multiple_choice",
      question: "Is the following path absolute or relative?\n\n../../home/sysadmin",
      options: [
        "Relative",
        "Absolute"
      ],
      correctAnswer: 0,
      explanation: "The path ../../home/sysadmin is relative because it does not begin with the root directory symbol. Each double dot moves one level upward from the starting directory before the remaining path components are followed.",
      reference: "Module 3 — Chapter 07 — Section 7.3.2"
    },
    {
      id: "q16",
      type: "multiple_choice",
      question: "The double dot (..) can be used with the cd command to represent:",
      options: [
        "Any two single characters",
        "Nothing; it has no special meaning.",
        "A user's home directory.",
        "The directory above the current working directory"
      ],
      correctAnswer: 3,
      explanation: "The double dot represents the parent directory. Running cd .. changes the current working directory to the directory immediately above it in the filesystem hierarchy.",
      reference: "Module 3 — Chapter 07 — Section 7.3.3"
    },
    {
      id: "q17",
      type: "multiple_choice",
      question: "Is the following path absolute or relative?\n\nsysadmin/Documents",
      options: [
        "Relative",
        "Absolute"
      ],
      correctAnswer: 0,
      explanation: "The path sysadmin/Documents is relative because it does not begin with a forward slash. The filesystem resolves this path starting from the current working directory.",
      reference: "Module 3 — Chapter 07 — Section 7.3.2"
    },
    {
      id: "q18",
      type: "multiple_choice",
      question: "The command ls -S will sort files:",
      options: [
        "By size, smallest to largest",
        "By size, largest to smallest",
        "By modification date, newest to oldest",
        "By number of symlinks, largest to smallest"
      ],
      correctAnswer: 1,
      explanation: "The uppercase -S option sorts directory entries by file size, displaying the largest files first. Combining it with the -r option reverses the sorting order, displaying smaller files first. Sorting by modification time instead uses the -t option.",
      reference: "Module 3 — Chapter 07 — Sorting File Listings"
    }
  ]
});