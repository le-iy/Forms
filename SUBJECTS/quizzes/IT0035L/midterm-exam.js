
window.PandoraQuizzes.register({
  id: "IT0035L-M04-MIDTERM",
  subject: "IT0035L",
  module: "Exams",
  assessmentGroup: "midterm",
  title: "Midterm Exam",
  kind: "exam",
  version: 1,
  description: "40-item Linux midterm exam covering Modules 2–9: distributions, open-source software, licenses, shells, command-line tools, man pages, filesystem navigation, globbing, compression, and archives. Original score: 40/40. Categorized under Module 4 in PANDORA.",
  createdAt: "2026-11-29T10:38:31+08:00",
  showOnHome: true,
  questions: [
    {
      id: "q1",
      type: "multiple_choice",
      question: "The most popular Linux platform for mobile phones is:",
      options: ["Slackware", "Android", "BlackBerry", "iOS", "MobileLinux"],
      correctAnswer: 1,
      explanation: "Android is built on the Linux kernel and is widely used on smartphones. iOS is not Linux-based, while Slackware is a traditional Linux distribution rather than the dominant mobile platform.",
      reference: "IT0035L — Linux Distributions and Platforms"
    },
    {
      id: "q2",
      type: "multiple_choice",
      question: "The release cycle:",
      options: [
        "Should be short so you always have the freshest releases",
        "Should be long so that you have time before you need to upgrade",
        "Only has meaning for paid software",
        "Dictates how often software is updated",
        "Describes how long software will be supported"
      ],
      correctAnswer: 3,
      explanation: "A release cycle describes how frequently new software or distribution versions are issued. The support lifecycle is related but different: it describes how long a release receives maintenance and security updates.",
      reference: "IT0035L — Linux Distribution Release Cycles"
    },
    {
      id: "q3",
      type: "multiple_choice",
      question: "What does a distribution provide to add and remove software from the system?",
      options: [
        "Package Manager",
        "Partitioning tool",
        "Bash",
        "Application Programming Interface (API)",
        "Compiler"
      ],
      correctAnswer: 0,
      explanation: "A package manager installs, updates, and removes software packages, often resolving dependencies. Examples include APT on Debian-based systems and DNF on Fedora-based systems.",
      reference: "IT0035L — Linux Package Management"
    },
    {
      id: "q4",
      type: "multiple_choice",
      question: "A maintenance cycle:",
      options: [
        "Only has meaning for paid software",
        "Should be short so you always have the freshest releases",
        "Describes how long a version of software will be supported",
        "Should be long so that you have time before you need to upgrade",
        "Describes how often updates for software come out"
      ],
      correctAnswer: 2,
      explanation: "The maintenance cycle refers to the period during which a software version receives support, bug fixes, and security updates. This differs from the release cycle, which concerns the frequency of new versions.",
      reference: "IT0035L — Software Maintenance and Support Lifecycles"
    },
    {
      id: "q5",
      type: "multiple_select",
      question: "When choosing a distribution of Linux, you should consider:\n(choose five)",
      options: [
        "Popularity on social media",
        "If the application software is supported by the distribution",
        "Will users require a GUI",
        "Does the distribution offer a \"stable\" version",
        "Will commercial support be required for the OS",
        "Does your organization require long-term support for the system"
      ],
      correctAnswer: [1, 2, 3, 4, 5],
      explanation: "Choosing a Linux distribution should depend on application compatibility, desktop requirements, stability, commercial support, and long-term maintenance needs. Social media popularity is not a reliable technical selection criterion.",
      reference: "IT0035L — Selecting a Linux Distribution"
    },
    {
      id: "q6",
      type: "multiple_select",
      question: "Which of the following are examples of desktop software?\n(choose two)",
      options: ["Web browser", "Web server", "Music player", "File share", "Compiler"],
      correctAnswer: [0, 2],
      explanation: "A web browser and a music player are common desktop applications used directly by end users. Web servers and file-sharing services are typically categorized as server software, while compilers are development tools.",
      reference: "IT0035L — Desktop and Server Applications"
    },
    {
      id: "q7",
      type: "multiple_select",
      question: "Which of the following pieces of software deal with file sharing?\n(choose three)",
      options: ["Samba", "NFS", "X-Windows", "Netatalk", "PostgreSQL"],
      correctAnswer: [0, 1, 3],
      explanation: "Samba enables SMB-based file sharing, NFS provides network file sharing commonly used by Unix/Linux systems, and Netatalk implements Apple Filing Protocol services. X-Windows provides graphical display functionality, while PostgreSQL is a database system.",
      reference: "IT0035L — Linux File-Sharing Services"
    },
    {
      id: "q8",
      type: "multiple_select",
      question: "The Linux shell:\n(choose three)",
      options: [
        "Has a built-in text editor",
        "Is customizable",
        "Has a scripting language",
        "Allows you to launch programs",
        "Is responsible for tracking the location of configuration files"
      ],
      correctAnswer: [1, 2, 3],
      explanation: "A Linux shell provides an interface for executing programs and commands, supports scripting, and can be customized through configuration and environment settings. It is not inherently a text editor or a system responsible for tracking all configuration files.",
      reference: "IT0035L — Linux Shell Fundamentals"
    },
    {
      id: "q9",
      type: "multiple_choice",
      question: "Virtualization means:",
      options: [
        "A user can connect to a server over the network and use a virtual console",
        "Two users get different memory spaces on the same machine",
        "A machine can swap memory to disk",
        "A single host can be split up into multiple guests",
        "Many users can share one hard drive"
      ],
      correctAnswer: 3,
      explanation: "Virtualization allows one physical host to run multiple isolated virtual machines, called guests, through a hypervisor or similar virtualization layer. Memory separation and remote access alone do not fully describe virtualization.",
      reference: "IT0035L — Virtualization and Virtual Machines"
    },
    {
      id: "q10",
      type: "multiple_select",
      question: "In graphical mode, you can get to a shell by running which applications?\n(choose two)",
      options: ["Terminal", "Gbash", "Xterm", "console", "Guterm"],
      correctAnswer: [0, 2],
      explanation: "Terminal and Xterm are terminal emulator applications that provide access to a command-line shell from a graphical Linux desktop. The listed alternatives are not the standard terminal applications intended by the assessment.",
      reference: "IT0035L — Accessing the Linux Command Line"
    },
    {
      id: "q11",
      type: "multiple_choice",
      question: "Source code refers to:",
      options: [
        "The license that dictates how you may use and share the software",
        "The version of a program that the computer runs on the CPU",
        "The interface that software uses to talk to the kernel",
        "A human-readable version of computer software"
      ],
      correctAnswer: 3,
      explanation: "Source code is the human-readable form of a program written in a programming language. It can be compiled or interpreted to produce executable behavior. A software license, by contrast, specifies legal permissions and conditions.",
      reference: "IT0035L — Source Code and Open-Source Software"
    },
    {
      id: "q12",
      type: "multiple_select",
      question: "Open source means:\n(choose two)",
      options: [
        "You can modify the software's source code",
        "You must share your changes",
        "You must support the software you share",
        "You cannot charge anything for the software",
        "You can view the software's source code"
      ],
      correctAnswer: [0, 4],
      explanation: "Open-source licenses allow users to access and modify source code under their terms. They do not universally prohibit selling software or require every modification to be published. Some copyleft licenses impose source-sharing obligations when modified versions are distributed.",
      reference: "IT0035L — Open-Source Software and Licensing"
    },
    {
      id: "q13",
      type: "multiple_choice",
      question: "A copyleft provision in a software license means:",
      options: [
        "You give up your copyright to the software",
        "You may not link against third party closed source software",
        "If you redistribute the software, you must distribute the source to any changes you make",
        "You must provide free copies of the software if you sell it",
        "You must provide support for your modifications"
      ],
      correctAnswer: 2,
      explanation: "Copyleft licenses impose requirements to preserve relevant freedoms when covered software or modified versions are redistributed. Strong copyleft licenses such as the GPL generally require corresponding source code to be made available under specified conditions. Exact obligations depend on the license.",
      reference: "IT0035L — Copyleft and GNU GPL"
    },
    {
      id: "q14",
      type: "multiple_choice",
      question: "Linux is distributed under which license?",
      options: ["GPLv3", "MIT", "Linux Foundation", "GPLv2", "BSD"],
      correctAnswer: 3,
      explanation: "The Linux kernel is distributed under GNU General Public License version 2 (GPLv2), with relevant exceptions and additional licensing details for certain components. GPLv3 is a different version and is not the kernel's principal license.",
      reference: "IT0035L — Linux Kernel Licensing"
    },
    {
      id: "q15",
      type: "multiple_select",
      question: "Creative Commons licenses allow you to:\n(choose three)",
      options: [
        "Allow or disallow commercial use",
        "Specify whether or not changes must be shared",
        "Get a veto on where the work is used",
        "Receive royalties on the use of the work",
        "Specify whether or not people may distribute changes"
      ],
      correctAnswer: [0, 1, 4],
      explanation: "Creative Commons license variants can restrict commercial uses (NC), require derivative works to use compatible licensing (SA), or prohibit sharing adaptations (ND). They do not automatically provide a general veto over every use or require payment of royalties.",
      reference: "IT0035L — Creative Commons License Conditions"
    },
    {
      id: "q16",
      type: "multiple_choice",
      question: "Which environment variable contains a list of directories that is searched for commands to execute?",
      options: ["PATH", "PS1", "EXEC", "PS2"],
      correctAnswer: 0,
      explanation: "PATH contains a colon-separated list of directories that the shell searches when locating executable commands by name. PS1 and PS2 are prompt-related shell variables; EXEC is not the standard environment variable for command lookup.",
      reference: "IT0035L — Shell Environment Variables and PATH"
    },
    {
      id: "q17",
      type: "multiple_choice",
      question: "Select the command that can report the location of a command:",
      options: ["which", "where", "what"],
      correctAnswer: 0,
      explanation: "The which command searches the current command lookup path and reports the executable location it finds. For example, which python3 may return /usr/bin/python3. Shell builtins and aliases can affect command resolution, so type or command -v can be useful alternatives.",
      reference: "IT0035L — Locating Commands in Linux"
    },
    {
      id: "q18",
      type: "true_false",
      question: "A pair of double quotes (\" \") will prevent the shell from interpreting any metacharacter.\nTrue or False?",
      correctAnswer: false,
      explanation: "Double quotes suppress many shell interpretations, such as word splitting and pathname expansion, but still permit certain expansions including variable substitution and command substitution in Bash. Single quotes suppress more kinds of interpretation. Thus double quotes do not protect against every metacharacter.",
      reference: "IT0035L — Shell Quoting and Metacharacters"
    },
    {
      id: "q19",
      type: "true_false",
      question: "The shell program interprets the commands you type into the terminal into instructions that the Linux operating system can execute.\nTrue or False?",
      correctAnswer: true,
      explanation: "A shell reads and interprets commands entered through a terminal and launches programs or invokes builtins as appropriate. It acts as a command interpreter between users and system functions.",
      reference: "IT0035L — Shell as a Command Interpreter"
    },
    {
      id: "q20",
      type: "multiple_choice",
      question: "The acronym CLI stands for:",
      options: [
        "Command Line Interpreter",
        "Computer Line Interface",
        "Command Line Interface",
        "Computer Link Interpreter"
      ],
      correctAnswer: 2,
      explanation: "CLI means Command Line Interface, an interface in which users enter text commands to interact with software or an operating system. A shell is an example of a program offering a CLI.",
      reference: "IT0035L — Command Line Interface"
    },
    {
      id: "q21",
      type: "multiple_choice",
      question: "The most common shell used for Linux distributions is the ________ shell.",
      options: ["Bash", "Fish", "Tcsh", "Zsh"],
      correctAnswer: 0,
      explanation: "Bash, the Bourne Again Shell, has historically been the standard or default interactive shell on many Linux distributions. Other shells such as Zsh, Fish, and Tcsh are also available.",
      reference: "IT0035L — Common Linux Shells"
    },
    {
      id: "q22",
      type: "multiple_select",
      question: "Which two pager commands are used by the man command to control movement within the document?\n(choose two)",
      options: ["less", "more", "page", "grep"],
      correctAnswer: [0, 1],
      explanation: "less and more are pager programs for navigating text one screen at a time. The man utility commonly uses a pager to display manual pages. grep is a text-searching utility, not a pager.",
      reference: "IT0035L — Manual Pages and Text Pagers"
    },
    {
      id: "q23",
      type: "multiple_select",
      question: "To search the man page sections for the keyword example, which of the following command lines could you execute?\n(choose two)",
      options: [
        "apropos example",
        "whatis example",
        "man -f example",
        "man -k example"
      ],
      correctAnswer: [0, 3],
      explanation: "apropos example searches manual-page names and descriptions for the keyword example. man -k example performs the same kind of keyword search. By contrast, whatis and man -f provide short descriptions for specified command names.",
      reference: "IT0035L — apropos, whatis, and man Search Options"
    },
    {
      id: "q24",
      type: "multiple_choice",
      question: "The statement that describes the difference between a man page and an info page is:",
      options: [
        "There is very little difference between them.",
        "The man page is a long detailed reference; the info page is very terse.",
        "The info page is like a guide; a man page is a more concise reference.",
        "The man page is like a guide; the info page is a more concise reference."
      ],
      correctAnswer: 2,
      explanation: "Traditional man pages are structured as relatively concise command references, while GNU Info documents can provide longer, interconnected explanations and tutorials. Both offer technical documentation but differ in format and organization.",
      reference: "IT0035L — man Pages versus Info Documentation"
    },
    {
      id: "q25",
      type: "multiple_select",
      question: "The following sections commonly appear on a man page:\n(choose three)",
      options: ["DESCRIPTION", "SYNOPSIS", "LICENSE", "NAME"],
      correctAnswer: [0, 1, 3],
      explanation: "NAME identifies the command and its purpose, SYNOPSIS explains its command-line syntax, and DESCRIPTION details its behavior. Some manual pages may include licensing information, but LICENSE is not one of the three standard sections intended by this question.",
      reference: "IT0035L — Linux Manual Page Structure"
    },
    {
      id: "q26",
      type: "multiple_choice",
      question: "The top-level directory on a Linux system is represented as:",
      options: ["/root", "/home", "C:\\", "/"],
      correctAnswer: 3,
      explanation: "The forward slash / represents the root of the Linux filesystem hierarchy. /root is normally the root user's home directory, and /home usually contains regular users' home directories.",
      reference: "IT0035L — Linux Filesystem Hierarchy"
    },
    {
      id: "q27",
      type: "multiple_choice",
      question: "The tilde (~) is used to represent:",
      options: [
        "A user's home directory",
        "Nothing; it has no special meaning",
        "The directory above the current working directory",
        "Any two single characters"
      ],
      correctAnswer: 0,
      explanation: "In common shells, an unquoted ~ at the beginning of an appropriate word expands to the current user's home directory. The parent directory is written .., while glob characters are used for filename matching.",
      reference: "IT0035L — Tilde Expansion and Home Directories"
    },
    {
      id: "q28",
      type: "multiple_choice",
      question: "The cd command by itself will take you to what directory?",
      options: [
        "None; it is not a valid command",
        "The system root directory",
        "Your home directory",
        "The directory above the current working directory"
      ],
      correctAnswer: 2,
      explanation: "Running cd without an argument normally changes the current directory to the user's home directory, identified by HOME. cd .. moves to the parent directory, while cd / moves to the filesystem root.",
      reference: "IT0035L — cd and Directory Navigation"
    },
    {
      id: "q29",
      type: "multiple_choice",
      question: "What command will allow you to change your current working directory?",
      options: ["chdir", "start", "ls", "cd"],
      correctAnswer: 3,
      explanation: "The cd command changes the current directory of the active shell. ls lists directory contents but does not change the shell's location.",
      reference: "IT0035L — Basic Linux Navigation Commands"
    },
    {
      id: "q30",
      type: "multiple_choice",
      question: "The first character in a long listing (ls -l) indicates:",
      options: [
        "The permissions",
        "The owner",
        "The size",
        "If something is a file, directory, or symbolic link"
      ],
      correctAnswer: 3,
      explanation: "In ls -l output, the first character identifies file type: - for a regular file, d for a directory, and l for a symbolic link. The following characters describe permission bits.",
      reference: "IT0035L — ls -l File Types and Permissions"
    },
    {
      id: "q31",
      type: "multiple_choice",
      question: "Which of the following commands can be used to rename a file?",
      options: ["mv", "name", "rm", "cp"],
      correctAnswer: 0,
      explanation: "mv can move or rename a file. For example, mv old.txt new.txt changes its filename in the same directory. cp copies files, while rm removes them.",
      reference: "IT0035L — Linux File Management: mv"
    },
    {
      id: "q32",
      type: "multiple_select",
      question: "The touch command can be used to:\n(choose two)",
      options: [
        "Update the timestamp of existing files",
        "Change ownership of a file",
        "Create new files",
        "Change a file's name"
      ],
      correctAnswer: [0, 2],
      explanation: "touch updates a file's access or modification timestamps and, by default, creates an empty file if the specified file does not exist. chown changes ownership, while mv changes filenames.",
      reference: "IT0035L — touch Command"
    },
    {
      id: "q33",
      type: "multiple_select",
      question: "Which of the following are glob characters?\n(choose three)",
      options: [
        "The dash character -",
        "The asterisk *",
        "The square brackets [ and ]",
        "The question mark ?"
      ],
      correctAnswer: [1, 2, 3],
      explanation: "Shell globbing uses * to match zero or more characters, ? to match exactly one character, and bracket expressions such as [abc] to match one character from a specified set. A dash alone is not a glob operator, although it can express ranges within bracket patterns.",
      reference: "IT0035L — Filename Globbing and Wildcards"
    },
    {
      id: "q34",
      type: "true_false",
      question: "The main purpose of using glob characters is to be able to provide a list of filenames to a command.\nTrue or False?",
      correctAnswer: true,
      explanation: "The shell expands matching wildcard patterns into filenames before invoking a command. This lets commands work with multiple matching files without typing every filename individually.",
      reference: "IT0035L — Shell Filename Expansion"
    },
    {
      id: "q35",
      type: "true_false",
      question: "The asterisk character is used to represent zero or more of any character in a filename.\nTrue or False?",
      correctAnswer: true,
      explanation: "In shell pathname globbing, * matches zero or more filename characters, subject to shell rules such as hidden-file matching. For example, *.txt can match filenames ending in .txt.",
      reference: "IT0035L — Asterisk Wildcard"
    },
    {
      id: "q36",
      type: "multiple_choice",
      question: "Compression of a file works by:",
      options: [
        "Removing the high order bit from each byte",
        "Storing most of the data on removable media and just leaving a pointer",
        "Removing redundant information",
        "Eliminating gaps within the file",
        "Consolidating multiple files into one"
      ],
      correctAnswer: 2,
      explanation: "Compression represents data using fewer bits by exploiting redundancy or other properties of the data. Lossless compression preserves the information necessary to reconstruct the original exactly; archiving multiple files is a different operation.",
      reference: "IT0035L — File Compression Principles"
    },
    {
      id: "q37",
      type: "multiple_select",
      question: "Lossy compression:\n(choose three)",
      options: [
        "Decompresses to an identical version as the original",
        "Usually results better compression than lossless",
        "Is often used with images",
        "Sacrifices some quality",
        "Is often used with documents"
      ],
      correctAnswer: [1, 2, 3],
      explanation: "Lossy compression discards some information to achieve smaller files and is commonly used with photographs, audio, and video. As a result, the decompressed data is not always identical to the original. Lossless compression is generally preferred when exact reconstruction is essential.",
      reference: "IT0035L — Lossy versus Lossless Compression"
    },
    {
      id: "q38",
      type: "multiple_select",
      question: "Which of the following commands can be used to compress a file?\n(choose three)",
      options: ["bzip2", "zip", "cat", "gzip", "bunzip2"],
      correctAnswer: [0, 1, 3],
      explanation: "bzip2, zip, and gzip support file compression. cat concatenates or displays file content, while bunzip2 is typically used to decompress bzip2-compressed files.",
      reference: "IT0035L — Linux Compression Commands"
    },
    {
      id: "q39",
      type: "multiple_select",
      question: "The three main modes of tar are:\n(choose three)",
      options: ["Copy", "Create", "Extract", "List", "Compress"],
      correctAnswer: [1, 2, 3],
      explanation: "tar can create archives with -c, extract archives with -x, and list archive contents with -t. Compression can be combined with tar through options such as -z or -j, but it is distinct from the three main archive operations.",
      reference: "IT0035L — tar Archive Operations"
    },
    {
      id: "q40",
      type: "multiple_choice",
      question: "In the command tar -cvf foo.tar bar, what is the purpose of the v flag?",
      options: [
        "Specifies extra compression to be used",
        "Tells tar to print the name of each file as it is processed",
        "Tells tar to write to the file that follows the flag",
        "Tells tar to read from the file that follows the flag",
        "Tells tar to copy only files, and not directories"
      ],
      correctAnswer: 1,
      explanation: "The -v option means verbose and makes tar display file names as they are processed. In the command, -c creates the archive and -f supplies the archive filename foo.tar. The argument bar identifies the file or directory being archived.",
      reference: "IT0035L — tar Command Options: -c, -v, and -f"
    }
  ]
});
