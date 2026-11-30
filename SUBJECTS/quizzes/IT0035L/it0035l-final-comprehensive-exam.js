window.PandoraQuizzes.register({
  id: "IT0035L-FINAL-COMPREHENSIVE-EXAM",
  subject: "IT0035L",
  module: "Exams",
  assessmentGroup: "finals",
  title: "Final Comprehensive Exam (Modules 2-18) - Netacad",
  kind: "exam",
  version: 1,
  description: "Reconstructed 50-item Final Comprehensive Exam covering Chapters 2 through 18 of Linux Essentials, based on the grading results dated November 27, 2026. Covers operating systems, open-source licensing, command-line fundamentals, documentation, file management, compression, shell scripting, hardware, networking, user administration, file permissions, special permissions, and filesystem links. All correct answers and section references are grading-confirmed. Missing distractors have been reconstructed for review purposes.",
  createdAt: "2026-11-30T01:03:18+08:00",
  showOnHome: true,

  questions: [
    {
      id: "q1",
      type: "multiple_choice",
      question: "Embedded Systems means:",
      options: [
        "Systems designed to run multiple desktop operating systems simultaneously",
        "Systems designed to do a specific task on hardware optimized for only that purpose",
        "Systems designed exclusively for general-purpose desktop computing",
        "Systems that require a virtual machine to operate"
      ],
      correctAnswer: 1,
      explanation: "Embedded systems are specialized computing systems designed to perform particular functions, often using hardware optimized for those functions. Examples include routers, automotive controllers, smart appliances, and industrial control devices.",
      reference: "Chapter 2 — Section 2.4.2"
    },
    {
      id: "q2",
      type: "multiple_choice",
      question: "Linux originally only ran on:",
      options: [
        "Apple Macintosh computers",
        "ARM-based mobile devices",
        "Intel 386 PCs",
        "IBM mainframe computers"
      ],
      correctAnswer: 2,
      explanation: "The original Linux kernel was developed for Intel 80386-based personal computers. Linux was subsequently ported to many other hardware architectures and now operates on a wide range of computing devices.",
      reference: "Chapter 2 — Section 2.4.2"
    },
    {
      id: "q3",
      type: "multiple_choice",
      question: "Bundling utilities, management tools, and application software with a Linux kernel is called a:",
      options: [
        "A distribution of Linux",
        "A Linux kernel module",
        "A Linux bootloader",
        "A Linux command interpreter"
      ],
      correctAnswer: 0,
      explanation: "A Linux distribution combines the Linux kernel with system utilities, management tools, libraries, and application software to provide a usable operating system environment. Examples include Debian, Ubuntu, Fedora, and openSUSE.",
      reference: "Chapter 2 — Section 2.4"
    },
    {
      id: "q4",
      type: "multiple_select",
      question: "Microsoft Windows:\n\n(Choose three)",
      options: [
        "Has a scripting environment called PowerShell",
        "Is distributed exclusively under open-source licenses",
        "Offers both desktop and server products",
        "Is generally backwards compatible with previous versions",
        "Can only operate on server hardware"
      ],
      correctAnswer: [0, 2, 3],
      explanation: "Microsoft Windows provides PowerShell as a command-line and scripting environment. Microsoft offers Windows products for both desktop and server computing and generally maintains backward compatibility with earlier applications and system functionality, although compatibility is not universal.",
      reference: "Chapter 2 — Section 2.2"
    },
    {
      id: "q5",
      type: "multiple_select",
      question: "An interpreted programming language:\n\n(Choose two)",
      options: [
        "Must always be compiled into a standalone executable before execution",
        "Is converted into machine specific instructions as the program runs",
        "Can only be used for operating system development",
        "Tends to offer more features than compiled languages"
      ],
      correctAnswer: [1, 3],
      explanation: "The introductory course describes interpreted languages as being translated or executed during runtime and often providing convenient high-level features. Modern language implementations may combine interpretation, bytecode compilation, and just-in-time compilation. The number of language features is not inherently determined by whether a language is interpreted or compiled.",
      reference: "Chapter 3 — Section 3.5"
    },
    {
      id: "q6",
      type: "multiple_select",
      question: "In virtualization, what are the host and guest?\n\n(Choose two)",
      options: [
        "The host is the machine that runs the virtual machines",
        "The guest is always the physical hardware",
        "A guest is a virtual machine",
        "The host is an application running inside a guest"
      ],
      correctAnswer: [0, 2],
      explanation: "The host provides the computing environment and resources required to run virtual machines. A guest is a virtual machine operating within that virtualization environment, typically with its own guest operating system.",
      reference: "Chapter 3 — Section 3.7.1"
    },
    {
      id: "q7",
      type: "multiple_select",
      question: "Which of the following are properties of a strong password?\n\n(Choose three)",
      options: [
        "Contains only the user's first name",
        "At least 10 characters long",
        "A mix of upper and lower case",
        "Uses the same password for every account",
        "Includes symbols"
      ],
      correctAnswer: [1, 2, 4],
      explanation: "The grading-confirmed answers emphasize password length, mixed letter case, and symbols. Modern password security guidance also emphasizes long, unique passwords, avoiding commonly compromised passwords, and using multifactor authentication where available. Character composition alone does not guarantee password strength.",
      reference: "Chapter 3 — Section 3.6"
    },
    {
      id: "q8",
      type: "multiple_choice",
      question: "A copyleft provision in a software license means:",
      options: [
        "The software cannot be modified by anyone",
        "The software must always be distributed without charge",
        "If you redistribute the software, you must distribute the source to any changes you make",
        "The software automatically becomes public domain"
      ],
      correctAnswer: 2,
      explanation: "Copyleft licenses generally require redistributed covered software and qualifying modifications to preserve specified licensing freedoms and provide corresponding source code under applicable conditions. The exact obligations depend on the particular copyleft license and how the software is distributed.",
      reference: "Chapter 4 — Section 4.2.1"
    },
    {
      id: "q9",
      type: "multiple_select",
      question: "The Free Software Foundation believes that:\n\n(Choose two)",
      options: [
        "Software should be free to share",
        "Software should never be modified",
        "Software must always be available at no monetary cost",
        "Software should be free to modify"
      ],
      correctAnswer: [0, 3],
      explanation: "The Free Software Foundation promotes users' freedom to run, study, modify, and redistribute software. Free software refers primarily to freedom rather than price. Software that respects these freedoms may still be distributed commercially.",
      reference: "Chapter 4 — Section 4.2.1"
    },
    {
      id: "q10",
      type: "multiple_choice",
      question: "What does it mean when a work is placed in the public domain?",
      options: [
        "The author retains exclusive rights over all redistribution",
        "The author has relinquished the copyright on the work",
        "The work can only be used for educational purposes",
        "The work requires payment before it can be modified"
      ],
      correctAnswer: 1,
      explanation: "The grading-confirmed answer describes an author dedicating a work to the public domain. Public-domain works are not protected by applicable copyright restrictions. Works may also enter the public domain through copyright expiration or other legal circumstances, and voluntary dedication depends on applicable law.",
      reference: "Chapter 4 — Section 4.2.3"
    },
    {
      id: "q11",
      type: "multiple_choice",
      question: "To be able to output messages to the screen, use the _______ command:",
      options: [
        "read",
        "touch",
        "echo",
        "mkdir"
      ],
      correctAnswer: 2,
      explanation: "The echo command writes its arguments to standard output, which normally appears on the terminal screen unless redirected. It is commonly used to display messages and variable values in shell scripts.",
      reference: "Chapter 5 — Section 5.4.1"
    },
    {
      id: "q12",
      type: "multiple_choice",
      question: "HOME is an example of _________.",
      options: [
        "An environment variable",
        "A filesystem partition",
        "A shell operator",
        "A Linux file permission"
      ],
      correctAnswer: 0,
      explanation: "HOME is an environment variable that normally contains the path to the current user's home directory. Its value can be displayed using echo $HOME.",
      reference: "Chapter 5 — Section 5.4.1"
    },
    {
      id: "q13",
      type: "multiple_choice",
      question: "To start searching a man page, the first key you press is:",
      options: [
        "n",
        "?",
        "/",
        "q"
      ],
      correctAnswer: 2,
      explanation: "When viewing a man page through a typical pager such as less, pressing / initiates a forward search. After entering the search pattern, n advances to the next matching occurrence and q exits the pager. The question refers to the standard forward-search operation.",
      reference: "Chapter 6 — Section 6.2.3"
    },
    {
      id: "q14",
      type: "multiple_select",
      question: "To get help on using the info command, execute:\n\n(Choose two)",
      options: [
        "man info",
        "man ls",
        "info info",
        "info chmod"
      ],
      correctAnswer: [0, 2],
      explanation: "The man info command opens the manual page for the info utility. The info info command opens documentation about the GNU Info system itself. Both provide information about using the info command.",
      reference: "Chapter 6 — Section 6.4.1"
    },
    {
      id: "q15",
      type: "multiple_choice",
      question: "Hidden files are files that begin with what character?",
      options: [
        "An underscore (_)",
        "A period (.)",
        "An asterisk (*)",
        "A forward slash (/)"
      ],
      correctAnswer: 1,
      explanation: "Linux and other Unix-like systems conventionally treat filenames beginning with a period as hidden from ordinary directory listings. Commands such as ls -a include these entries.",
      reference: "Chapter 7 — Section 7.4.1"
    },
    {
      id: "q16",
      type: "multiple_choice",
      question: "The top-level directory on a Linux system is represented as:",
      options: [
        "/root",
        "~",
        "/home",
        "/"
      ],
      correctAnswer: 3,
      explanation: "The forward slash / represents the root directory at the top of the Linux filesystem hierarchy. The /root directory is normally the root user's home directory, while ~ represents the current user's home directory in shell expansion.",
      reference: "Chapter 7 — Section 7.2"
    },
    {
      id: "q17",
      type: "multiple_choice",
      question: "The command ls -S will sort files:",
      options: [
        "By modification time, newest to oldest",
        "By size, smallest to largest",
        "By size, largest to smallest",
        "By filename in reverse alphabetical order"
      ],
      correctAnswer: 2,
      explanation: "The uppercase -S option sorts directory entries by size, with the largest entries appearing first by default. Adding -r reverses the sorting order.",
      reference: "Chapter 7 — Section 7.4.6"
    },
    {
      id: "q18",
      type: "true_false",
      question: "When using the cp command, you must provide both a source and a destination.",
      correctAnswer: true,
      explanation: "The cp command copies files or directories from one location to another. A normal copying operation requires a source and a destination, using syntax such as cp source.txt destination.txt.",
      reference: "Chapter 8 — Section 8.3"
    },
    {
      id: "q19",
      type: "multiple_choice",
      question: "Which option can be used with the rm command to prompt before deleting?",
      options: [
        "-r",
        "-f",
        "-v",
        "-i"
      ],
      correctAnswer: 3,
      explanation: "The lowercase -i option enables interactive removal and prompts before deleting each selected file. The -f option forces removal without ordinary confirmation, -r enables recursive removal, and -v displays operation details.",
      reference: "Chapter 8 — Section 8.6"
    },
    {
      id: "q20",
      type: "multiple_choice",
      question: "Which command would list files that do not begin with a T or a W?",
      options: [
        "echo /etc/[TW]*",
        "echo /etc/[!TW]*",
        "echo /etc/*[TW]",
        "echo /etc/T*W*"
      ],
      correctAnswer: 1,
      explanation: "The shell glob [!TW] matches a single character other than uppercase T or W. The trailing asterisk matches subsequent characters. Therefore, echo /etc/[!TW]* displays matching paths whose filenames do not begin with T or W. Ordinary shell globbing excludes hidden filenames unless configured otherwise.",
      reference: "Chapter 8 — Section 8.2.4"
    },
    {
      id: "q21",
      type: "multiple_choice",
      question: "In general, for which of the following would you want to use lossless compression?",
      options: [
        "A photograph intended for lossy JPEG compression",
        "A music file intended for lossy MP3 compression",
        "A log file",
        "A video intended for lossy streaming compression"
      ],
      correctAnswer: 2,
      explanation: "Lossless compression preserves the exact original data after decompression. Log files normally require lossless compression because their contents may contain important diagnostic, operational, or security information that must not be discarded.",
      reference: "Chapter 9 — Section 9.2"
    },
    {
      id: "q22",
      type: "multiple_select",
      question: "You type gzip myfile.tar. What happens?\n\n(Choose two)",
      options: [
        "myfile.tar is removed",
        "myfile.tar remains unchanged by default",
        "myfile.tar.gz holds a compressed version of myfile.tar",
        "myfile.tar is extracted into separate files"
      ],
      correctAnswer: [0, 2],
      explanation: "By default, gzip compresses the specified file into a gzip-compressed version with a .gz extension and removes the original input file after successful compression. Therefore, gzip myfile.tar normally produces myfile.tar.gz. The -k option can be used to retain the original file on implementations supporting that option.",
      reference: "Chapter 9 — Section 9.2"
    },
    {
      id: "q23",
      type: "multiple_choice",
      question: "Which command will show what is inside the compressed tarball with a name of foo.tar.gz?",
      options: [
        "tar -czf foo.tar.gz",
        "tar -xzf foo.tar.gz",
        "gzip foo.tar.gz",
        "tar -tzf foo.tar.gz"
      ],
      correctAnswer: 3,
      explanation: "The -t option lists archive contents, -z specifies gzip compression, and -f identifies the archive filename. Therefore, tar -tzf foo.tar.gz displays the contents of the compressed archive without extracting its files.",
      reference: "Chapter 9 — Section 9.3.2"
    },
    {
      id: "q24",
      type: "true_false",
      question: "By default, the zip command replaces uncompressed files with compressed files.",
      correctAnswer: false,
      explanation: "The zip command normally creates or updates a compressed ZIP archive while retaining the original input files. This differs from gzip, which normally removes the original input file after successful compression unless instructed otherwise.",
      reference: "Chapter 9 — Section 9.4"
    },
    {
      id: "q25",
      type: "multiple_choice",
      question: "Error messages generated by commands are sent where by default?",
      options: [
        "STDIN",
        "STDOUT",
        "STDERR",
        "STDALL"
      ],
      correctAnswer: 2,
      explanation: "Standard error, represented by file descriptor 2, is the conventional output channel for diagnostic and error messages. STDIN is file descriptor 0 and STDOUT is file descriptor 1. Error output can be redirected separately using the 2> operator.",
      reference: "Chapter 10 — Section 10.3"
    },
    {
      id: "q26",
      type: "multiple_choice",
      question: "Which of the following commands will display only lines that begin with test?",
      options: [
        "grep test$ file.txt",
        "grep ^test file.txt",
        "grep test file.txt",
        "grep -v test file.txt"
      ],
      correctAnswer: 1,
      explanation: "The caret character ^ anchors a regular expression to the beginning of a line. Therefore, grep ^test file.txt selects lines beginning with test. A trailing dollar sign anchors a pattern to the end of a line, while -v selects nonmatching lines.",
      reference: "Chapter 10 — Section 10.8.4"
    },
    {
      id: "q27",
      type: "multiple_choice",
      question: "A file begins with #!/bin/csh. This means:",
      options: [
        "The file is a compressed archive",
        "The file must be interpreted using Bash",
        "Running the script will invoke /bin/csh to interpret the rest of the file",
        "The first line automatically grants root privileges"
      ],
      correctAnswer: 2,
      explanation: "The characters #! introduce a shebang line that identifies the interpreter to use when directly executing a script. The path /bin/csh identifies the C shell interpreter, assuming it is installed and the script can be executed.",
      reference: "Chapter 11 — Section 11.2"
    },
    {
      id: "q28",
      type: "multiple_choice",
      question: "Most of nano's commands take the form of:",
      options: [
        "Control and another character",
        "Shift and a function key",
        "Two consecutive Escape keys",
        "Alt and a numerical file descriptor"
      ],
      correctAnswer: 0,
      explanation: "Many common nano commands use the Control key combined with another character. For example, Ctrl+O writes a file, Ctrl+X exits the editor, and Ctrl+W initiates a search. Nano also supports other shortcut combinations.",
      reference: "Chapter 11 — Section 11.3"
    },
    {
      id: "q29",
      type: "multiple_choice",
      question: "The if command looks for what exit code to consider a condition to be true?",
      options: [
        "1",
        "-1",
        "255",
        "0"
      ],
      correctAnswer: 3,
      explanation: "Shell conditional statements interpret an exit status of 0 as successful or true. A nonzero exit status indicates failure or false for conditional evaluation. This convention differs from Boolean representations used by many programming languages.",
      reference: "Chapter 11 — Section 11.4.2"
    },
    {
      id: "q30",
      type: "multiple_choice",
      question: "The number of users logged in is in a variable called USERS. How would you test to see if there are 5 users logged in?",
      options: [
        "test $USERS -ne 5",
        "test $USERS -gt 5",
        "test $USERS -eq 5",
        "test $USERS -lt 5"
      ],
      correctAnswer: 2,
      explanation: "The test command uses -eq to compare two integers for numerical equality. Therefore, test $USERS -eq 5 checks whether USERS contains the numerical value 5. Quoting variable expansions is generally recommended, as in test \"$USERS\" -eq 5.",
      reference: "Chapter 11 — Section 11.4.2"
    },
    {
      id: "q31",
      type: "multiple_select",
      question: "Which of the following are valid partitioning types?\n\n(Choose two)",
      options: [
        "MBR",
        "EXT4",
        "GPT",
        "NTFS"
      ],
      correctAnswer: [0, 2],
      explanation: "Master Boot Record (MBR) and GUID Partition Table (GPT) are partition table formats used to describe how storage devices are partitioned. EXT4 and NTFS are filesystem formats rather than partition table formats.",
      reference: "Chapter 12 — Section 12.6"
    },
    {
      id: "q32",
      type: "multiple_select",
      question: "Which of the following commands will check hard disk GPT partitions?\n\n(Choose three)",
      options: [
        "gdisk",
        "free",
        "cgdisk",
        "sgdisk",
        "ps"
      ],
      correctAnswer: [0, 2, 3],
      explanation: "The gdisk, cgdisk, and sgdisk utilities belong to the GPT fdisk family. They provide different interfaces for inspecting and managing GPT partition tables. gdisk is interactive, cgdisk provides a curses-based interface, and sgdisk supports command-line operations.",
      reference: "Chapter 12 — Section 12.6"
    },
    {
      id: "q33",
      type: "true_false",
      question: "The process (ps) command shows only processes running in the current shell by default.",
      correctAnswer: true,
      explanation: "The grading-confirmed answer is True. More precisely, common Linux ps implementations select processes with the same effective user ID as the caller and associated with the same terminal by default. This is not necessarily identical to selecting only direct children of the current shell. Options such as ps aux or ps -ef expand process selection.",
      reference: "Chapter 13 — Section 13.2.2"
    },
    {
      id: "q34",
      type: "multiple_choice",
      question: "The free command outputs statistics about:",
      options: [
        "Available disk partition space",
        "Network interface usage",
        "CPU clock frequency",
        "Memory usage"
      ],
      correctAnswer: 3,
      explanation: "The free command displays information about system memory, including physical RAM and swap usage. Its output normally includes total, used, free, and available memory statistics.",
      reference: "Chapter 13 — Section 13.3.1"
    },
    {
      id: "q35",
      type: "multiple_choice",
      question: "To make changes permanent for kernel parameter files found under /proc/sys, the following file can have entries added to it:",
      options: [
        "/etc/passwd",
        "/etc/sysctl.conf",
        "/etc/hosts",
        "/etc/fstab"
      ],
      correctAnswer: 1,
      explanation: "The /etc/sysctl.conf file is traditionally used to configure persistent kernel parameters managed through sysctl. Modern systems may also load persistent settings from configuration files under directories such as /etc/sysctl.d. Changes made directly under /proc/sys are generally runtime settings.",
      reference: "Chapter 13 — Section 13.2"
    },
    {
      id: "q36",
      type: "multiple_choice",
      question: "When issuing the service network restart command, which of the following occurs?",
      options: [
        "...only displays the current IP addresses without changing networking.",
        "...permanently disables all network interfaces.",
        "...takes down all network interfaces, re-reads all related configuration files and then the networking for the system is restarted.",
        "...restarts the entire operating system without reading network configuration files."
      ],
      correctAnswer: 2,
      explanation: "The course describes the behavior of a traditional network service restart, which shuts down managed network interfaces, reloads configuration, and brings networking back up. This can temporarily interrupt connectivity. Modern Linux distributions may instead manage networking through NetworkManager, systemd-networkd, or other service-specific mechanisms.",
      reference: "Chapter 14 — Section 14.5.1.2"
    },
    {
      id: "q37",
      type: "multiple_choice",
      question: "Which of the following commands will display the groups that the user bob belongs to?",
      options: [
        "who bob",
        "last bob",
        "id bob",
        "useradd bob"
      ],
      correctAnswer: 2,
      explanation: "The id bob command displays identity information for bob, including the UID, primary GID, and supplementary group memberships. The groups bob command could also display group memberships but is not included among these options.",
      reference: "Chapter 15 — Section 15.6"
    },
    {
      id: "q38",
      type: "true_false",
      question: "A value of 0 in the \"minimum\" password aging field means the user cannot change their password.",
      correctAnswer: false,
      explanation: "The minimum password age specifies how many days must pass before a user can change their password again. A value of 0 means there is no minimum waiting period imposed by this field, rather than preventing password changes.",
      reference: "Chapter 15 — Section 15.3.1"
    },
    {
      id: "q39",
      type: "multiple_choice",
      question: "The first line of this command displays how long the system has been running since being rebooted.",
      options: [
        "id",
        "w",
        "whoami",
        "groups"
      ],
      correctAnswer: 1,
      explanation: "The w command displays information about currently logged-in users and their activity. Its first line normally includes the current time, system uptime, number of logged-in users, and load averages.",
      reference: "Chapter 15 — Section 15.7"
    },
    {
      id: "q40",
      type: "multiple_select",
      question: "Which option for the usermod command can be used to specify a user's group ID (either primary or secondary)?\n\n(Choose two)",
      options: [
        "-g",
        "-S",
        "-s",
        "-G"
      ],
      correctAnswer: [0, 3],
      explanation: "The lowercase -g option specifies the user's primary group, while the uppercase -G option specifies supplementary groups. The -s option changes the user's login shell. Linux command options are case-sensitive.",
      reference: "Chapter 16 — Section 16.3.6"
    },
    {
      id: "q41",
      type: "true_false",
      question: "The groupmod command can be used to add users to a group.",
      correctAnswer: false,
      explanation: "The grading-confirmed answer is False. Traditional groupmod implementations primarily modify existing group names and numerical GIDs. Group membership is traditionally managed using usermod -aG or gpasswd -a. Some newer implementations provide additional groupmod membership options, so the original curriculum answer is preserved.",
      reference: "Chapter 16 — Section 16.2.2"
    },
    {
      id: "q42",
      type: "multiple_choice",
      question: "Which of the following files contains user IDs?",
      options: [
        "/etc/shadow",
        "/etc/passwd",
        "/etc/usr",
        "/etc/group"
      ],
      correctAnswer: 1,
      explanation: "The /etc/passwd file contains basic local user account information, including usernames, numerical UIDs, primary GIDs, home directories, and login shells.",
      reference: "Chapter 16 — Section 16.3"
    },
    {
      id: "q43",
      type: "multiple_choice",
      question: "Which of the following commands, run as root, will prevent the user bob from logging in?",
      options: [
        "usermod -d bob",
        "usermod -D bob",
        "usermod -L bob",
        "usermod -l bob"
      ],
      correctAnswer: 2,
      explanation: "The usermod -L bob command locks bob's password, preventing normal password-based authentication. However, password locking does not necessarily disable alternative authentication methods such as SSH public keys. Additional account restrictions may be needed to prevent every form of login.",
      reference: "Chapter 16 — Section 16.3.6"
    },
    {
      id: "q44",
      type: "multiple_choice",
      question: "GIDs under 500 (or 1000) are usually reserved for what kind of groups?",
      options: [
        "Are not used for groups, but for user accounts",
        "System use",
        "User private groups (UPG)",
        "Administrators"
      ],
      correctAnswer: 1,
      explanation: "Lower numerical GIDs are commonly reserved for system groups associated with operating system components and services. Traditional distributions often used a threshold of 500, while many modern distributions use 1000. Actual allocation ranges depend on system configuration.",
      reference: "Chapter 16 — Section 16.2.1.1"
    },
    {
      id: "q45",
      type: "true_false",
      question: "A user cannot delete a file if they do not own it.",
      correctAnswer: false,
      explanation: "Deleting a file normally depends on write and execute permissions on the parent directory rather than ownership of the file itself. Additional restrictions, such as the sticky bit or immutable attributes, may prevent deletion.",
      reference: "Chapter 17 — Section 17.6"
    },
    {
      id: "q46",
      type: "true_false",
      question: "The chown command permits changing group ownership done by root only.",
      correctAnswer: false,
      explanation: "Changing group ownership is not exclusively restricted to root. A file owner can normally assign the file to a group of which they are a member. Root or a process with the appropriate administrative capability can change ownership more broadly.",
      reference: "Chapter 17 — Section 17.5"
    },
    {
      id: "q47",
      type: "multiple_choice",
      question: "Which of the following commands will set setuid for the /usr/bin/program?",
      options: [
        "chmod 2755 /usr/bin/program",
        "None of the above",
        "chmod 4755 /usr/bin/program",
        "chmod 1755 /usr/bin/program"
      ],
      correctAnswer: 2,
      explanation: "The special octal permission value 4 represents setuid. The command chmod 4755 /usr/bin/program requests the setuid bit while assigning rwx permissions to the owner and r-x permissions to the group and others.",
      reference: "Chapter 18 — Section 18.2"
    },
    {
      id: "q48",
      type: "multiple_choice",
      question: "Setting setgid on a directory...",
      options: [
        "...does nothing.",
        "...will set the group owner of all files created in the directory to the group owner of the directory.",
        "...will allow scripts in the directory to be executed as the group owner of the directory.",
        "...is not allowed by the system."
      ],
      correctAnswer: 1,
      explanation: "When setgid is enabled on a directory, newly created files and subdirectories normally inherit the directory's group ownership rather than the creating user's usual group. Newly created subdirectories also normally inherit the setgid bit on Linux.",
      reference: "Chapter 18 — Section 18.2"
    },
    {
      id: "q49",
      type: "true_false",
      question: "Deleting a source file will break an associated hard link.",
      correctAnswer: false,
      explanation: "A hard link is an additional directory entry referencing the same inode as another filename. Removing one filename does not invalidate other hard links referencing that inode. The underlying file data remains accessible through the remaining links.",
      reference: "Chapter 18 — Section 18.5.3"
    },
    {
      id: "q50",
      type: "multiple_choice",
      question: "Which of the following commands would create a hard link for link to file?",
      options: [
        "ln link file",
        "ln -s link file",
        "ln -s file link",
        "ln file link"
      ],
      correctAnswer: 3,
      explanation: "The ln command creates a hard link by default using the syntax ln TARGET LINK_NAME. Therefore, ln file link creates a hard link named link referencing the same inode as file. Adding -s would instead create a symbolic link.",
      reference: "Chapter 18 — Section 18.5.1"
    }
  ]
});