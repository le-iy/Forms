window.PandoraQuizzes.register({
  id: "IT0035L-M8-CH17-EXAM",
  subject: "IT0035L",
  module: 8,
  assessmentGroup: "netacad-practice",
  title: "Chapter 17 Exam - Netacad",
  kind: "exam",
  version: 1,
  description: "Consolidated Chapter 17 exam containing 19 unique questions collected from five exam attempts, covering Linux file ownership, group ownership, file and directory permissions, octal notation, symbolic notation, chmod, chown, chgrp, default permissions, and file listing commands.",
  createdAt: "2026-11-30T00:50:20+08:00",
  showOnHome: true,

  questions: [
    {
      id: "q1",
      type: "multiple_choice",
      question: "Which of the following commands sets the other permissions on a file to r-x?",
      options: [
        "chmod 777 file",
        "chmod 776 file",
        "chmod 774 file",
        "chmod 775 file"
      ],
      correctAnswer: 3,
      explanation: "In octal permission notation, read has a value of 4, write has a value of 2, and execute has a value of 1. The value 5 represents read and execute permissions (r-x). The chmod 775 file command assigns rwx to the owner, rwx to the group, and r-x to others.",
      reference: "Module 8 — Chapter 17 — Octal Permission Notation"
    },
    {
      id: "q2",
      type: "true_false",
      question: "Only one set (user, group, other) of permission can be changed at once using the symbolic method.",
      correctAnswer: false,
      explanation: "Symbolic permission notation allows multiple permission categories to be modified in a single command. For example, chmod ug+rw file adds read and write permissions to both the owner and group. Multiple symbolic operations can also be separated by commas, such as chmod u+x,g-w,o=r file.",
      reference: "Module 8 — Chapter 17 — Symbolic Permission Notation"
    },
    {
      id: "q3",
      type: "multiple_select",
      question: "Which of the following are methods for setting permissions using the chmod command?\n\n(Choose two)",
      options: [
        "octal",
        "letter",
        "symbolic",
        "primary"
      ],
      correctAnswer: [0, 2],
      explanation: "The chmod command supports two commonly taught methods of modifying permissions: octal notation and symbolic notation. Octal notation uses numerical permission values, such as 755 or 644. Symbolic notation uses permission categories and operators, such as u+x, g-w, and o=rx.",
      reference: "Module 8 — Chapter 17 — Methods of Changing Permissions"
    },
    {
      id: "q4",
      type: "true_false",
      question: "The user sysadmin will be able to read a file because they own it.",
      correctAnswer: false,
      explanation: "File ownership does not automatically grant read permission. The owner must have the read permission enabled in the owner permission set to read the file through ordinary permission checks. However, the owner can normally modify the file's permissions to grant themselves read access.",
      reference: "Module 8 — Chapter 17 — File Ownership and Read Permissions"
    },
    {
      id: "q5",
      type: "true_false",
      question: "The user sysadmin will be able to change the permissions of a file because they own it.",
      correctAnswer: true,
      explanation: "The owner of a file is normally authorized to modify that file's permission bits using chmod. Root or a process with the appropriate administrative capability can also change file permissions. Additional filesystem restrictions, such as immutable attributes or read-only mounts, may prevent changes.",
      reference: "Module 8 — Chapter 17 — Authority to Change File Permissions"
    },
    {
      id: "q6",
      type: "multiple_choice",
      question: "Which of the following permissions would allow all users to add, view, and delete files in a directory?",
      options: [
        "777",
        "775",
        "750",
        "666"
      ],
      correctAnswer: 0,
      explanation: "The permission mode 777 grants read, write, and execute permissions to the owner, group, and others. On a directory, read permits listing names, write permits modifying directory entries, and execute permits directory traversal. Together, these permissions allow users to list, create, and delete directory entries, subject to additional restrictions. This mode does not automatically grant permission to read the contents of every file inside the directory.",
      reference: "Module 8 — Chapter 17 — Directory Permissions"
    },
    {
      id: "q7",
      type: "true_false",
      question: "A user cannot delete a file if they do not own it.",
      correctAnswer: false,
      explanation: "Deleting a file normally depends on write and execute permissions on its parent directory rather than ownership of the file itself. A user with sufficient directory permissions may delete a file owned by another user. Additional restrictions, such as the sticky bit or immutable file attributes, can prevent deletion.",
      reference: "Module 8 — Chapter 17 — File Deletion and Directory Permissions"
    },
    {
      id: "q8",
      type: "multiple_choice",
      question: "The chmod command can be used on a file by:",
      options: [
        "A user that belongs to the files current group",
        "The file owner and root",
        "The file owner",
        "Only root"
      ],
      correctAnswer: 1,
      explanation: "The file owner and root can normally use chmod to change a file's permission bits. Membership in the file's group does not automatically grant permission to modify its permission bits. More precisely, a process with the appropriate Linux capability can also perform this operation.",
      reference: "Module 8 — Chapter 17 — chmod Authorization"
    },
    {
      id: "q9",
      type: "multiple_select",
      question: "Which of the following chown commands will change the myFile user ownership to the user sam and the group ownership to administrators?\n\n(Choose two)",
      options: [
        "chown sam.administrators myFile",
        "chown sam administrators myFile",
        "chown sam+administrators myFile",
        "chown sam:administrators myFile"
      ],
      correctAnswer: [0, 3],
      explanation: "The chown command supports the owner:group format for changing user and group ownership together. The legacy owner.group syntax is also accepted by GNU chown in applicable cases. Therefore, both chown sam:administrators myFile and chown sam.administrators myFile are grading-confirmed answers. The colon syntax is preferred because it avoids ambiguity with usernames containing periods.",
      reference: "Module 8 — Chapter 17 — Changing User and Group Ownership"
    },
    {
      id: "q10",
      type: "true_false",
      question: "The chown command permits changing group ownership done by root only.",
      correctAnswer: false,
      explanation: "Changing group ownership is not exclusively restricted to root. A file owner can normally change the file's group ownership to a group of which they are a member. Root or a process with the appropriate capability can assign group ownership more broadly. The chown :group file syntax can change only the group owner.",
      reference: "Module 8 — Chapter 17 — Group Ownership Authorization"
    },
    {
      id: "q11",
      type: "multiple_choice",
      question: "Which of the following commands set the other permissions on a file to r-x?",
      options: [
        "chmod o=r+x file",
        "chmod o+rx file",
        "chmod o-r-w file",
        "chmod o=rx file"
      ],
      correctAnswer: 3,
      explanation: "The symbolic command chmod o=rx file sets the other permission category to exactly read and execute permissions, removing write permission if it was previously enabled. The plus operator adds permissions without removing existing ones, while the equals operator assigns the specified permission set.",
      reference: "Module 8 — Chapter 17 — Assigning Symbolic Permissions"
    },
    {
      id: "q12",
      type: "multiple_choice",
      question: "Octal notation uses the following values for the permissions granted:",
      options: [
        "r = 4, w = 2, x = 1",
        "r = 4, w = 2, x = 0",
        "r = 3, w = 2, x = 1",
        "r = 7, w = 5, x = 0"
      ],
      correctAnswer: 0,
      explanation: "Linux octal permission notation assigns numerical values of 4 to read, 2 to write, and 1 to execute. These values are added to represent combinations of permissions. For example, 7 represents rwx, 6 represents rw-, 5 represents r-x, and 0 represents no permissions.",
      reference: "Module 8 — Chapter 17 — Octal Permission Values"
    },
    {
      id: "q13",
      type: "multiple_choice",
      question: "The chgrp command can be used on a file by:",
      options: [
        "Only root",
        "The file owner and root",
        "Only the file owner",
        "A user that belongs to the files current group"
      ],
      correctAnswer: 1,
      explanation: "The chgrp command changes the group ownership of a file. The file owner can normally assign the file to a group of which they are a member. Root or a process with the appropriate capability can change group ownership without that ordinary membership restriction.",
      reference: "Module 8 — Chapter 17 — Changing Group Ownership Using chgrp"
    },
    {
      id: "q14",
      type: "multiple_choice",
      question: "The chown command can be used to change the user owner on a file by:",
      options: [
        "The file owner and root",
        "A user that belongs to the files current group",
        "The file owner",
        "Only root"
      ],
      correctAnswer: 3,
      explanation: "Under normal Linux permission rules, changing a file's user owner to another account requires administrative privileges. An ordinary file owner cannot generally transfer user ownership to another user. More precisely, a process possessing the CAP_CHOWN capability can perform this operation, so root is the expected introductory exam answer.",
      reference: "Module 8 — Chapter 17 — User Ownership Authorization"
    },
    {
      id: "q15",
      type: "true_false",
      question: "The execute permission is never set on files by default.",
      correctAnswer: true,
      explanation: "The expected exam answer is True. Ordinary regular file creation commonly begins with a requested permission mode of 666, which excludes execute permissions before the umask is applied. Applications can explicitly request executable permission bits when creating files, so the statement describes normal default file creation rather than an absolute operating system restriction.",
      reference: "Module 8 — Chapter 17 — Default File Permissions"
    },
    {
      id: "q16",
      type: "multiple_choice",
      question: "Which of the following commands will list hidden files as well as their ownership?",
      options: [
        "ls -la",
        "ls -a",
        "ls -z",
        "ls -l"
      ],
      correctAnswer: 0,
      explanation: "The ls -la command combines the long listing option (-l) with the all-files option (-a). The -l option displays detailed information, including permissions, user ownership, group ownership, file size, and modification time. The -a option includes hidden entries whose names begin with a period.",
      reference: "Module 8 — Chapter 17 — Viewing File Ownership and Hidden Files"
    },
    {
      id: "q17",
      type: "true_false",
      question: "The chown command can be used to change the owner and group of a file.",
      correctAnswer: true,
      explanation: "The chown command can modify both the user owner and group owner of a file. The syntax chown user:group file assigns both ownership values when executed with sufficient privileges. The command can also modify only the user owner or only the group owner.",
      reference: "Module 8 — Chapter 17 — File Ownership Modification"
    },
    {
      id: "q18",
      type: "multiple_select",
      question: "The execute permission on a directory allows you to:\n\n(Choose three)",
      options: [
        "Along with write permission to successfully delete the directory",
        "Change to that directory or use it as part of a path",
        "Along with read permission to successfully perform ls -l",
        "Along with write permission to successfully create new files"
      ],
      correctAnswer: [1, 2, 3],
      explanation: "Execute permission on a directory permits traversal and access to its entries by name. It allows users to change into the directory or use it as part of a path. Combined with read permission, it allows detailed directory listings. Combined with write permission, it permits creating directory entries. Deleting the directory itself depends primarily on permissions on its parent directory, not solely on permissions assigned to the directory being deleted.",
      reference: "Module 8 — Chapter 17 — Directory Execute Permissions"
    },
    {
      id: "q19",
      type: "true_false",
      question: "The user owner of a file will always have the same or higher permissions as \"other\".",
      correctAnswer: false,
      explanation: "Linux owner, group, and other permission sets are independently configurable. The owner does not necessarily have equal or greater permissions than other users. For example, permission mode 407 assigns read-only permission to the owner, no permissions to the group, and full permissions to others. Ordinary Linux permission checks select the applicable permission category rather than combining all categories.",
      reference: "Module 8 — Chapter 17 — Independent Permission Categories"
    }
  ]
});