window.PandoraQuizzes.register({
  id: "IT0035L-M8-CH18-EXAM",
  subject: "IT0035L",
  module: 8,
  assessmentGroup: "netacad-practice",
  title: "Chapter 18 Exam - Netacad",
  kind: "exam",
  version: 1,
  description: "Consolidated Chapter 18 exam containing 17 unique questions collected from four exam attempts, covering Linux special permissions, sticky bit, setuid, setgid, hard links, symbolic links, temporary directories, filesystem restrictions, and directory listing commands.",
  createdAt: "2026-11-30T00:56:44+08:00",
  showOnHome: true,

  questions: [
    {
      id: "q1",
      type: "multiple_choice",
      question: "The sticky bit permission...",
      options: [
        "...sets the group ownership of any new file created in a directory.",
        "...prevents others from overwriting files they don't own in common directories.",
        "...changes the group ownership of existing files in a directory.",
        "...prevents others from removing files they don't own from a common directory."
      ],
      correctAnswer: 3,
      explanation: "The sticky bit restricts the deletion and renaming of files within a shared writable directory. Normally, only the file owner, directory owner, or a sufficiently privileged process can remove or rename an affected file. The sticky bit does not prevent users from modifying the contents of files for which they have write permission.",
      reference: "Module 8 — Chapter 18 — Sticky Bit Permissions"
    },
    {
      id: "q2",
      type: "multiple_choice",
      question: "Which of the following commands will set the sticky bit on /shared ?",
      options: [
        "chmod 6777 /shared",
        "chmod 2777 /shared",
        "chmod 4777 /shared",
        "chmod 1777 /shared"
      ],
      correctAnswer: 3,
      explanation: "The sticky bit has an octal special permission value of 1. The command chmod 1777 /shared enables the sticky bit while granting read, write, and execute permissions to the owner, group, and others. The special permission values 4 and 2 represent setuid and setgid, respectively.",
      reference: "Module 8 — Chapter 18 — Setting the Sticky Bit"
    },
    {
      id: "q3",
      type: "multiple_choice",
      question: "The setuid permission...",
      options: [
        "...reports the output of a script to the owner.",
        "...allows files in a directory to be manipulated as by the directory owner.",
        "...prevents the owner of a file from being changed.",
        "...allows a command to be run as the file owner."
      ],
      correctAnswer: 3,
      explanation: "The setuid permission allows a supported executable to run with the effective user ID of its file owner rather than the effective user ID normally inherited from the calling process. For example, certain system utilities require elevated privileges to perform restricted operations. Setuid behavior is subject to operating system security restrictions and is generally ignored for interpreted scripts on Linux.",
      reference: "Module 8 — Chapter 18 — SetUID Permissions"
    },
    {
      id: "q4",
      type: "multiple_choice",
      question: "Which of the following commands will set setuid for the /usr/bin/program?",
      options: [
        "chmod 2755 /usr/bin/program",
        "None of the above",
        "chmod 4755 /usr/bin/program",
        "chmod 1755 /usr/bin/program"
      ],
      correctAnswer: 2,
      explanation: "The special permission value 4 represents setuid. The command chmod 4755 /usr/bin/program sets the setuid bit and assigns rwx permissions to the owner and r-x permissions to the group and others. A supported executable with these permissions normally displays rwsr-xr-x in a long listing.",
      reference: "Module 8 — Chapter 18 — Setting SetUID Using Octal Notation"
    },
    {
      id: "q5",
      type: "multiple_choice",
      question: "Which of the following long listings represents setgid set for /shared ?",
      options: [
        "drwxrwxrws. 12 root group 4096 Oct 21 13:12 /shared",
        "drwsrwxrwx. 12 root group 4096 Oct 21 13:12 /shared",
        "drwxrwsrwx. 12 root group 4096 Oct 21 13:12 /shared",
        "drwSrwxrwx. 12 root group 4096 Oct 21 13:12 /shared"
      ],
      correctAnswer: 2,
      explanation: "The setgid bit is represented by an s or S in the group execute permission position of a long file listing. A lowercase s indicates that both setgid and group execute permissions are enabled. An uppercase S indicates that setgid is enabled while group execute permission is absent. The listing drwxrwsrwx correctly places the lowercase s in the group permission set.",
      reference: "Module 8 — Chapter 18 — Identifying SetGID Permissions"
    },
    {
      id: "q6",
      type: "multiple_choice",
      question: "Setting setgid on a directory...",
      options: [
        "...does nothing.",
        "...will set the group owner of all files created in the directory to the group owner of the directory.",
        "...will allow scripts in the directory to be executed as the group owner of the directory.",
        "...is not allowed by the system."
      ],
      correctAnswer: 1,
      explanation: "When setgid is enabled on a directory, newly created files and subdirectories normally inherit the group ownership of that directory rather than the creating user's usual group. Newly created subdirectories also normally inherit the setgid bit on Linux. This behavior is useful for collaborative directories because it helps maintain consistent group ownership.",
      reference: "Module 8 — Chapter 18 — SetGID on Directories"
    },
    {
      id: "q7",
      type: "true_false",
      question: "A source and a hard link must be part of the same filesystem.",
      correctAnswer: true,
      explanation: "A hard link is an additional directory entry that references the same inode as an existing file. Because inode references are specific to their filesystem, a hard link cannot normally be created across separate filesystems. Both directory entries refer to the same underlying file data.",
      reference: "Module 8 — Chapter 18 — Hard Link Filesystem Restrictions"
    },
    {
      id: "q8",
      type: "true_false",
      question: "A source file and a symbolic link must be part of the same file system.",
      correctAnswer: false,
      explanation: "A symbolic link stores a pathname that refers to another file or directory. Unlike a hard link, it does not directly share the target's inode. Because symbolic links refer to paths, they can point to targets located on different filesystems, provided the target path can be resolved.",
      reference: "Module 8 — Chapter 18 — Symbolic Link Filesystem Restrictions"
    },
    {
      id: "q9",
      type: "multiple_select",
      question: "Which of the following ls commands, when executed, will only show information about the directory itself?\n\n(Choose two)",
      options: [
        "ld -a",
        "ls -ld",
        "ls -h",
        "ls -d"
      ],
      correctAnswer: [1, 3],
      explanation: "The -d option instructs ls to list directory entries themselves rather than their contents. The ls -d command displays the directory name, while ls -ld combines this behavior with the long listing format to show details such as permissions, ownership, size, and modification time. The -h option formats sizes in human-readable units when applicable but does not prevent directory contents from being listed.",
      reference: "Module 8 — Chapter 18 — Listing Directory Information"
    },
    {
      id: "q10",
      type: "multiple_select",
      question: "Which of the following directories are designed as locations where any user can create a temporary file?\n\n(Choose two)",
      options: [
        "/home",
        "/sbin",
        "/lost+found",
        "/var/tmp",
        "/tmp"
      ],
      correctAnswer: [3, 4],
      explanation: "The /tmp and /var/tmp directories are intended for temporary file storage and are normally writable by ordinary users. Both commonly use permission mode 1777, which combines shared write access with the sticky bit. Temporary files in /tmp may be removed during reboot or periodic cleanup, while files in /var/tmp are intended to persist across reboots, subject to system cleanup policies.",
      reference: "Module 8 — Chapter 18 — Shared Temporary Directories"
    },
    {
      id: "q11",
      type: "multiple_select",
      question: "The setgid permission...\n\n(Choose two)",
      options: [
        "...can only be set on files.",
        "...allows files created in a directory to be owned by the group that owns the directory.",
        "...prevents the group owner of a file from being changed.",
        "...allows a command to be run as the group owner of the file."
      ],
      correctAnswer: [1, 3],
      explanation: "Setgid has different effects depending on whether it is applied to a directory or a supported executable. On a directory, newly created files normally inherit the directory's group ownership. On an executable, setgid allows the program to run with the effective group ID associated with the executable file. It does not inherently prevent group ownership from being changed.",
      reference: "Module 8 — Chapter 18 — SetGID on Files and Directories"
    },
    {
      id: "q12",
      type: "multiple_choice",
      question: "Which of the following commands will set setgid on /shared ?",
      options: [
        "chmod 2777 /shared",
        "chmod 4777 /shared",
        "chmod 7777 /shared",
        "chmod 1777 /shared",
        "None of these options are correct"
      ],
      correctAnswer: 0,
      explanation: "The grading-confirmed answer is chmod 2777 /shared. The special permission value 2 represents setgid, while the remaining digits grant full read, write, and execute permissions to the owner, group, and others. Technically, chmod 7777 /shared also includes the setgid bit because 7 combines setuid, setgid, and the sticky bit. However, 2777 is the intended answer because it specifically enables setgid without requesting the other special permission bits.",
      reference: "Module 8 — Chapter 18 — Setting SetGID Using Octal Notation"
    },
    {
      id: "q13",
      type: "true_false",
      question: "Deleting a source file will break an associated symbolic link.",
      correctAnswer: true,
      explanation: "A symbolic link stores a pathname pointing to its target. If the target is deleted and the pathname no longer resolves to an existing file, the symbolic link becomes dangling or broken. The symbolic link itself continues to exist. If a new file is later created at the same target pathname, the symbolic link may resolve successfully again.",
      reference: "Module 8 — Chapter 18 — Broken Symbolic Links"
    },
    {
      id: "q14",
      type: "multiple_choice",
      question: "Which of the following commands would create a symbolic link, link to file?",
      options: [
        "ln -s link file",
        "ln link file",
        "ln -s file link",
        "ln file link"
      ],
      correctAnswer: 2,
      explanation: "The syntax for creating a symbolic link is ln -s TARGET LINK_NAME. Therefore, ln -s file link creates a symbolic link named link that points to file. The -s option selects symbolic link creation, while omitting -s normally creates a hard link. The target is specified before the new link name.",
      reference: "Module 8 — Chapter 18 — Creating Symbolic Links"
    },
    {
      id: "q15",
      type: "true_false",
      question: "Deleting a source file will break an associated hard link.",
      correctAnswer: false,
      explanation: "A hard link is another directory entry referencing the same underlying inode. Removing one filename does not invalidate other hard links referencing that inode. The file data remains accessible through the remaining hard links. Its storage is normally reclaimed only after all hard links have been removed and no processes retain open references to the file.",
      reference: "Module 8 — Chapter 18 — Hard Link Persistence"
    },
    {
      id: "q16",
      type: "multiple_choice",
      question: "Which of the following commands would create a hard link for link to file?",
      options: [
        "ln link file",
        "ln -s link file",
        "ln -s file link",
        "ln file link"
      ],
      correctAnswer: 3,
      explanation: "The ln command creates a hard link by default using the syntax ln TARGET LINK_NAME. Therefore, ln file link creates a hard link named link referencing the same inode as file. Adding the -s option would instead create a symbolic link. Hard links normally cannot cross filesystem boundaries.",
      reference: "Module 8 — Chapter 18 — Creating Hard Links"
    },
    {
      id: "q17",
      type: "true_false",
      question: "The /tmp directory is a temporary directory designed as a location where any user can create a temporary file.",
      correctAnswer: true,
      explanation: "The /tmp directory is intended for temporary file storage and is normally writable by all users. It commonly has permission mode 1777, providing read, write, and execute permissions to everyone while using the sticky bit to restrict unauthorized removal or renaming of other users' files. Files stored in /tmp should not be assumed to remain available indefinitely.",
      reference: "Module 8 — Chapter 18 — The /tmp Directory"
    }
  ]
});