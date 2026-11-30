window.PandoraQuizzes.register({
  id: "IT0035L-M4-CH09-EXAM",
  subject: "IT0035L",
  module: 4,
  assessmentGroup: "netacad-practice",
  title: "Chapter 09 Exam - Netacad",
  kind: "exam",
  version: 1,
  description: "Consolidated Chapter 09 exam containing 21 unique questions collected from seven exam attempts, covering lossless and lossy compression, compression algorithms, gzip, bzip2, xz, tar archives, ZIP archives, and selective file extraction.",
  createdAt: "2026-11-30T00:21:22+08:00",
  showOnHome: true,

  questions: [
    {
      id: "q1",
      type: "multiple_choice",
      question: "In general, for which of the following would you want to use lossless compression?",
      options: [
        "An encrypted email",
        "A JPEG image",
        "A movie",
        "A log file",
        "An mp3 audio file"
      ],
      correctAnswer: 3,
      explanation: "Lossless compression preserves all original information, allowing the decompressed file to be identical to the original. Log files require accurate preservation of recorded events, timestamps, and other information, making lossless compression appropriate.",
      reference: "Module 4 — Chapter 09 — Section 9.2"
    },
    {
      id: "q2",
      type: "multiple_select",
      question: "You type gzip myfile.tar. What happens?\n\n(Choose two)",
      options: [
        "myfile.tar is removed",
        "myfile.tar.gz holds a compressed version of myfile.tar",
        "myfile.tar is unarchived into the current directory",
        "An error; you forgot to pass the name of the output file",
        "An error; you forgot to specify the file with -f"
      ],
      correctAnswer: [0, 1],
      explanation: "By default, gzip replaces the original file with its compressed version after successful compression. The command gzip myfile.tar creates myfile.tar.gz and removes myfile.tar. It does not extract the contents of the tar archive.",
      reference: "Module 4 — Chapter 09 — Section 9.2"
    },
    {
      id: "q3",
      type: "multiple_choice",
      question: "How would you obtain output similar to the following?\n\ncompressed uncompressed ratio uncompressed_name\n278168    1016950      72.6%  tags",
      options: [
        "gzip -l tags",
        "file tags",
        "gunzip -t tags"
      ],
      correctAnswer: 0,
      explanation: "The lowercase -l option of gzip lists compression information, including compressed size, uncompressed size, compression ratio, and the uncompressed filename. The -t option instead tests compressed file integrity.",
      reference: "Module 4 — Chapter 09 — Section 9.2"
    },
    {
      id: "q4",
      type: "multiple_choice",
      question: "Which command will show what is inside the compressed tarball with a name of foo.tar.gz?",
      options: [
        "tar -tf foo.tar.gz",
        "tar -xf foo.tar.gz",
        "tar -tjf foo.tar.gz",
        "tar -tzf foo.tar.gz",
        "tar -lf foo.tar.gz"
      ],
      correctAnswer: 3,
      explanation: "The -t option lists archive contents, -z specifies gzip compression, and -f identifies the archive filename. The expected exam command is tar -tzf foo.tar.gz. Modern GNU tar can also automatically detect compression when listing an archive with tar -tf.",
      reference: "Module 4 — Chapter 09 — Section 9.3.2"
    },
    {
      id: "q5",
      type: "multiple_choice",
      question: "In the command tar -cvjf foo.tbz a b c, what are a, b, and c?",
      options: [
        "Matching operators; anything starting with a, b, or c will be added",
        "a is the directory that will be prepended to files; b and c are files inside it",
        "File names to be added to the archive",
        "Extra flags passed to tar",
        "Nothing; -cvjf only expects one parameter"
      ],
      correctAnswer: 2,
      explanation: "The operands a, b, and c identify filesystem entries to be included in the archive. The -c option creates an archive, -v enables verbose output, -j applies bzip2 compression, and -f specifies foo.tbz as the archive filename.",
      reference: "Module 4 — Chapter 09 — Section 9.3.1"
    },
    {
      id: "q6",
      type: "multiple_choice",
      question: "You archived your users' directories into a file called backup.tar.gz. You then view the archive and see the filenames follow this convention:\n\nhome/username/somefile\n\nHow will you extract just the files for the user called fred?",
      options: [
        "tar -xzf backup.tar.gz fred",
        "tar -tjf backup.tar.gz /home/fred",
        "tar -xjf backup.tar.gz home/fred/",
        "tar -tzf /home/fred < backup.tar.gz",
        "tar -xzf backup.tar.gz home/fred/"
      ],
      correctAnswer: 4,
      explanation: "The -x option extracts archive contents, -z handles gzip compression, and -f specifies the archive filename. Providing home/fred/ limits extraction to the specified archived directory and its contents. The path must correspond to the relative path stored inside the archive.",
      reference: "Module 4 — Chapter 09 — Section 9.3.3"
    },
    {
      id: "q7",
      type: "multiple_select",
      question: "Which of the following commands can be used to compress a file?\n\n(Choose three)",
      options: [
        "gzip",
        "bunzip2",
        "bzip2",
        "zip",
        "cat"
      ],
      correctAnswer: [0, 2, 3],
      explanation: "The gzip, bzip2, and zip commands can compress files. The bunzip2 command decompresses files created using bzip2, while cat concatenates or displays file contents without performing compression.",
      reference: "Module 4 — Chapter 09 — Compression Utilities"
    },
    {
      id: "q8",
      type: "multiple_select",
      question: "Which two commands do the same thing?\n\n(Choose two)",
      options: [
        "tar -x foo | gzip",
        "tar -c foo | gzip > foo.tar.gz",
        "tar -czf foo.tar.gz foo",
        "tar -xzf foo.tar.gz",
        "tar -tzf foo.tar.gz"
      ],
      correctAnswer: [1, 2],
      explanation: "Both expected commands create a gzip-compressed tar archive named foo.tar.gz containing foo. The first uses a pipeline to pass tar output to gzip, while the second uses tar's integrated gzip compression option. For portable and explicit standard-output behavior, the pipeline can be written as tar -cf - foo | gzip > foo.tar.gz.",
      reference: "Module 4 — Chapter 09 — Section 9.3.1"
    },
    {
      id: "q9",
      type: "multiple_select",
      question: "Which two programs use the Lempel-Ziv-Markov chain algorithm?\n\n(Choose two)",
      options: [
        "gzip",
        "bzip",
        "lossless",
        "lossy",
        "xz"
      ],
      correctAnswer: [0, 4],
      explanation: "The grading-confirmed answers for this exam are gzip and xz. However, the question is technically inaccurate. The xz utility uses the LZMA2 compression algorithm, which belongs to the Lempel-Ziv-Markov chain algorithm family. The gzip utility instead uses DEFLATE, which combines LZ77 and Huffman coding. The expected exam answers are retained here to match the original grading system.",
      reference: "Module 4 — Chapter 09 — Section 9.2"
    },
    {
      id: "q10",
      type: "true_false",
      question: "By default, the zip command replaces uncompressed files with compressed files.",
      correctAnswer: false,
      explanation: "By default, zip creates or updates a compressed archive without deleting the original source files. This differs from the default behavior of gzip, which normally replaces an input file with its compressed version. The zip -m option can remove source files after successful archiving.",
      reference: "Module 4 — Chapter 09 — Section 9.4"
    },
    {
      id: "q11",
      type: "multiple_select",
      question: "Lossy compression:\n\n(Choose three)",
      options: [
        "Is often used with documents",
        "Usually results better compression than lossless",
        "Sacrifices some quality",
        "Decompresses to an identical version as the original",
        "Is often used with images"
      ],
      correctAnswer: [1, 2, 4],
      explanation: "Lossy compression permanently discards some original information to achieve smaller file sizes. It generally achieves greater compression than lossless methods and is commonly used for images, audio, and video, where some reduction in quality may be acceptable.",
      reference: "Module 4 — Chapter 09 — Section 9.2"
    },
    {
      id: "q12",
      type: "multiple_choice",
      question: "Which flag would you pass to tar in order to have it make a new archive?",
      options: [
        "-x",
        "-j",
        "-c",
        "-t",
        "-n"
      ],
      correctAnswer: 2,
      explanation: "The -c flag instructs tar to create a new archive. The -x flag extracts files, the -t flag lists archive contents, and the -j flag applies bzip2 compression.",
      reference: "Module 4 — Chapter 09 — Section 9.3.1"
    },
    {
      id: "q13",
      type: "multiple_select",
      question: "Given the command tar -cvjf homedirs.tbz /home, which of the following are true?\n\n(Choose two)",
      options: [
        "Only files starting with /home will be extracted from the archive",
        "Files that are present in the archive might overwrite files in /home",
        "The command will print out each filename as it is processed",
        "The output file will be compressed",
        "The /home directory will be restored with the contents of homedirs.tbz"
      ],
      correctAnswer: [2, 3],
      explanation: "The command creates a bzip2-compressed archive containing the /home directory. The -v option enables verbose output, displaying the names of processed files, while the -j option applies bzip2 compression. The command creates an archive rather than extracting or restoring one.",
      reference: "Module 4 — Chapter 09 — Section 9.3.1"
    },
    {
      id: "q14",
      type: "multiple_choice",
      question: "Which of the following commands will create a zipfile with the contents of your Documents directory?",
      options: [
        "zip -c mydocs.zip Documents",
        "zip -r mydocs.zip Documents",
        "zip mydocs.zip Documents",
        "zip -f mydocs.zip Documents",
        "zip -cf mydocs.zip Documents"
      ],
      correctAnswer: 1,
      explanation: "The -r option instructs zip to recursively include a directory and its contents, including files and nested subdirectories. Without recursive processing, the command may archive only the directory entry rather than its complete contents.",
      reference: "Module 4 — Chapter 09 — Section 9.4"
    },
    {
      id: "q15",
      type: "multiple_choice",
      question: "You try to compress a file that is already compressed. Which of the following statements is true?",
      options: [
        "The file changed while you were compressing it",
        "The file will be deleted",
        "The file will not be compressed any further than it already was",
        "The file will actually be uncompressed",
        "The compression algorithm needs to be set to the \"currently compressed\" mode for it to be compressed further"
      ],
      correctAnswer: 2,
      explanation: "Previously compressed data generally contains little remaining redundancy, so attempting to compress it again usually provides no meaningful reduction in file size. Depending on the algorithm and file contents, the resulting file may even become larger because of additional compression headers.",
      reference: "Module 4 — Chapter 09 — Section 9.2"
    },
    {
      id: "q16",
      type: "multiple_select",
      question: "The three main modes of tar are:\n\n(Choose three)",
      options: [
        "Copy",
        "List",
        "Create",
        "Extract",
        "Compress"
      ],
      correctAnswer: [1, 2, 3],
      explanation: "The three main tar modes taught in this chapter are create (-c), list (-t), and extract (-x). Compression is an additional capability that can be combined with archive operations using options such as -z, -j, or -J.",
      reference: "Module 4 — Chapter 09 — Section 9.3"
    },
    {
      id: "q17",
      type: "multiple_choice",
      question: "In the command tar -czf foo.tar.gz bar, what is the purpose of the f flag?",
      options: [
        "Tells tar to read from the file that follows the flag",
        "Tells tar to print the name of each file as it is processed",
        "Specifies extra compression is to be used",
        "Tells tar to copy only files, and not directories",
        "Tells tar to write to the file that follows the flag"
      ],
      correctAnswer: 4,
      explanation: "The -f option specifies the archive filename. Because this command uses create mode through -c, tar writes the resulting gzip-compressed archive to foo.tar.gz. In list or extract mode, the same -f option specifies the archive to read.",
      reference: "Module 4 — Chapter 09 — Section 9.3.1"
    },
    {
      id: "q18",
      type: "multiple_choice",
      question: "Compression of a file works by:",
      options: [
        "Eliminating gaps within the file",
        "Removing the high order bit from each byte",
        "Storing most of the data on removable media and just leaving a pointer",
        "Consolidating multiple files into one",
        "Removing redundant information"
      ],
      correctAnswer: 4,
      explanation: "Compression reduces file size by representing redundant or repetitive information more efficiently. Lossless compression preserves enough information to reconstruct the original data exactly, while lossy compression may additionally discard information. Consolidating multiple files into one is archiving rather than compression itself.",
      reference: "Module 4 — Chapter 09 — Section 9.2"
    },
    {
      id: "q19",
      type: "multiple_choice",
      question: "Given a file called documents.zip, how can you see what's in it without extracting the files?",
      options: [
        "unzip --list documents.zip",
        "showzip documents.zip",
        "zip -lf documents.zip",
        "zip -l documents.zip",
        "unzip -l documents.zip"
      ],
      correctAnswer: 4,
      explanation: "The unzip -l command lists the contents of a ZIP archive without extracting its files. The listing normally includes filenames, uncompressed file sizes, timestamps, and summary information.",
      reference: "Module 4 — Chapter 09 — Section 9.4"
    },
    {
      id: "q20",
      type: "multiple_choice",
      question: "Given a file called documents.zip, how can you extract just the files under ProjectX?",
      options: [
        "unzip documents.zip ProjectX",
        "unzip documents.zip | grep ProjectX",
        "zip -x documents.zip ProjectX",
        "unzip documents.zip ProjectX/*",
        "unzip -t documents.zip ProjectX"
      ],
      correctAnswer: 3,
      explanation: "The unzip command supports filename patterns to selectively extract matching archive entries. The pattern ProjectX/* selects entries under ProjectX. In actual shell usage, quoting the pattern as unzip documents.zip 'ProjectX/*' prevents the shell from expanding it against local files before unzip receives it.",
      reference: "Module 4 — Chapter 09 — Section 9.4"
    },
    {
      id: "q21",
      type: "multiple_choice",
      question: "Which command would you use to archive the Documents directory and compress it with bzip2 compression?",
      options: [
        "tar -fzc Documents documents.tbz",
        "tar -cf Documents documents.tbz",
        "tar -cjf documents.tbz Documents",
        "tar -cjf Documents",
        "tar -czf documents.tbz"
      ],
      correctAnswer: 2,
      explanation: "The command tar -cjf documents.tbz Documents creates an archive containing the Documents directory and applies bzip2 compression. The -c option creates the archive, -j selects bzip2 compression, and -f specifies documents.tbz as the archive filename.",
      reference: "Module 4 — Chapter 09 — Section 9.3.1"
    }
  ]
});