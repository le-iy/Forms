window.PandoraQuizzes.register({
  id: "IT0035L-M4-CH08-EXAM",
  subject: "IT0035L",
  module: 4,
  assessmentGroup: "netacad-practice",
  title: "Chapter 08 Exam - Netacad",
  kind: "exam",
  version: 1,
  description: "Consolidated Chapter 08 exam containing 13 unique questions collected from six exam attempts, covering file management commands, copying, deleting, renaming, timestamps, glob characters, and filename pattern matching.",
  createdAt: "2026-11-30T00:21:00+08:00",
  showOnHome: true,

  questions: [
    {
      id: "q1",
      type: "true_false",
      question: "When using the cp command, you must provide both a source and a destination.",
      correctAnswer: true,
      explanation: "The cp command copies files or directories from a specified source to a specified destination. Both a source and a destination must be provided for the command to perform a copy operation.",
      reference: "Module 4 — Chapter 08 — Copying Files"
    },
    {
      id: "q2",
      type: "multiple_select",
      question: "Which option(s) can be used to prevent cp from overwriting an existing file?\n\n(Choose two)",
      options: [
        "-z",
        "-i",
        "-n",
        "-N"
      ],
      correctAnswer: [1, 2],
      explanation: "The -i option enables interactive mode, prompting the user before overwriting an existing file. The -n option enables no-clobber mode, which prevents existing files from being overwritten. Interactive mode prevents overwriting when the user declines the confirmation.",
      reference: "Module 4 — Chapter 08 — Copying Files and Overwrite Protection"
    },
    {
      id: "q3",
      type: "multiple_choice",
      question: "The command rm -r will...",
      options: [
        "generate an error; -r isn't a valid option.",
        "remove only empty directories.",
        "remove a directory along with any files or subdirectories.",
        "prompt for each confirmation before deleting each file in a directory."
      ],
      correctAnswer: 2,
      explanation: "The -r option stands for recursive. Running rm -r removes the specified directory and its contents, including files and nested subdirectories. The -i option is used when interactive confirmation is required.",
      reference: "Module 4 — Chapter 08 — Removing Files and Directories"
    },
    {
      id: "q4",
      type: "multiple_choice",
      question: "Which option can be used with the rm command to prompt before deleting?",
      options: [
        "A",
        "l",
        "-P",
        "-i"
      ],
      correctAnswer: 3,
      explanation: "The -i option enables interactive mode for the rm command. It prompts the user for confirmation before removing each specified file, helping prevent accidental deletion.",
      reference: "Module 4 — Chapter 08 — Interactive File Removal"
    },
    {
      id: "q5",
      type: "true_false",
      question: "The rm command can delete multiple files at once.",
      correctAnswer: true,
      explanation: "The rm command accepts multiple file arguments. For example, rm file1.txt file2.txt file3.txt removes all three specified files. Glob patterns can also be used to specify multiple matching filenames.",
      reference: "Module 4 — Chapter 08 — Removing Multiple Files"
    },
    {
      id: "q6",
      type: "multiple_select",
      question: "The touch command can be used to:\n\n(Choose two)",
      options: [
        "Change a file's name",
        "Change ownership of a file",
        "Update the timestamp of existing files",
        "Create new files"
      ],
      correctAnswer: [2, 3],
      explanation: "The touch command updates the access and modification timestamps of existing files. If a specified file does not exist, touch normally creates an empty file. File renaming is performed using mv, while ownership changes are performed using chown.",
      reference: "Module 4 — Chapter 08 — Creating Files and Updating Timestamps"
    },
    {
      id: "q7",
      type: "multiple_select",
      question: "Which of the following are glob characters?\n\n(Choose three)",
      options: [
        "The square brackets [ and ]",
        "The question mark ?",
        "The dash character -",
        "The asterisk *"
      ],
      correctAnswer: [0, 1, 3],
      explanation: "The primary glob characters are the asterisk, question mark, and square brackets. The asterisk matches zero or more characters, the question mark matches exactly one character, and square brackets match a single character from a specified set or range. A dash can define a range inside brackets but is not independently a primary glob character.",
      reference: "Module 4 — Chapter 08 — Glob Characters"
    },
    {
      id: "q8",
      type: "true_false",
      question: "The main purpose of using glob characters is to be able to provide a list of filenames to a command.",
      correctAnswer: true,
      explanation: "Glob characters allow the shell to expand filename patterns into a list of matching filesystem entries. This allows commands to operate on multiple matching files without requiring the user to manually enter every filename.",
      reference: "Module 4 — Chapter 08 — Filename Globbing"
    },
    {
      id: "q9",
      type: "true_false",
      question: "Brackets cannot be used to represent a range of characters.",
      correctAnswer: false,
      explanation: "Square brackets can represent a range of characters in a glob pattern. For example, [a-z] matches a single lowercase letter within the specified range, while [0-9] matches a single numeric digit. A dash placed between two characters defines the range.",
      reference: "Module 4 — Chapter 08 — Bracket Expressions and Character Ranges"
    },
    {
      id: "q10",
      type: "multiple_choice",
      question: "Which command would list files that do not begin with a T or a W?",
      options: [
        "echo /etc/*[TW!]",
        "echo /etc/!TW",
        "echo /etc/[*TW]!",
        "echo /etc/[!TW]*"
      ],
      correctAnswer: 3,
      explanation: "The bracket expression [!TW] matches a single character that is neither uppercase T nor uppercase W. The following asterisk matches zero or more remaining characters. Together, the pattern matches non-hidden entries in /etc whose names do not begin with uppercase T or W under normal shell globbing behavior.",
      reference: "Module 4 — Chapter 08 — Negated Glob Patterns"
    },
    {
      id: "q11",
      type: "true_false",
      question: "The asterisk character is used to represent zero or more of any character in a filename.",
      correctAnswer: true,
      explanation: "The asterisk is a glob character that matches zero or more characters within a filename component. For example, file*.txt can match file.txt, file1.txt, and file123.txt. Normal filename globbing does not allow an asterisk to match directory separators or leading periods unless appropriate patterns or shell settings are used.",
      reference: "Module 4 — Chapter 08 — Asterisk Wildcard"
    },
    {
      id: "q12",
      type: "multiple_select",
      question: "Which of these commands will return /etc/gai.conf /etc/pam.conf /etc/ucf.conf?\n\n(Choose two)",
      options: [
        "ls /etc/???.????",
        "ls /etc/p???.**",
        "echo /etc/???.*f",
        "echo /etc/*?.*o?"
      ],
      correctAnswer: [0, 2],
      explanation: "All three specified filenames have exactly three characters before the period and four characters after it. Therefore, /etc/???.???? matches their filename structure. They also end with the letter f, so /etc/???.*f matches them. The actual output can include additional matching entries depending on the contents of the /etc directory.",
      reference: "Module 4 — Chapter 08 — Combined Glob Patterns"
    },
    {
      id: "q13",
      type: "multiple_choice",
      question: "Which of the following commands can be used to rename a file?",
      options: [
        "rm",
        "name",
        "cp",
        "mv"
      ],
      correctAnswer: 3,
      explanation: "The mv command is used to move or rename files and directories. For example, mv oldname.txt newname.txt renames the existing file when both paths refer to the same directory. The cp command creates a copy, while rm removes files.",
      reference: "Module 4 — Chapter 08 — Moving and Renaming Files"
    }
  ]
});