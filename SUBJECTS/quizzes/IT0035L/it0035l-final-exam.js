window.PandoraQuizzes.register({
  id: "IT0035L-FINAL-EXAM",
  subject: "IT0035L",
  module: "Exams",
  assessmentGroup: "finals",
  title: "Final Exam (Modules 10-18) - Netacad",
  kind: "exam",
  version: 1,
  description: "Reconstructed 40-item Final Exam covering Chapters 10 through 18 of Linux Essentials, based on the grading results dated November 27, 2026. All correct answers and section references are grading-confirmed. Missing incorrect options have been reconstructed for review purposes.",
  createdAt: "2026-11-30T00:59:44+08:00",
  showOnHome: true,

  questions: [
    {
      id: "q1",
      type: "multiple_choice",
      question: "A pipe allows you to...",
      options: [
        "...send the output of a command to a file.",
        "...send the output of one command to another.",
        "...send the same input to multiple commands.",
        "...type multiple commands at one prompt."
      ],
      correctAnswer: 1,
      explanation: "A pipe, represented by the | character, connects the standard output of one command to the standard input of another command. For example, cat file.txt | sort passes the contents of the file to the sort command.",
      reference: "Chapter 10 — Section 10.2"
    },
    {
      id: "q2",
      type: "multiple_choice",
      question: "Channel 2 is:",
      options: [
        "STDALL",
        "STDIN",
        "STDERR",
        "STDOUT"
      ],
      correctAnswer: 2,
      explanation: "Linux uses three standard input and output channels. Channel 0 is standard input (STDIN), channel 1 is standard output (STDOUT), and channel 2 is standard error (STDERR). Error messages can be redirected using the 2> operator.",
      reference: "Chapter 10 — Section 10.3"
    },
    {
      id: "q3",
      type: "multiple_choice",
      question: "The grep command...",
      options: [
        "...is not case sensitive.",
        "...will display all the lines in a file containing the specified Regular Expression.",
        "...will display all the lines that begin with the specified Regular Expression.",
        "...will display the line numbers in a file that contains a specified Regular Expression."
      ],
      correctAnswer: 1,
      explanation: "The grep command searches input for lines matching a specified pattern or regular expression. By default, matching lines are displayed. The command is normally case-sensitive unless the -i option is used.",
      reference: "Chapter 10 — Section 10.7"
    },
    {
      id: "q4",
      type: "multiple_select",
      question: "Which of the following commands can be used to scroll through a text file?\n\n(Choose two)",
      options: [
        "some",
        "cat",
        "less",
        "more"
      ],
      correctAnswer: [2, 3],
      explanation: "The less and more commands are terminal pagers used to display text one screen at a time. The less command supports more flexible forward and backward navigation, while more traditionally provides simpler page-by-page viewing.",
      reference: "Chapter 10 — Section 10.1.2"
    },
    {
      id: "q5",
      type: "multiple_choice",
      question: "Which command can be used to print line numbers?",
      options: [
        "nl",
        "ln",
        "sort",
        "num"
      ],
      correctAnswer: 0,
      explanation: "The nl command displays input with numbered lines. The ln command creates links, while sort rearranges input lines according to sorting rules.",
      reference: "Chapter 10 — Section 10.2"
    },
    {
      id: "q6",
      type: "multiple_select",
      question: "Which are appropriate editors for writing shell scripts?\n\n(Choose two)",
      options: [
        "LibreOffice Writer",
        "vi",
        "Firefox",
        "/bin/bash",
        "nano"
      ],
      correctAnswer: [1, 4],
      explanation: "The vi and nano commands provide plain-text editing environments suitable for creating and modifying shell scripts. LibreOffice Writer is a word processor, Firefox is a web browser, and Bash is a command shell rather than a text editor.",
      reference: "Chapter 11 — Section 11.3"
    },
    {
      id: "q7",
      type: "multiple_select",
      question: "Which of the following are correct about for and while loops?\n\n(Choose two)",
      options: [
        "while loops operate over a fixed list of items",
        "for loops operate over a fixed list of items",
        "while loops have a test each cycle to determine if it should run again",
        "for loops cannot execute commands more than once"
      ],
      correctAnswer: [1, 2],
      explanation: "A basic shell for loop iterates over a specified list of items. A while loop evaluates a condition before each iteration and continues while that condition succeeds. Bash also supports arithmetic for loops, so the exam describes the introductory list-based form of for.",
      reference: "Chapter 11 — Section 11.4.3"
    },
    {
      id: "q8",
      type: "multiple_choice",
      question: "What is the correct way to assign the word \"Hello\" to a variable?",
      options: [
        "$A=\"Hello\"",
        "A = \"Hello\"",
        "A=\"Hello\"",
        "set A = Hello"
      ],
      correctAnswer: 2,
      explanation: "Shell variables are assigned using the syntax NAME=value without spaces surrounding the equals sign. The dollar sign is used to expand or retrieve a variable's value, not when writing the variable name during assignment.",
      reference: "Chapter 11 — Section 11.4.1"
    },
    {
      id: "q9",
      type: "multiple_choice",
      question: "What is the correct way to save the current directory to a variable?",
      options: [
        "A=pwd",
        "A=`pwd`",
        "A=\"$pwd\"",
        "A={pwd}"
      ],
      correctAnswer: 1,
      explanation: "Backticks perform command substitution, capturing the output of the enclosed command. The assignment A=`pwd` stores the current working directory in A. The modern and generally preferred equivalent is A=$(pwd), although that form is not included among these options.",
      reference: "Chapter 11 — Section 11.4.1"
    },
    {
      id: "q10",
      type: "multiple_choice",
      question: "What is the meaning of $(( $i + 1)) ?",
      options: [
        "The i variable will be assigned a value of 1",
        "1 will be subtracted from the i variable",
        "1 will be added to the i variable",
        "The i variable will be displayed as a string followed by 1"
      ],
      correctAnswer: 2,
      explanation: "The grading-confirmed answer is that 1 will be added to the i variable. Technically, arithmetic expansion evaluates the value of i plus 1 and returns the resulting value. It does not automatically update the stored value of i. An assignment such as i=$((i+1)) is required to save the result back into i.",
      reference: "Chapter 11 — Section 11.4.3"
    },
    {
      id: "q11",
      type: "multiple_select",
      question: "Which of the following are valid CPU types for Intel-based platforms?\n\n(Choose two)",
      options: [
        "24-bit",
        "32-bit",
        "48-bit",
        "64-bit"
      ],
      correctAnswer: [1, 3],
      explanation: "The introductory Linux curriculum identifies 32-bit and 64-bit CPU architectures as the relevant Intel-based platform types. The 32-bit x86 and 64-bit x86-64 architectures are supported by various Linux distributions.",
      reference: "Chapter 12 — Section 12.3"
    },
    {
      id: "q12",
      type: "multiple_select",
      question: "Choose all of the following statements that are true in regard to virtual RAM:\n\n(Choose three)",
      options: [
        "Virtual RAM is used when available physical RAM is low.",
        "Virtual RAM is stored exclusively in the CPU cache.",
        "Virtual RAM is also called swap space",
        "Virtual RAM is stored on a hard drive",
        "Virtual RAM is always faster than physical RAM."
      ],
      correctAnswer: [0, 2, 3],
      explanation: "The course describes virtual RAM as swap space, which can provide additional memory backing when physical RAM is limited. Swap commonly resides on a disk or other storage device. More precisely, virtual memory is a broader memory-management concept and is not synonymous with swap space. Modern systems can also use SSD-backed swap or compressed RAM-based swap mechanisms.",
      reference: "Chapter 12 — Section 12.4"
    },
    {
      id: "q13",
      type: "multiple_choice",
      question: "A division of a hard drive may be referred to as a _______ .",
      options: [
        "directory",
        "partition",
        "process",
        "package"
      ],
      correctAnswer: 1,
      explanation: "A partition is a defined subdivision of a storage device. A physical disk may contain multiple partitions, each potentially containing its own filesystem, swap area, or other storage structure.",
      reference: "Chapter 12 — Section 12.6"
    },
    {
      id: "q14",
      type: "multiple_select",
      question: "Which of the following commands will display CPU information?\n\n(Choose two)",
      options: [
        "free",
        "arch",
        "df",
        "lscpu"
      ],
      correctAnswer: [1, 3],
      explanation: "The arch command displays the system's machine hardware architecture. The lscpu command displays more detailed CPU architecture information, including processor count, supported operating modes, and other processor characteristics.",
      reference: "Chapter 12 — Section 12.3"
    },
    {
      id: "q15",
      type: "multiple_choice",
      question: "What directory typically contains log files?",
      options: [
        "/etc",
        "/var/log",
        "/usr/bin",
        "/home"
      ],
      correctAnswer: 1,
      explanation: "The /var/log directory traditionally stores system and application log files. These logs can help administrators monitor system activity, diagnose errors, investigate authentication events, and troubleshoot services.",
      reference: "Chapter 13 — Section 13.4"
    },
    {
      id: "q16",
      type: "true_false",
      question: "The /var directory has files that change over time.",
      correctAnswer: true,
      explanation: "The /var directory contains variable data that changes during normal system operation. Examples include logs, caches, spool files, temporary state, and application data.",
      reference: "Chapter 13 — Section 13.6"
    },
    {
      id: "q17",
      type: "multiple_select",
      question: "Which of the following commands will allow you to view all processes on the system?\n\n(Choose two)",
      options: [
        "ps aux",
        "ps",
        "ps -ef",
        "ps -u root"
      ],
      correctAnswer: [0, 2],
      explanation: "The ps aux command uses BSD-style options to display processes across users and terminals. The ps -ef command uses UNIX-style options to select all processes and display a full listing. The other options shown do not ordinarily select every process.",
      reference: "Chapter 13 — Section 13.2.1"
    },
    {
      id: "q18",
      type: "multiple_choice",
      question: "Which directory is the root of the filesystem?",
      options: [
        "/root",
        "/home",
        "/",
        "/etc"
      ],
      correctAnswer: 2,
      explanation: "The forward slash / represents the root directory at the top of the filesystem hierarchy. The /root directory is normally the home directory of the root user and is not the root of the filesystem.",
      reference: "Chapter 13 — Section 13.6"
    },
    {
      id: "q19",
      type: "true_false",
      question: "Only servers have hostnames.",
      correctAnswer: false,
      explanation: "Hostnames are not restricted to servers. Desktop computers, laptops, virtual machines, network devices, and other systems can also have hostnames that identify them within a network or operating system environment.",
      reference: "Chapter 14 — Section 14.3"
    },
    {
      id: "q20",
      type: "multiple_select",
      question: "Which of the following are valid IPv4 addresses?\n\n(Choose two)",
      options: [
        "192.105.10.10.2",
        "192.301.25.25",
        "10.33.55.77",
        "192.105.10.10"
      ],
      correctAnswer: [2, 3],
      explanation: "A standard dotted-decimal IPv4 address contains four octets, each ranging from 0 through 255. Both 10.33.55.77 and 192.105.10.10 meet these requirements. The first option contains five octets, while the second contains an invalid octet value of 301.",
      reference: "Chapter 14 — Section 14.4"
    },
    {
      id: "q21",
      type: "multiple_choice",
      question: "Which of the following commands will allow you to log into a remote machine?",
      options: [
        "dig",
        "ping",
        "ssh",
        "netstat"
      ],
      correctAnswer: 2,
      explanation: "The ssh command establishes a Secure Shell connection to a remote machine, providing encrypted remote authentication and communication. The dig command performs DNS queries, ping tests network reachability, and netstat displays network-related information.",
      reference: "Chapter 14 — Section 14.6.9"
    },
    {
      id: "q22",
      type: "multiple_select",
      question: "Which files contain user account information?\n\n(Choose two)",
      options: [
        "/etc/passwd",
        "/etc/hosts",
        "/etc/shadow",
        "/etc/services"
      ],
      correctAnswer: [0, 2],
      explanation: "The /etc/passwd file stores basic local user account information, including usernames, UIDs, primary GIDs, home directories, and login shells. The /etc/shadow file stores password hashes and password aging information with more restrictive access permissions.",
      reference: "Chapter 15 — Section 15.3"
    },
    {
      id: "q23",
      type: "multiple_choice",
      question: "Which command will display the UID, GID and groups your current user belongs to?",
      options: [
        "who",
        "id",
        "whoami",
        "hostname"
      ],
      correctAnswer: 1,
      explanation: "The id command displays user and group identity information, including the UID, primary GID, and supplementary group memberships. Running id without specifying a username normally displays identity information for the current process.",
      reference: "Chapter 15 — Section 15.6"
    },
    {
      id: "q24",
      type: "true_false",
      question: "Each user belongs to at least one group.",
      correctAnswer: true,
      explanation: "A normal Linux user account has a primary group identified by its primary GID. Users may additionally belong to supplementary groups, which grant access to shared resources according to group permissions.",
      reference: "Chapter 15 — Section 15.5"
    },
    {
      id: "q25",
      type: "multiple_choice",
      question: "Which command will display the users that are currently logged in to the system?",
      options: [
        "last",
        "whoami",
        "who",
        "id"
      ],
      correctAnswer: 2,
      explanation: "The who command displays users recorded as currently logged in to the system. The last command displays historical login records, whoami displays the current effective username, and id displays user and group identity information.",
      reference: "Chapter 15 — Section 15.7"
    },
    {
      id: "q26",
      type: "multiple_choice",
      question: "Which command will display the groups that the root user belongs to?",
      options: [
        "who root",
        "id root",
        "last root",
        "groupmod root"
      ],
      correctAnswer: 1,
      explanation: "The id root command displays identity information for the root account, including its UID, primary GID, and group memberships. The groups root command can also display group memberships, but it is not included among these options.",
      reference: "Chapter 15 — Section 15.6"
    },
    {
      id: "q27",
      type: "multiple_choice",
      question: "UIDs 1-499 are usually reserved for what kind of users?",
      options: [
        "Log-in (human) users",
        "Are not used for user accounts, but for group accounts",
        "System accounts, such as server processes",
        "Remote log-in accounts"
      ],
      correctAnswer: 2,
      explanation: "Traditional Linux UID allocation conventions reserve lower numerical UIDs for operating system accounts and service processes. Many modern distributions reserve system account UIDs below 1000 instead. UID 0 is conventionally assigned to the root account.",
      reference: "Chapter 16 — Section 16.3.3"
    },
    {
      id: "q28",
      type: "multiple_choice",
      question: "Which of the following options for the useradd command allows root to specify the UID to be associated with the account?",
      options: [
        "-g",
        "-M",
        "-u",
        "-G"
      ],
      correctAnswer: 2,
      explanation: "The lowercase -u option allows an administrator to specify the numerical UID assigned to a newly created account. The -g option sets the primary group, -G sets supplementary groups, and -M prevents automatic home directory creation.",
      reference: "Chapter 16 — Section 16.3.3"
    },
    {
      id: "q29",
      type: "multiple_choice",
      question: "Which command can be used to determine a user's most recent log in?",
      options: [
        "history",
        "shell",
        "login",
        "last"
      ],
      correctAnswer: 3,
      explanation: "The last command displays recorded login history, normally listing recent login sessions first. Specifying a username filters the results to that account. The lastlog command may also provide last-login information on systems that support it, but it is not among these options.",
      reference: "Chapter 16 — Section 16.3.6"
    },
    {
      id: "q30",
      type: "multiple_choice",
      question: "Which of the following files contains encrypted user password information?",
      options: [
        "/etc/usr",
        "/etc/group",
        "/etc/passwd",
        "/etc/shadow"
      ],
      correctAnswer: 3,
      explanation: "The /etc/shadow file stores password hashes and password aging information. Although the exam refers to encrypted passwords, modern Linux systems generally store one-way password hashes rather than reversibly encrypted passwords.",
      reference: "Chapter 16 — Section 16.3.5.1"
    },
    {
      id: "q31",
      type: "multiple_choice",
      question: "Which of the following options for the useradd command allows you to use a different primary group then the default?",
      options: [
        "-u",
        "-U",
        "-g",
        "-G"
      ],
      correctAnswer: 2,
      explanation: "The lowercase -g option specifies an existing group to use as the new account's primary group. The uppercase -G option specifies supplementary groups. The -u option assigns a UID, while -U requests creation of a group with the same name as the user.",
      reference: "Chapter 16 — Section 16.3.3"
    },
    {
      id: "q32",
      type: "multiple_choice",
      question: "Which of the following commands can be used to modify a user?",
      options: [
        "adduser",
        "moduser",
        "usermod",
        "useradd"
      ],
      correctAnswer: 2,
      explanation: "The usermod command modifies an existing user account. It can change account properties such as the username, UID, primary group, supplementary groups, home directory, login shell, and password lock status.",
      reference: "Chapter 16 — Section 16.3.6"
    },
    {
      id: "q33",
      type: "multiple_select",
      question: "Which of the following are methods for setting permissions using the chmod command?\n\n(Choose two)",
      options: [
        "octal",
        "letter",
        "symbolic",
        "primary"
      ],
      correctAnswer: [0, 2],
      explanation: "The chmod command supports octal and symbolic permission notation. Octal notation uses numerical permission values, such as 755 or 644. Symbolic notation uses permission categories, operators, and permission characters, such as u+x, g-w, and o=rx.",
      reference: "Chapter 17 — Section 17.8"
    },
    {
      id: "q34",
      type: "true_false",
      question: "The chown command can be used to change the owner and group of a file.",
      correctAnswer: true,
      explanation: "The chown command can modify both user ownership and group ownership. The syntax chown user:group file changes both ownership values when executed with sufficient privileges.",
      reference: "Chapter 17 — Section 17.5"
    },
    {
      id: "q35",
      type: "multiple_choice",
      question: "The chmod command can be used on a file by:",
      options: [
        "A user that belongs to the files current group",
        "The file owner and root",
        "The file owner",
        "Only root"
      ],
      correctAnswer: 1,
      explanation: "The file owner and root can normally change the permission bits of a file using chmod. Membership in the file's group does not automatically authorize changing its permissions. More precisely, a process with the appropriate Linux capability can also perform this operation.",
      reference: "Chapter 17 — Section 17.8"
    },
    {
      id: "q36",
      type: "true_false",
      question: "The execute permission is never set on files by default.",
      correctAnswer: true,
      explanation: "The expected exam answer is True. Ordinary regular file creation commonly requests a base mode of 666 before applying the umask, so execute permissions are absent by default. Applications can explicitly request executable permission bits, meaning this is a description of normal default behavior rather than an absolute operating system restriction.",
      reference: "Chapter 17 — Section 17.9"
    },
    {
      id: "q37",
      type: "multiple_choice",
      question: "The sticky bit permission...",
      options: [
        "...sets the group ownership of any new file created in a directory.",
        "...prevents others from overwriting files they don't own in common directories.",
        "...changes the group ownership of existing files in a directory.",
        "...prevents others from removing files they don't own from a common directory."
      ],
      correctAnswer: 3,
      explanation: "The sticky bit restricts the deletion and renaming of files in shared writable directories. Normally, the file owner, directory owner, or a sufficiently privileged process can remove or rename affected files. The sticky bit does not prevent users from modifying file contents if they otherwise have write permission.",
      reference: "Chapter 18 — Section 18.4"
    },
    {
      id: "q38",
      type: "multiple_choice",
      question: "The setuid permission...",
      options: [
        "...reports the output of a script to the owner.",
        "...allows files in a directory to be manipulated as by the directory owner.",
        "...prevents the owner of a file from being changed.",
        "...allows a command to be run as the file owner."
      ],
      correctAnswer: 3,
      explanation: "Setuid allows a supported executable to run with the effective UID of its file owner. Its behavior is subject to operating system security restrictions, and Linux generally ignores setuid bits on interpreted scripts.",
      reference: "Chapter 18 — Section 18.2"
    },
    {
      id: "q39",
      type: "multiple_select",
      question: "The setgid permission...\n\n(Choose two)",
      options: [
        "...can only be set on files.",
        "...allows files created in a directory to be owned by the group that owns the directory.",
        "...prevents the group owner of a file from being changed.",
        "...allows a command to be run as the group owner of the file."
      ],
      correctAnswer: [1, 3],
      explanation: "Setgid on a directory causes newly created files to normally inherit the directory's group ownership. Setgid on a supported executable allows the program to run with the effective GID of the executable's group owner. The permission can therefore be applied to both files and directories.",
      reference: "Chapter 18 — Section 18.3.1"
    },
    {
      id: "q40",
      type: "multiple_select",
      question: "Which of the following ls commands, when executed, will only show information about the directory itself?\n\n(Choose two)",
      options: [
        "ld -a",
        "ls -ld",
        "ls -h",
        "ls -d"
      ],
      correctAnswer: [1, 3],
      explanation: "The -d option instructs ls to display directory entries themselves instead of listing their contents. The ls -d command displays the directory name, while ls -ld additionally displays detailed information such as permissions, ownership, size, and modification time.",
      reference: "Chapter 18 — Section 18.3.2"
    }
  ]
});