window.PandoraQuizzes.register({
  id: "IT0035L-M7-CH16-EXAM",
  subject: "IT0035L",
  module: 7,
  assessmentGroup: "netacad-practice",
  title: "Chapter 16 Exam - Netacad",
  kind: "exam",
  version: 1,
  description: "Consolidated Chapter 16 exam containing 32 unique questions collected from nine exam attempts, covering Linux user and group administration, account creation, account modification, account deletion, UID and GID allocation, User Private Groups, password management, account locking, supplementary groups, and default user configuration.",
  createdAt: "2026-11-30T00:38:15+08:00",
  showOnHome: true,

  questions: [
    {
      id: "q1",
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
      reference: "Module 7 — Chapter 16 — Section 16.3.6"
    },
    {
      id: "q2",
      type: "true_false",
      question: "For non-root users, the passwd command can only be used to change the password of the user running the command.",
      correctAnswer: true,
      explanation: "An ordinary non-root user can normally use passwd to change only their own password. Changing another user's password requires administrative privileges. An authorized user may obtain such privileges through sudo.",
      reference: "Module 7 — Chapter 16 — Section 16.3.5.1"
    },
    {
      id: "q3",
      type: "multiple_choice",
      question: "Which command can be used to determine a user's most recent log in?",
      options: [
        "history",
        "shell",
        "login",
        "last"
      ],
      correctAnswer: 3,
      explanation: "The last command displays historical login records, traditionally obtained from /var/log/wtmp. Specifying a username, such as last bob, filters the output to that user's recorded login sessions. The most recent records normally appear first.",
      reference: "Module 7 — Chapter 16 — Section 16.3.6"
    },
    {
      id: "q4",
      type: "multiple_choice",
      question: "Which of the following files contains encrypted user password information?",
      options: [
        "/etc/usr",
        "/etc/group",
        "/etc/passwd",
        "/etc/shadow"
      ],
      correctAnswer: 3,
      explanation: "The /etc/shadow file stores user password hashes and password aging information. Although the exam refers to encrypted passwords, modern Linux password storage generally uses one-way password hashing rather than reversible encryption.",
      reference: "Module 7 — Chapter 16 — Section 16.3.5.1"
    },
    {
      id: "q5",
      type: "multiple_choice",
      question: "Which of the following commands, run as root, will prevent the user bob from logging in?",
      options: [
        "usermod -d bob",
        "usermod -D bob",
        "usermod -L bob",
        "usermod -l bob"
      ],
      correctAnswer: 2,
      explanation: "The usermod -L bob command locks bob's password by modifying the password hash field. This prevents normal password-based authentication. However, locking a password does not necessarily disable alternative authentication methods, such as SSH public keys. Additional account restrictions may be required to prevent every form of login.",
      reference: "Module 7 — Chapter 16 — Section 16.3.6"
    },
    {
      id: "q6",
      type: "multiple_choice",
      question: "The usermod command can be used to unlock a users account with the following option.",
      options: [
        "-U",
        "-u",
        "-s",
        "-f"
      ],
      correctAnswer: 0,
      explanation: "The uppercase -U option unlocks a user's password by reversing the password lock applied through usermod -L. The lowercase -u option changes the UID, -s changes the login shell, and -f changes the account inactivity setting.",
      reference: "Module 7 — Chapter 16 — Section 16.3.6"
    },
    {
      id: "q7",
      type: "true_false",
      question: "For root users, the passwd command can only be used to change the password of the user running the command.",
      correctAnswer: false,
      explanation: "The root user can use passwd to change passwords for other user accounts. For example, passwd bob changes bob's password when executed with sufficient administrative privileges. Root is not limited to changing its own password.",
      reference: "Module 7 — Chapter 16 — Section 16.3.5.1"
    },
    {
      id: "q8",
      type: "true_false",
      question: "The groupmod command can be used to change a group name.",
      correctAnswer: true,
      explanation: "The groupmod command modifies existing group accounts. Its -n option changes a group's name. For example, groupmod -n newgroup oldgroup renames oldgroup to newgroup.",
      reference: "Module 7 — Chapter 16 — Section 16.2.2"
    },
    {
      id: "q9",
      type: "true_false",
      question: "The /etc/passwd file contains encrypted user password information. True or False?",
      correctAnswer: false,
      explanation: "On modern shadow-password Linux systems, /etc/passwd stores basic account information, while password hashes are stored separately in /etc/shadow. The password field in /etc/passwd commonly contains x to indicate that the password information is stored in the shadow file. Historically, password hashes could be stored directly in /etc/passwd.",
      reference: "Module 7 — Chapter 16 — Section 16.3"
    },
    {
      id: "q10",
      type: "multiple_choice",
      question: "Which of the following commands, run as root, will prevent the user jane from logging in?",
      options: [
        "usermod -d jane",
        "usermod -L jane",
        "usermod -D jane",
        "usermod -l jane"
      ],
      correctAnswer: 1,
      explanation: "The usermod -L jane command locks jane's password, preventing password-based authentication. The -d option modifies the home directory, while the lowercase -l option changes the username. Password locking alone does not necessarily prevent authentication through other mechanisms.",
      reference: "Module 7 — Chapter 16 — Section 16.3.6"
    },
    {
      id: "q11",
      type: "multiple_choice",
      question: "Which of the following options for the useradd command allows root to specify the UID to be associated with the account?",
      options: [
        "-g",
        "-M",
        "-u",
        "-G"
      ],
      correctAnswer: 2,
      explanation: "The useradd -u option assigns a specific numerical user ID to a newly created account. The -g option specifies the primary group, -G specifies supplementary groups, and -M prevents automatic home directory creation.",
      reference: "Module 7 — Chapter 16 — Section 16.3.3"
    },
    {
      id: "q12",
      type: "multiple_choice",
      question: "Which of the following files does the groupadd command use to determine the new GID when a GID isn't specified?",
      options: [
        "/etc/group",
        "/etc/usr",
        "/etc/shadow",
        "/etc/passwd"
      ],
      correctAnswer: 0,
      explanation: "The groupadd command examines existing group entries to determine available group IDs. The /etc/group file contains local group definitions and their associated GIDs. Automatic GID allocation also depends on configured GID ranges, commonly defined in /etc/login.defs.",
      reference: "Module 7 — Chapter 16 — Automatic GID Allocation"
    },
    {
      id: "q13",
      type: "multiple_choice",
      question: "Which of the following options for the useradd command allows you to use a different primary group then the default?",
      options: [
        "-u",
        "-U",
        "-g",
        "-G"
      ],
      correctAnswer: 2,
      explanation: "The lowercase -g option specifies an existing group to serve as the new user's primary group. The uppercase -G option specifies supplementary groups, -u assigns a UID, and -U requests creation of a group with the same name as the user.",
      reference: "Module 7 — Chapter 16 — User Creation and Primary Groups"
    },
    {
      id: "q14",
      type: "true_false",
      question: "On a system that uses UPG, the UID must not be the same as the GID..",
      correctAnswer: false,
      explanation: "UPG stands for User Private Group. Under this model, a user normally receives a private group with the same name as the user account. The UID and GID belong to separate identifier namespaces and can have identical numerical values. They are not required to be different.",
      reference: "Module 7 — Chapter 16 — User Private Groups"
    },
    {
      id: "q15",
      type: "true_false",
      question: "The groupmod command cannot be used to change a group GID.",
      correctAnswer: false,
      explanation: "The groupmod command can change an existing group's numerical GID using the -g option. Therefore, the statement that groupmod cannot change a GID is false. Administrators may also need to update group ownership on affected files.",
      reference: "Module 7 — Chapter 16 — Section 16.2.2"
    },
    {
      id: "q16",
      type: "true_false",
      question: "The groupdel command can be used to delete primary groups.",
      correctAnswer: false,
      explanation: "Under normal operation, groupdel refuses to delete a group while that group is the primary group of an existing user. The administrator must first remove or modify the affected user accounts. Some implementations provide force options, but the grading-confirmed answer reflects normal group deletion behavior.",
      reference: "Module 7 — Chapter 16 — Group Deletion Restrictions"
    },
    {
      id: "q17",
      type: "multiple_choice",
      question: "Which of the following options for the useradd command allows root to specify supplementary groups the user will be a member of?",
      options: [
        "-G",
        "-g",
        "-U",
        "-u"
      ],
      correctAnswer: 0,
      explanation: "The uppercase -G option specifies a comma-separated list of supplementary groups when creating a user. The lowercase -g option specifies the primary group instead. The distinction between uppercase and lowercase options is important.",
      reference: "Module 7 — Chapter 16 — Creating Users with Supplementary Groups"
    },
    {
      id: "q18",
      type: "true_false",
      question: "On a system that does not use UPG, the useradd command will also create a user group. For example, user bob, group bob.",
      correctAnswer: false,
      explanation: "Automatically creating a private group with the same name as a user is characteristic of the User Private Group model. On systems that do not use UPG, newly created users normally receive an existing or configured default primary group instead. Explicit useradd options can alter this behavior.",
      reference: "Module 7 — Chapter 16 — User Private Group Configuration"
    },
    {
      id: "q19",
      type: "true_false",
      question: "The groupmod command can be used to add users to a group.",
      correctAnswer: false,
      explanation: "The grading-confirmed answer is False. Traditional groupmod implementations primarily modify group names and GIDs. Group membership is traditionally managed using commands such as usermod -aG or gpasswd -a. Some newer shadow-utils implementations also provide groupmod membership options, so the original exam answer is preserved for curriculum compatibility.",
      reference: "Module 7 — Chapter 16 — Group Membership Administration"
    },
    {
      id: "q20",
      type: "multiple_choice",
      question: "Which of the following options for the useradd command allows you to use a different login shell than the default?",
      options: [
        "-g",
        "-U",
        "-u",
        "-s"
      ],
      correctAnswer: 3,
      explanation: "The useradd -s option specifies the login shell for a newly created user. For example, useradd -s /bin/bash bob assigns Bash as bob's login shell. The configured login shell is recorded in the user's account entry.",
      reference: "Module 7 — Chapter 16 — User Login Shell Configuration"
    },
    {
      id: "q21",
      type: "multiple_choice",
      question: "Which option for the usermod command can be used to specify a user's primary group ID?",
      options: [
        "-s",
        "-S",
        "-g",
        "-G"
      ],
      correctAnswer: 2,
      explanation: "The lowercase -g option modifies an existing user's primary group. The uppercase -G option modifies the supplementary group list, while -s changes the login shell.",
      reference: "Module 7 — Chapter 16 — Section 16.3.6"
    },
    {
      id: "q22",
      type: "multiple_choice",
      question: "Which of the following commands can be used to modify a user?",
      options: [
        "adduser",
        "moduser",
        "usermod",
        "useradd"
      ],
      correctAnswer: 2,
      explanation: "The usermod command modifies existing user accounts. It can change account properties such as usernames, UIDs, group memberships, home directories, login shells, and password lock status. The useradd and adduser commands are primarily associated with creating accounts. The correct answer was verified in earlier successful attempts, despite an incorrect adduser selection in Attempt 8.",
      reference: "Module 7 — Chapter 16 — Section 16.3.6"
    },
    {
      id: "q23",
      type: "multiple_choice",
      question: "Which of the following commands can be used to modify a group?",
      options: [
        "modgroup",
        "groupadd",
        "addgroup",
        "groupmod"
      ],
      correctAnswer: 3,
      explanation: "The groupmod command modifies an existing group account, including its name and numerical group ID. The groupadd command creates a new group, while groupdel removes an existing group.",
      reference: "Module 7 — Chapter 16 — Section 16.2.2"
    },
    {
      id: "q24",
      type: "multiple_choice",
      question: "Which of the following files contains user IDs?",
      options: [
        "/etc/shadow",
        "/etc/passwd",
        "/etc/usr",
        "/etc/group"
      ],
      correctAnswer: 1,
      explanation: "The /etc/passwd file contains local user account entries. Each entry includes the username, password placeholder, numerical UID, primary GID, account description, home directory, and login shell.",
      reference: "Module 7 — Chapter 16 — Section 16.3"
    },
    {
      id: "q25",
      type: "multiple_choice",
      question: "GIDs under 500 (or 1000) are usually reserved for what kind of groups?",
      options: [
        "Are not used for groups, but for user accounts",
        "System use",
        "User private groups (UPG)",
        "Administrators"
      ],
      correctAnswer: 1,
      explanation: "Lower GID ranges are commonly reserved for system groups associated with operating system components and services. Traditional distributions often reserved GIDs below 500, while many modern distributions use a threshold of 1000. The actual allocation ranges depend on distribution configuration.",
      reference: "Module 7 — Chapter 16 — Reserved System Group IDs"
    },
    {
      id: "q26",
      type: "multiple_choice",
      question: "Which of the following files contains group IDs?",
      options: [
        "/etc/passwd",
        "/etc/shadow",
        "/etc/group",
        "/etc/usr"
      ],
      correctAnswer: 2,
      explanation: "The /etc/group file stores local group definitions, including group names, password fields, numerical GIDs, and supplementary group members. Although /etc/passwd also records each user's primary GID, /etc/group is the grading-confirmed answer because it is the dedicated group account file.",
      reference: "Module 7 — Chapter 16 — Group Account Information"
    },
    {
      id: "q27",
      type: "multiple_choice",
      question: "If a user is deleted, the files and directories that the user owned...",
      options: [
        "...will have no user owner.",
        "...will show a UID as the owner, but not user name.",
        "...will have no UID owner.",
        "...are deleted as well."
      ],
      correctAnswer: 1,
      explanation: "Linux filesystems store ownership using numerical UIDs and GIDs rather than usernames and group names. If a user account is removed but its files remain, the files retain their numerical UID. When that UID no longer resolves to an existing username, commands such as ls -l normally display the numerical UID instead. Reusing that UID can cause a new account to inherit ownership of the remaining files.",
      reference: "Module 7 — Chapter 16 — File Ownership After User Deletion"
    },
    {
      id: "q28",
      type: "multiple_choice",
      question: "Which of the following commands will add the group extra to the user bob's secondary groups in addition to bob's current secondary groups?",
      options: [
        "usermod -G extra bob",
        "usermod -a extra bob",
        "usermod -aG extra bob",
        "usermod -ag bob extra"
      ],
      correctAnswer: 2,
      explanation: "The usermod -aG extra bob command appends extra to bob's existing supplementary group memberships. The -a option means append and must be used with -G for this purpose. Using -G without -a replaces the supplementary group list and may remove existing memberships.",
      reference: "Module 7 — Chapter 16 — Section 16.3.6"
    },
    {
      id: "q29",
      type: "multiple_choice",
      question: "The userdel -r command will...",
      options: [
        "...automatically delete a user and the user's home directory and mail spool and their contents.",
        "...automatically delete a user and all the files owned by that user.",
        "...will prompt before deleting each file owned by a user.",
        "...delete the user account, but leave the user's files by default."
      ],
      correctAnswer: 0,
      explanation: "The userdel -r command removes a user account together with the user's home directory and mail spool, including their contents. It does not automatically locate and remove every file owned by that user elsewhere on the filesystem. Additional administrative cleanup may be required.",
      reference: "Module 7 — Chapter 16 — Removing User Accounts"
    },
    {
      id: "q30",
      type: "multiple_choice",
      question: "Which command allows you to view or change some of the default values used by the useradd command?",
      options: [
        "useradd -r",
        "modvalue",
        "useradd -f",
        "useradd -D"
      ],
      correctAnswer: 3,
      explanation: "The useradd -D command displays default settings used during account creation. When combined with supported configuration options, it can modify certain defaults, including the default group, home directory base, login shell, account expiration, and inactivity period. These settings are commonly stored in /etc/default/useradd.",
      reference: "Module 7 — Chapter 16 — Default User Account Settings"
    },
    {
      id: "q31",
      type: "multiple_choice",
      question: "UIDs 1-499 are usually reserved for what kind of users?",
      options: [
        "Log-in (human) users",
        "Are not used for user accounts, but for group accounts",
        "System accounts, such as server processes",
        "Remote log-in accounts"
      ],
      correctAnswer: 2,
      explanation: "Traditional Linux UID allocation conventions reserve lower numerical user IDs for operating system accounts and service processes. UIDs 1 through 499 commonly belong to system accounts under this convention. Many modern distributions reserve a larger range below 1000. UID 0 is conventionally assigned to the root account.",
      reference: "Module 7 — Chapter 16 — Section 16.3.3"
    },
    {
      id: "q32",
      type: "true_false",
      question: "The groupmod command can be used to change a group GID.",
      correctAnswer: true,
      explanation: "The groupmod command supports the -g option for changing an existing group's numerical GID. For example, groupmod -g 1500 developers assigns GID 1500 to the developers group, subject to validation and availability. This is the positive-worded variant of the question stating that groupmod cannot change a GID.",
      reference: "Module 7 — Chapter 16 — Section 16.2.2"
    }
  ]
});