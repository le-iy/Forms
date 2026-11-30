window.PandoraQuizzes.register({
  id: "IT0035L-M7-CH15-EXAM",
  subject: "IT0035L",
  module: 7,
  assessmentGroup: "netacad-practice",
  title: "Chapter 15 Exam - Netacad",
  kind: "exam",
  version: 1,
  description: "Consolidated Chapter 15 exam containing 32 unique questions collected from nine exam attempts, covering Linux user accounts, group membership, UID and GID, password storage, password aging, root access, sudo privileges, user authentication, login records, system uptime, and the Unix Epoch.",
  createdAt: "2026-11-30T00:26:00+08:00",
  showOnHome: true,

  questions: [
    {
      id: "q1",
      type: "multiple_select",
      question: "Which files contain user account information?\n\n(Choose two)",
      options: [
        "/etc/shadow",
        "/etc/passwords",
        "/etc/group",
        "/etc/passwd"
      ],
      correctAnswer: [0, 3],
      explanation: "The /etc/passwd file stores basic user account information, including usernames, UIDs, primary GIDs, home directories, and login shells. The /etc/shadow file stores password hashes and password aging information. The /etc/group file primarily stores group information.",
      reference: "Module 7 — Chapter 15 — User Account Files"
    },
    {
      id: "q2",
      type: "multiple_choice",
      question: "To display the group(s) a user belongs to, use this command:",
      options: [
        "group",
        "id",
        "grep",
        "all",
        "whoami"
      ],
      correctAnswer: 1,
      explanation: "The id command displays a user's UID, GID, and group memberships. Without a username argument, it displays identity information for the current user. The groups command can also display group memberships, but it is not among the provided options.",
      reference: "Module 7 — Chapter 15 — User and Group Identification"
    },
    {
      id: "q3",
      type: "multiple_choice",
      question: "Which of the following commands will display the groups that the user bob belongs to?",
      options: [
        "all bob",
        "id bob",
        "group bob",
        "groups -a"
      ],
      correctAnswer: 1,
      explanation: "The id bob command displays identity information for the user bob, including the user's UID, primary GID, and supplementary group memberships.",
      reference: "Module 7 — Chapter 15 — Displaying User Group Memberships"
    },
    {
      id: "q4",
      type: "true_false",
      question: "Sudo privileges can be used to specify which user can use the sudo command to execute commands as other users.",
      correctAnswer: true,
      explanation: "Sudo privileges determine which users are authorized to execute commands as other users. These privileges can restrict the commands, target users, and hosts for which authorization is granted.",
      reference: "Module 7 — Chapter 15 — Sudo Privilege Configuration"
    },
    {
      id: "q5",
      type: "multiple_select",
      question: "Which of the following commands will display how long the system has been running since the last boot?\n\n(Choose two)",
      options: [
        "id",
        "uptime",
        "w",
        "who"
      ],
      correctAnswer: [1, 2],
      explanation: "The uptime command displays how long the system has been running, the number of logged-in users, and system load averages. The w command displays similar information in its first line, followed by information about currently logged-in users and their activities.",
      reference: "Module 7 — Chapter 15 — System Uptime and User Activity"
    },
    {
      id: "q6",
      type: "true_false",
      question: "Usernames cannot be the same as group names.",
      correctAnswer: false,
      explanation: "Linux usernames and group names exist in separate identity namespaces. A username can therefore have the same name as a group. Many Linux distributions create a user private group with the same name as the associated user account.",
      reference: "Module 7 — Chapter 15 — User and Group Names"
    },
    {
      id: "q7",
      type: "true_false",
      question: "The “Epoch” began on January 1, 1970.",
      correctAnswer: true,
      explanation: "The Unix Epoch began on January 1, 1970, at 00:00:00 UTC. Unix timestamps conventionally represent the number of seconds elapsed since this reference point, excluding leap seconds.",
      reference: "Module 7 — Chapter 15 — Unix Epoch"
    },
    {
      id: "q8",
      type: "true_false",
      question: "Sudo privileges allow users to execute commands as another user.",
      correctAnswer: true,
      explanation: "The sudo command allows an authorized user to execute commands under another user's identity. The default target user is typically root, but another target account can be specified using the -u option, subject to the applicable sudo policy.",
      reference: "Module 7 — Chapter 15 — Sudo Privileges"
    },
    {
      id: "q9",
      type: "multiple_choice",
      question: "The first line of this command displays how long the system has been running since being rebooted.",
      options: [
        "getent",
        "w",
        "su",
        "id",
        "who"
      ],
      correctAnswer: 1,
      explanation: "The first line of the w command's output normally displays the current time, system uptime, number of logged-in users, and system load averages. Subsequent lines display information about individual user sessions.",
      reference: "Module 7 — Chapter 15 — Monitoring Logged-in Users"
    },
    {
      id: "q10",
      type: "multiple_choice",
      question: "Which command can be used to view the /var/log/wtmp file entries?",
      options: [
        "getent",
        "getpasswd",
        "uptime",
        "uppasswd",
        "last"
      ],
      correctAnswer: 4,
      explanation: "The last command reads login history records from the /var/log/wtmp file by default on systems that maintain this file. It can display historical login sessions, logout times, session durations, and system reboot records.",
      reference: "Module 7 — Chapter 15 — Login History and wtmp"
    },
    {
      id: "q11",
      type: "multiple_choice",
      question: "The /etc/group file follows what structure?",
      options: [
        "user:group",
        "groups -a",
        "group:GID:user_list",
        "group_name:password_placehoder:GID:user_list"
      ],
      correctAnswer: 3,
      explanation: "Each entry in /etc/group contains four colon-separated fields: group name, password field, group ID, and a comma-separated list of supplementary group members. The password field commonly contains x. The spelling error in password_placehoder is preserved from the original exam option.",
      reference: "Module 7 — Chapter 15 — Group File Structure"
    },
    {
      id: "q12",
      type: "multiple_choice",
      question: "Which command would allow a user to execute commands as root?",
      options: [
        "who",
        "sudo",
        "about",
        "whoami",
        "grep"
      ],
      correctAnswer: 1,
      explanation: "The sudo command allows authorized users to execute commands as root or another specified user. Root is normally the default target account. The available commands and permissions depend on the configured sudo policy.",
      reference: "Module 7 — Chapter 15 — Executing Commands as Root"
    },
    {
      id: "q13",
      type: "multiple_choice",
      question: "Traditional UNIX systems allowed users to belong to how many groups?",
      options: [
        "65,000",
        "256",
        "1",
        "10,000",
        "16"
      ],
      correctAnswer: 4,
      explanation: "Traditional UNIX implementations commonly supported a limit of 16 supplementary group memberships. Modern Linux systems generally support substantially larger numbers of supplementary groups. The exact limits depend on the operating system and implementation.",
      reference: "Module 7 — Chapter 15 — Traditional UNIX Group Membership Limits"
    },
    {
      id: "q14",
      type: "multiple_choice",
      question: "The last command displays reboot records…",
      options: [
        "After restarting the system",
        "Never",
        "By default",
        "When issued with the -p switch",
        "Only when issued by the root user"
      ],
      correctAnswer: 2,
      explanation: "The last command normally includes reboot records when they are available in the wtmp login history file. The last reboot command can be used to display records associated specifically with the reboot pseudo-user.",
      reference: "Module 7 — Chapter 15 — Reboot and Login Records"
    },
    {
      id: "q15",
      type: "true_false",
      question: "The /etc/shadow file contains encrypted passwords.",
      correctAnswer: true,
      explanation: "The grading-confirmed answer is True. However, modern Linux systems normally store password hashes rather than reversibly encrypted passwords in /etc/shadow. Password hashes allow authentication without storing the original plaintext passwords.",
      reference: "Module 7 — Chapter 15 — Password Hash Storage"
    },
    {
      id: "q16",
      type: "multiple_choice",
      question: "Which user can view the /etc/shadow file?",
      options: [
        "No users",
        "Any member of the password group",
        "The root user",
        "All users"
      ],
      correctAnswer: 2,
      explanation: "The expected exam answer is the root user. Access to /etc/shadow is restricted because the file contains sensitive password hashes and account aging information. Depending on the Linux distribution and file permissions, specifically authorized groups or processes may also have read access.",
      reference: "Module 7 — Chapter 15 — Shadow File Permissions"
    },
    {
      id: "q17",
      type: "multiple_choice",
      question: "Which command will display the UID, GID and groups your current user belongs to?",
      options: [
        "Who",
        "about",
        "whoami",
        "id"
      ],
      correctAnswer: 3,
      explanation: "The id command displays the current user's user ID, group ID, and group memberships. The whoami command displays only the effective username rather than the complete identity information.",
      reference: "Module 7 — Chapter 15 — UID and GID Information"
    },
    {
      id: "q18",
      type: "multiple_choice",
      question: "The sudo command allows regular users to...",
      options: [
        "...execute any command as root, after providing the root password.",
        "...execute commands as another user.",
        "...run any command as root, after providing the sudo password.",
        "...run any commands as a system account without logging in."
      ],
      correctAnswer: 1,
      explanation: "The sudo command allows authorized regular users to execute permitted commands as another user. Sudo does not automatically allow every command, and it normally authenticates the invoking user using that user's own password rather than the root password.",
      reference: "Module 7 — Chapter 15 — Purpose of the sudo Command"
    },
    {
      id: "q19",
      type: "true_false",
      question: "In distributions that do not allow the root user to login directly or via the su command, the installation process automatically configures one user account to be able to use the sudo command to execute commands as if they were executed by the root user.",
      correctAnswer: true,
      explanation: "The expected exam answer describes distributions that disable direct root login and configure an initial administrative user with sudo privileges during installation. This allows system administration without directly logging in to the root account. Exact installation behavior depends on the distribution and installation settings.",
      reference: "Module 7 — Chapter 15 — Root Account Restrictions and Sudo"
    },
    {
      id: "q20",
      type: "true_false",
      question: "All Linux systems allow administrators to log in as root.",
      correctAnswer: false,
      explanation: "Some Linux distributions disable or restrict direct root login by default. Administrators may instead perform privileged operations through sudo or other authorized privilege escalation mechanisms. Root login availability depends on system configuration.",
      reference: "Module 7 — Chapter 15 — Administrative Login Restrictions"
    },
    {
      id: "q21",
      type: "true_false",
      question: "Each user belongs to at least one group.",
      correctAnswer: true,
      explanation: "Every conventional Linux user account is assigned a primary group ID. Users may also belong to supplementary groups that grant additional access permissions. The primary group ID is recorded in the user's /etc/passwd entry.",
      reference: "Module 7 — Chapter 15 — Primary and Supplementary Groups"
    },
    {
      id: "q22",
      type: "multiple_choice",
      question: "Which command is used to display only the user’s primary group?",
      options: [
        "who",
        "about",
        "id -g",
        "whoami",
        "man"
      ],
      correctAnswer: 2,
      explanation: "The id -g command displays the effective group ID numerically. In a normal login session, this usually corresponds to the user's primary group. The id -gn command displays the effective group name, while id -rg displays the real group ID.",
      reference: "Module 7 — Chapter 15 — Displaying the Primary Group"
    },
    {
      id: "q23",
      type: "multiple_choice",
      question: "What is the default user for the su command?",
      options: [
        "The most recently created user",
        "The root user",
        "Any member of the password group",
        "All users"
      ],
      correctAnswer: 1,
      explanation: "When the su command is executed without specifying a target username, it defaults to the root user. Authentication and authorization are required according to the system's configuration.",
      reference: "Module 7 — Chapter 15 — Switching User Accounts"
    },
    {
      id: "q24",
      type: "multiple_choice",
      question: "Which command will display the groups that the root user belongs to?",
      options: [
        "all -t",
        "group -r",
        "all",
        "id root",
        "groups -a"
      ],
      correctAnswer: 3,
      explanation: "The id root command displays identity information for the root account, including its UID, primary group ID, and supplementary group memberships. The root user's UID is conventionally 0.",
      reference: "Module 7 — Chapter 15 — Root User Group Membership"
    },
    {
      id: "q25",
      type: "true_false",
      question: "A value of 0 in the “minimum” password aging field means the user cannot change their password.",
      correctAnswer: false,
      explanation: "The minimum password aging field specifies the minimum number of days that must pass before a user can change their password again. A value of 0 means there is no minimum waiting period, allowing the user to change their password at any time, subject to other applicable policies.",
      reference: "Module 7 — Chapter 15 — Minimum Password Age"
    },
    {
      id: "q26",
      type: "true_false",
      question: "When using the sudo command to execute a command as the root user, the command prompts for the user's own password, not that of the root user.",
      correctAnswer: true,
      explanation: "By default, sudo authenticates the invoking user using that user's own password rather than the root password. Authentication may be cached, disabled for authorized commands, or configured differently through the sudo policy.",
      reference: "Module 7 — Chapter 15 — Sudo Authentication"
    },
    {
      id: "q27",
      type: "multiple_choice",
      question: "A user can belong to...",
      options: [
        "Only groups with a GID over 500",
        "At least 16 groups",
        "Only one group",
        "Only five groups"
      ],
      correctAnswer: 1,
      explanation: "Linux supports membership in multiple groups, including a primary group and supplementary groups. Traditional systems commonly supported 16 supplementary groups, while modern Linux systems generally support substantially more. Group membership is not restricted to groups with a GID above 500.",
      reference: "Module 7 — Chapter 15 — Multiple Group Memberships"
    },
    {
      id: "q28",
      type: "true_false",
      question: "The /etc/shadow file contains plain-text passwords.",
      correctAnswer: false,
      explanation: "The /etc/shadow file normally stores password hashes rather than plaintext passwords. It may also contain special markers for locked accounts or accounts without a usable password, together with password aging information.",
      reference: "Module 7 — Chapter 15 — Secure Password Storage"
    },
    {
      id: "q29",
      type: "multiple_choice",
      question: "Which command will display the users that are currently logged in to the system?",
      options: [
        "whoami",
        "id",
        "who",
        "about"
      ],
      correctAnswer: 2,
      explanation: "The who command displays information about currently logged-in user sessions, commonly including usernames, terminal identifiers, and login times. The whoami command instead displays the effective username of the current process.",
      reference: "Module 7 — Chapter 15 — Currently Logged-in Users"
    },
    {
      id: "q30",
      type: "multiple_choice",
      question: "Which command can be used to view the /etc/passwd file entries?",
      options: [
        "uptime",
        "uppasswd",
        "getent",
        "getpasswd"
      ],
      correctAnswer: 2,
      explanation: "The getent command retrieves entries from databases configured through the Name Service Switch. The complete command getent passwd displays user account database entries. Depending on the system configuration, these entries may come from /etc/passwd or other configured identity sources.",
      reference: "Module 7 — Chapter 15 — Retrieving User Account Entries"
    },
    {
      id: "q31",
      type: "multiple_choice",
      question: "What would an account with the UID 376 typically be used for?",
      options: [
        "Root user access.",
        "New users with full privileges.",
        "White hat hackers.",
        "Temporary employees.",
        "System service access."
      ],
      correctAnswer: 4,
      explanation: "The grading-confirmed answer is system service access. Many Linux distributions reserve lower UID ranges for system accounts and service accounts. UID 376 falls within a commonly reserved system-account range, although exact UID allocation policies vary by distribution and configuration. The root account is conventionally assigned UID 0.",
      reference: "Module 7 — Chapter 15 — System and Service Account UIDs"
    },
    {
      id: "q32",
      type: "true_false",
      question: "A GID is associated with a group name.",
      correctAnswer: true,
      explanation: "A GID, or Group Identifier, is a numerical identifier associated with a Linux group. Group names provide human-readable identifiers, while the operating system uses numerical GIDs when evaluating group membership and file access permissions.",
      reference: "Module 7 — Chapter 15 — Group Identifiers"
    }
  ]
});