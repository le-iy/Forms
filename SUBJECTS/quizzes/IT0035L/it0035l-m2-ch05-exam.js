window.PandoraQuizzes.register({
  id: "IT0035L-M2-CH05-EXAM",
  subject: "IT0035L",
  module: 2,
  assessmentGroup: "netacad-practice",
  title: "Chapter 05 Exam - Netacad",
  kind: "exam",
  version: 1,
  description: "Consolidated Chapter 05 exam containing 16 unique questions collected from seven exam attempts, covering Linux shells, command-line interfaces, quoting, metacharacters, command history, command substitution, and environment variables.",
  createdAt: "2026-11-29T21:00:00+08:00",
  showOnHome: true,

  questions: [
    {
      id: "q1",
      type: "true_false",
      question: "A pair of single quotes ( ' ) will prevent the shell from interpreting any metacharacter.",
      correctAnswer: true,
      explanation: "Single quotes preserve the literal value of characters enclosed within them. The shell does not perform variable expansion, command substitution, or other metacharacter interpretation inside single quotes.",
      reference: "Module 1 — Chapter 05 — Single Quotes"
    },
    {
      id: "q2",
      type: "true_false",
      question: "A pair of double quotes (\" ) will prevent the shell from interpreting any metacharacter.",
      correctAnswer: false,
      explanation: "Double quotes prevent the interpretation of many shell metacharacters but still allow certain expansions, including variable expansion and command substitution. Unlike single quotes, double quotes do not preserve every enclosed character literally.",
      reference: "Module 1 — Chapter 05 — Double Quotes"
    },
    {
      id: "q3",
      type: "true_false",
      question: "The semicolon (;) can be used to separate multiple commands to be executed in order.",
      correctAnswer: true,
      explanation: "The semicolon separates multiple shell commands and allows them to execute sequentially. The next command normally executes regardless of whether the previous command succeeds or fails.",
      reference: "Module 1 — Chapter 05 — Command Separation"
    },
    {
      id: "q4",
      type: "true_false",
      question: "The double ampersand characters (&&) are used to separate commands to be executed conditionally, where if the command to the left of the ampersands fails, then the command to the right of the ampersands will be executed.",
      correctAnswer: false,
      explanation: "The double ampersand operator executes the command on its right only when the command on its left succeeds. The double pipe operator (||) executes the command on its right when the command on its left fails.",
      reference: "Module 1 — Chapter 05 — Conditional Command Execution"
    },
    {
      id: "q5",
      type: "multiple_choice",
      question: "To be able to output messages to the screen, use the _______ command:",
      options: [
        "print",
        "type",
        "display",
        "echo"
      ],
      correctAnswer: 3,
      explanation: "The echo command displays text or expanded variable values to standard output, which is normally the terminal screen unless output is redirected elsewhere.",
      reference: "Module 1 — Chapter 05 — echo Command"
    },
    {
      id: "q6",
      type: "multiple_choice",
      question: "The _______ command will print a list of the commands that you've previously executed.",
      options: [
        "eval",
        "list",
        "history",
        "exec"
      ],
      correctAnswer: 2,
      explanation: "The history command displays previously entered shell commands from the command history. It allows users to review and reuse earlier commands.",
      reference: "Module 1 — Chapter 05 — Command History"
    },
    {
      id: "q7",
      type: "multiple_choice",
      question: "To execute the same command as previously executed five commands ago, you would type:",
      options: [
        "!-5",
        "!5",
        "&5",
        "@-5"
      ],
      correctAnswer: 0,
      explanation: "In Bash with history expansion enabled, !-5 refers to the command five entries back in the command history. In contrast, !5 refers to the command assigned absolute history event number 5.",
      reference: "Module 1 — Chapter 05 — History Expansion"
    },
    {
      id: "q8",
      type: "true_false",
      question: "The shell program interprets the commands you type into the terminal into instructions that the Linux operating system can execute.",
      correctAnswer: true,
      explanation: "The shell is a command interpreter that processes user input, performs shell expansions, handles built-in commands, and launches external programs through the operating system.",
      reference: "Module 1 — Chapter 05 — Linux Shell"
    },
    {
      id: "q9",
      type: "multiple_choice",
      question: "The acronym CLI stands for:",
      options: [
        "Command Line Interface",
        "Computer Line Interface",
        "Command Line Interpreter",
        "Computer Link Interpreter"
      ],
      correctAnswer: 0,
      explanation: "CLI stands for Command Line Interface. It allows users to interact with a computer by entering text-based commands rather than relying primarily on graphical interface elements.",
      reference: "Module 1 — Chapter 05 — Command Line Interface"
    },
    {
      id: "q10",
      type: "multiple_choice",
      question: "The echo command:",
      options: [
        "Duplicates the input stream to the output stream",
        "Is used for variable assignment",
        "Is used to output text to the console",
        "Copies variables from one to another",
        "Tests a variable for duplication"
      ],
      correctAnswer: 2,
      explanation: "The echo command writes its arguments to standard output. It is commonly used to display messages, text strings, and variable values in the terminal or shell scripts.",
      reference: "Module 1 — Chapter 05 — echo Command"
    },
    {
      id: "q11",
      type: "multiple_choice",
      question: "Select the command that can report the location of a command:",
      options: [
        "which",
        "what",
        "where"
      ],
      correctAnswer: 0,
      explanation: "The which command searches directories listed in the PATH environment variable and reports the location of a matching executable command.",
      reference: "Module 1 — Chapter 05 — Locating Commands"
    },
    {
      id: "q12",
      type: "multiple_choice",
      question: "What one character treats the character that follows it as if it was surrounded by single quotes?",
      options: [
        "#",
        "/",
        "\\",
        "%"
      ],
      correctAnswer: 2,
      explanation: "The backslash is an escape character. When used in an unquoted shell command, it generally removes the special meaning of the character immediately following it, causing that character to be treated literally. An escaped newline is an exception because it acts as a line continuation.",
      reference: "Module 1 — Chapter 05 — Escape Characters"
    },
    {
      id: "q13",
      type: "multiple_choice",
      question: "The most common shell used for Linux distributions is the _______ shell.",
      options: [
        "Tsch",
        "Zsh",
        "Bash",
        "Fish"
      ],
      correctAnswer: 2,
      explanation: "Bash stands for Bourne Again Shell. It is widely used across Linux distributions and provides command interpretation, scripting capabilities, command history, variables, and other interactive features.",
      reference: "Module 1 — Chapter 05 — Bash Shell"
    },
    {
      id: "q14",
      type: "multiple_choice",
      question: "Which environment variable contains a list of directories that is searched for commands to execute?",
      options: [
        "EXEC",
        "PATH",
        "PS1",
        "PS2"
      ],
      correctAnswer: 1,
      explanation: "The PATH environment variable contains a colon-separated list of directories. The shell searches these directories for executable commands when a command is entered without an explicit file path.",
      reference: "Module 1 — Chapter 05 — PATH Environment Variable"
    },
    {
      id: "q15",
      type: "multiple_choice",
      question: "HOME is an example of ________.",
      options: [
        "An internal command",
        "A local variable",
        "A path variable",
        "An alias",
        "An environment variable"
      ],
      correctAnswer: 4,
      explanation: "HOME is an environment variable that normally contains the absolute path to the current user's home directory. Applications and shell commands use it to locate user-specific files and configuration directories.",
      reference: "Module 1 — Chapter 05 — HOME Environment Variable"
    },
    {
      id: "q16",
      type: "true_false",
      question: "Using a pair of back quotes ( ` ) will cause a shell to execute the back-quoted text as a command and substitute the output back into the original command.",
      correctAnswer: true,
      explanation: "Backquotes, also called backticks, perform command substitution. The shell executes the enclosed command and substitutes its standard output into the original command. The modern $(command) syntax provides the same functionality and is generally easier to read and nest.",
      reference: "Module 1 — Chapter 05 — Command Substitution"
    }
  ]
});