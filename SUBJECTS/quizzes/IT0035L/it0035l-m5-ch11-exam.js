window.PandoraQuizzes.register({
  id: "IT0035L-M5-CH11-EXAM",
  subject: "IT0035L",
  module: 5,
  assessmentGroup: "netacad-practice",
  title: "Chapter 11 Exam - Netacad",
  kind: "exam",
  version: 1,
  description: "Consolidated Chapter 11 exam containing 18 unique questions collected from six exam attempts, covering shell scripting, text editors, interpreters, variables, positional arguments, command substitution, arithmetic expansion, conditional statements, loops, user input, exit codes, and numeric comparisons.",
  createdAt: "2026-11-30T00:22:33+08:00",
  showOnHome: true,

  questions: [
    {
      id: "q1",
      type: "multiple_choice",
      question: "A file begins with #!/bin/csh. This means:",
      options: [
        "Running the script will invoke /bin/csh to interpret the rest of the file",
        "C Shell compatibility mode is enabled",
        "Nothing, this is a comment",
        "The operator should not be using /bin/csh",
        "This is a Perl script"
      ],
      correctAnswer: 0,
      explanation: "The first line beginning with #! is called a shebang. It specifies the interpreter that should execute the script when the file is executed directly. In this example, /bin/csh specifies the C Shell interpreter.",
      reference: "Module 5 — Chapter 11 — Shell Script Interpreters"
    },
    {
      id: "q2",
      type: "multiple_select",
      question: "Which are appropriate editors for writing shell scripts?\n\n(Choose two)",
      options: [
        "nano",
        "Firefox",
        "vi",
        "LibreOffice Writer",
        "/bin/bash"
      ],
      correctAnswer: [0, 2],
      explanation: "The nano and vi commands are text editors suitable for writing shell scripts because they can create and modify plain-text files. Firefox is a web browser, LibreOffice Writer is primarily a word processor, and /bin/bash is a shell interpreter rather than a text editor.",
      reference: "Module 5 — Chapter 11 — Text Editors"
    },
    {
      id: "q3",
      type: "multiple_choice",
      question: "Most of nano's commands take the form of:",
      options: [
        "Mouse clicks",
        "Control and another character",
        "Alt and another character",
        "The F1 through F12 function keys",
        "Escape followed by another character"
      ],
      correctAnswer: 1,
      explanation: "Many commonly used nano commands are activated by pressing the Control key together with another character. Examples include Ctrl+O to write a file, Ctrl+X to exit, Ctrl+W to search, and Ctrl+K to cut text. Nano also supports other keyboard shortcuts.",
      reference: "Module 5 — Chapter 11 — Using the nano Editor"
    },
    {
      id: "q4",
      type: "multiple_choice",
      question: "Given the following script that is run through ./test.sh hello goodbye:\n\nif [ -f $2 ]; then\n    echo \"I am here\"\nfi\n\nWhen will \"I am here\" be printed?",
      options: [
        "If there are two files in the current directory",
        "If a file called \"hello\" exists in the current directory",
        "The script will always print \"I am here\"",
        "Never",
        "If a file called \"goodbye\" exists in the current directory"
      ],
      correctAnswer: 4,
      explanation: "The positional parameter $2 contains the second argument passed to the script, which is goodbye. The -f test checks whether the specified path exists and refers to a regular file. Therefore, the message is printed if goodbye exists as a regular file in the current directory.",
      reference: "Module 5 — Chapter 11 — Positional Arguments and File Tests"
    },
    {
      id: "q5",
      type: "multiple_choice",
      question: "What is the correct way to assign the word \"Hello\" to a variable?",
      options: [
        "$A=\"Hello\"",
        "A=\"Hello\"",
        "A = \"Hello\"",
        "echo \"Hello\" > A",
        "echo $A \"Hello\""
      ],
      correctAnswer: 1,
      explanation: "Shell variables are assigned using the syntax NAME=value, without spaces around the equals sign. A dollar sign is used when expanding or retrieving a variable's value, not when assigning it. The command A=\"Hello\" stores the string Hello in the variable A.",
      reference: "Module 5 — Chapter 11 — Shell Variable Assignment"
    },
    {
      id: "q6",
      type: "multiple_choice",
      question: "What is the correct way to save the current directory to a variable?",
      options: [
        "pwd | $A",
        "pwd $A",
        "A=`pwd`",
        "A=cwd",
        "A=pwd"
      ],
      correctAnswer: 2,
      explanation: "Backticks perform command substitution, executing the enclosed command and substituting its standard output. Since pwd prints the current working directory, A=`pwd` stores that directory path in A. The modern and generally preferred equivalent is A=$(pwd).",
      reference: "Module 5 — Chapter 11 — Command Substitution"
    },
    {
      id: "q7",
      type: "multiple_select",
      question: "Given the following script:\n\nwhile [ ! -f /tmp/foo ]; do\n    echo -n \".\"\n    process_data > /tmp/foo\ndone\n\nWhich of the following are true?\n\n(Choose two)",
      options: [
        "process_data will be called at most once",
        "/tmp/foo will be removed if it exists",
        "process_data will never be run",
        "If a file called /tmp/foo exists, process_data won't be run",
        "The screen will fill with dots."
      ],
      correctAnswer: [0, 3],
      explanation: "The while loop runs only when /tmp/foo does not exist as a regular file. If the file already exists, the loop body is skipped. Otherwise, the output redirection normally creates /tmp/foo before process_data executes. On the next condition check, the file exists and the loop terminates. This assumes successful redirection and that the file is not removed during execution.",
      reference: "Module 5 — Chapter 11 — While Loops and Output Redirection"
    },
    {
      id: "q8",
      type: "multiple_choice",
      question: "A conditional that lets you make multiple comparisons with a pattern is called:",
      options: [
        "branch",
        "if",
        "fanout",
        "case",
        "test"
      ],
      correctAnswer: 3,
      explanation: "The case statement compares a value against multiple patterns and executes the commands associated with the first matching pattern. It is useful when handling multiple possible input values without writing a long sequence of if and elif statements.",
      reference: "Module 5 — Chapter 11 — Case Statements"
    },
    {
      id: "q9",
      type: "multiple_choice",
      question: "What is the meaning of $(( $i + 1))?",
      options: [
        "1 will be added to the i variable",
        "If i is 0, the loop will stop",
        "This will return the value of the first argument to the script",
        "This will return the value of the next argument to the script",
        "This runs the command stored in variable i"
      ],
      correctAnswer: 0,
      explanation: "The $(( )) syntax performs arithmetic expansion. The expression calculates the numeric value of i plus one. Although the expected exam answer states that one is added to the variable, the expression itself does not modify i. To update the variable, use an assignment such as i=$((i + 1)).",
      reference: "Module 5 — Chapter 11 — Arithmetic Expansion"
    },
    {
      id: "q10",
      type: "multiple_choice",
      question: "How would you write a test that says \"if /tmp/foo is a directory or USERS is greater than 5\"?",
      options: [
        "test -d /tmp/foo -o $USERS -gt 5",
        "test /tmp/foo -d -o $USERS -gt 5",
        "test /tmp/foo || $USERS > 5",
        "test -d /tmp/foo | $USERS > 5"
      ],
      correctAnswer: 0,
      explanation: "The -d operator checks whether a path is a directory, -o combines two test expressions using logical OR, and -gt performs a numeric greater-than comparison. A more portable modern alternative is test -d /tmp/foo || test \"$USERS\" -gt 5.",
      reference: "Module 5 — Chapter 11 — Compound Conditional Tests"
    },
    {
      id: "q11",
      type: "multiple_choice",
      question: "What does this shell script do?\n\nFOO=/tmp/foo\nif [ ! -d $FOO ]; then\n    mkdir $FOO\nfi",
      options: [
        "Nothing, since there is a problem with the conditions in the if statement",
        "Makes the /tmp/foo directory if a file by that name exists",
        "Creates /tmp/foo if it does not exist",
        "Outputs a message to the screen",
        "Creates /tmp/foo and raises an error if there is a problem"
      ],
      correctAnswer: 2,
      explanation: "The variable FOO contains the path /tmp/foo. The -d operator checks whether the path is a directory, and ! negates the result. If the directory does not exist, mkdir attempts to create it. If a non-directory file already exists at that path, mkdir will normally fail.",
      reference: "Module 5 — Chapter 11 — Conditional Directory Creation"
    },
    {
      id: "q12",
      type: "multiple_select",
      question: "Which of the following are correct about for and while loops?\n\n(Choose two)",
      options: [
        "for loops operate over a fixed list of items",
        "while loops operate over a fixed list of items",
        "for loops require a variable over which to iterate",
        "while loops have a test each cycle to determine if it should run again",
        "for loops have a test each cycle to determine if it should run again"
      ],
      correctAnswer: [0, 3],
      explanation: "In the basic shell scripting model taught in this chapter, a for loop iterates over a specified list of items, while a while loop repeatedly evaluates a condition to determine whether execution should continue. Some shells also support arithmetic-style for loops that use conditions rather than a fixed list.",
      reference: "Module 5 — Chapter 11 — For and While Loops"
    },
    {
      id: "q13",
      type: "multiple_choice",
      question: "Given the following part of a script:\n\nif [ -f $1 ]; then\n    echo \"I am here\"\nfi\n\nWhat is the meaning of $1?",
      options: [
        "It is a file called $1",
        "It is the first argument passed to the script",
        "It is a special variable that indicates the exit code of the command before it",
        "It is a parameter to -f, indicating the size of the file",
        "It is a list of files that gets interpolated"
      ],
      correctAnswer: 1,
      explanation: "The positional parameter $1 represents the first argument supplied to a shell script. For example, when running ./test.sh hello goodbye, $1 contains hello and $2 contains goodbye. The previous command's exit status is represented by $?.",
      reference: "Module 5 — Chapter 11 — Positional Parameters"
    },
    {
      id: "q14",
      type: "multiple_choice",
      question: "Which shell command accepts input from the user's keyboard?",
      options: [
        "gets",
        "echo",
        "input",
        "$1",
        "read"
      ],
      correctAnswer: 4,
      explanation: "The read shell command reads input from standard input, which is normally the keyboard in an interactive terminal. It can store the entered information in a variable. For example, read NAME reads a line of input into the variable NAME.",
      reference: "Module 5 — Chapter 11 — Reading User Input"
    },
    {
      id: "q15",
      type: "multiple_choice",
      question: "What information is held inside $?",
      options: [
        "The current user ID",
        "The number of arguments passed to the script",
        "The previous command's exit code",
        "The name of the command run",
        "The current process ID"
      ],
      correctAnswer: 2,
      explanation: "The special shell parameter $? expands to the exit status of the most recently executed foreground pipeline or command. An exit status of zero generally indicates success, while a nonzero status indicates failure or another condition defined by the command.",
      reference: "Module 5 — Chapter 11 — Special Variables and Exit Status"
    },
    {
      id: "q16",
      type: "multiple_choice",
      question: "How would you finish your script with an exit code of 42?",
      options: [
        "exit 42",
        "return 42",
        "break 42",
        "$?=42",
        "CODE=42"
      ],
      correctAnswer: 0,
      explanation: "The exit command terminates the current shell or script and optionally specifies an exit status. Running exit 42 ends the script with exit status 42, which the calling shell can retrieve using $?. The return command normally returns from a function or sourced script.",
      reference: "Module 5 — Chapter 11 — Script Exit Codes"
    },
    {
      id: "q17",
      type: "multiple_choice",
      question: "The number of users logged in is in a variable called USERS. How would you test to see if there are 5 users logged in?",
      options: [
        "test $USERS -eq 5",
        "test -f USERS=5",
        "test $USERS -a 5",
        "test $USERS = 5",
        "test $USERS,5"
      ],
      correctAnswer: 0,
      explanation: "The -eq operator performs numeric equality testing. The command test $USERS -eq 5 returns a successful exit status if USERS contains the numeric value five. The equals operator performs string comparison instead, while -gt and -lt perform numeric greater-than and less-than comparisons.",
      reference: "Module 5 — Chapter 11 — Numeric Comparison Operators"
    },
    {
      id: "q18",
      type: "multiple_choice",
      question: "The if command looks for what exit code to consider a condition to be true?",
      options: [
        "2",
        "255",
        "0",
        "10",
        "1"
      ],
      correctAnswer: 2,
      explanation: "Shell conditional statements evaluate the exit status of a command or test. An exit status of zero is interpreted as success or true, causing the corresponding then block to execute. Nonzero exit statuses are interpreted as false for conditional execution.",
      reference: "Module 5 — Chapter 11 — Conditional Statements and Exit Status"
    }
  ]
});