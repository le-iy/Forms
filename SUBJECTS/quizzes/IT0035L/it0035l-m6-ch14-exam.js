window.PandoraQuizzes.register({
  id: "IT0035L-M6-CH14-EXAM",
  subject: "IT0035L",
  module: 6,
  assessmentGroup: "netacad-practice",
  title: "Chapter 14 Exam - Netacad",
  kind: "exam",
  version: 1,
  description: "Consolidated Chapter 14 exam containing 16 unique questions collected from five exam attempts, covering network hosts, network services, TCP/IP, IPv4 addressing, network packets, routing tables, network configuration, DNS resolution, DHCP, SSH remote access, and socket statistics.",
  createdAt: "2026-11-30T00:25:00+08:00",
  showOnHome: true,

  questions: [
    {
      id: "q1",
      type: "multiple_choice",
      question: "A service is...",
      options: [
        "...another name for a computer's hostname.",
        "...like an IP address.",
        "...a feature provided by one computer to another.",
        "...a file that contains configuration information."
      ],
      correctAnswer: 2,
      explanation: "A network service is a feature or functionality provided by one computer to another over a network. Examples include web hosting, file sharing, email, DNS resolution, and remote access through SSH.",
      reference: "Module 6 — Chapter 14 — Network Services"
    },
    {
      id: "q2",
      type: "multiple_choice",
      question: "Which of the following protocols defines how network communication functions?",
      options: [
        "DNS",
        "TCP/IP",
        "DHCP",
        "SSH"
      ],
      correctAnswer: 1,
      explanation: "TCP/IP stands for Transmission Control Protocol/Internet Protocol. It is a suite of networking protocols that establishes how data is addressed, transmitted, routed, and received across interconnected networks. DNS, DHCP, and SSH provide more specific networking functions.",
      reference: "Module 6 — Chapter 14 — Network Communication Protocols"
    },
    {
      id: "q3",
      type: "multiple_choice",
      question: "Which of the following commands will display the IP address on a Linux system?",
      options: [
        "route",
        "dig",
        "ifconfig",
        "ipconfig"
      ],
      correctAnswer: 2,
      explanation: "The ifconfig command displays and configures Linux network interfaces, including their assigned IP addresses. It is part of the traditional net-tools package. Modern Linux systems commonly use the ip addr command instead. The ipconfig command is primarily associated with Microsoft Windows.",
      reference: "Module 6 — Chapter 14 — Network Interface Configuration"
    },
    {
      id: "q4",
      type: "multiple_select",
      question: "Which of the following commands will display the routing table?\n\n(Choose two)",
      options: [
        "ifconfig",
        "dig",
        "netstat -r",
        "route"
      ],
      correctAnswer: [2, 3],
      explanation: "The netstat -r command displays the kernel routing table, while the route command can display or modify routing information. Routing tables determine how network packets are forwarded toward their destinations. Modern Linux systems commonly use ip route to display routing information.",
      reference: "Module 6 — Chapter 14 — Network Routing Tables"
    },
    {
      id: "q5",
      type: "multiple_choice",
      question: "What option to the netstat command has information shown as numbers rather than names?",
      options: [
        "-r",
        "--name",
        "-t",
        "-n"
      ],
      correctAnswer: 3,
      explanation: "The -n option instructs netstat to display numerical addresses and port numbers instead of resolving them into hostnames and service names. This can also prevent delays associated with name resolution. The -r option displays routing information, while -t selects TCP connections.",
      reference: "Module 6 — Chapter 14 — Network Statistics and netstat"
    },
    {
      id: "q6",
      type: "multiple_choice",
      question: "Which of the following commands will allow you to log into the machine server1 with the account name nick?",
      options: [
        "ssh nick->server1",
        "ssh nick@server1",
        "ssh nick-server1",
        "ssh nick&server1"
      ],
      correctAnswer: 1,
      explanation: "The correct SSH syntax for specifying a remote username and hostname is ssh username@hostname. Therefore, ssh nick@server1 attempts to establish a secure remote connection to server1 using the account name nick. Successful authentication and network connectivity are required.",
      reference: "Module 6 — Chapter 14 — SSH Remote Login Syntax"
    },
    {
      id: "q7",
      type: "true_false",
      question: "The RSA key fingerprint allows the dig command to connect to remote systems.",
      correctAnswer: false,
      explanation: "The dig command is used to query Domain Name System servers and does not use an RSA host key fingerprint for remote login. RSA host key fingerprints can be used by SSH to verify the identity of a remote server. Other SSH host key algorithms, such as Ed25519 and ECDSA, may also be used.",
      reference: "Module 6 — Chapter 14 — SSH Host Key Verification and DNS"
    },
    {
      id: "q8",
      type: "true_false",
      question: "When looking at the primary IPv4 configuration file, if the device was configured to be a DHCP client, then the BOOTPROTO value would be set to none.",
      correctAnswer: false,
      explanation: "In traditional Linux network interface configuration files, particularly those used by older Red Hat-based systems, BOOTPROTO=dhcp indicates that the interface obtains its network configuration through DHCP. BOOTPROTO=none does not request DHCP configuration and is commonly associated with manually configured interfaces.",
      reference: "Module 6 — Chapter 14 — DHCP and IPv4 Configuration"
    },
    {
      id: "q9",
      type: "multiple_choice",
      question: "When issuing the service network restart command, which of the following occurs?",
      options: [
        "...the networking for the system is stopped and then started back up.",
        "...takes down all network interfaces, re-reads all related configuration files and then the networking for the system is restarted.",
        "...brings up all network interfaces, re-reads all related configuration files and then the networking for the system is restarted."
      ],
      correctAnswer: 1,
      explanation: "The grading-confirmed answer describes the traditional network service restart procedure: network interfaces are taken down, related configuration files are re-read, and networking is restarted. Although the first option broadly describes a restart, the second option provides the more complete procedure expected by the exam. Actual behavior depends on the network management service and Linux distribution.",
      reference: "Module 6 — Chapter 14 — Restarting Network Services"
    },
    {
      id: "q10",
      type: "multiple_choice",
      question: "Which of the following files contains the IP addresses of the name servers the system should consult in any attempt to resolve names to IP addresses?",
      options: [
        "/etc/nsswitch.conf",
        "/etc/hosts",
        "/etc/resolv.conf",
        "/etc/resolve.conf"
      ],
      correctAnswer: 2,
      explanation: "The /etc/resolv.conf file traditionally contains DNS resolver configuration, including nameserver entries that specify the IP addresses of DNS servers. The /etc/hosts file provides local hostname-to-IP address mappings, while /etc/nsswitch.conf controls the sources and order used for name resolution. Modern Linux systems may generate or manage resolv.conf automatically.",
      reference: "Module 6 — Chapter 14 — DNS Resolver Configuration"
    },
    {
      id: "q11",
      type: "multiple_choice",
      question: "Which of the following would be considered a host?",
      options: [
        "The computer's hard drive",
        "A CD-ROM",
        "A network cable",
        "A printer attached to the network via an IP address"
      ],
      correctAnswer: 3,
      explanation: "A network host is a device connected to a network that can participate in network communication. A printer assigned an IP address is considered a host because other devices can communicate with it over the network. Hard drives, CD-ROMs, and network cables are not independently addressed network hosts in this context.",
      reference: "Module 6 — Chapter 14 — Network Hosts"
    },
    {
      id: "q12",
      type: "multiple_select",
      question: "A network packet contains ...\n\n(Choose two)",
      options: [
        "...a hard drive partition.",
        "...the IP address of the source machine.",
        "...the IP address of the destination machine.",
        "...the name of the router."
      ],
      correctAnswer: [1, 2],
      explanation: "An IP packet contains a source IP address and a destination IP address in its IP header. The source address identifies the packet's originating network endpoint, while the destination address identifies the intended receiving endpoint. Routers use destination addressing and routing information to forward packets.",
      reference: "Module 6 — Chapter 14 — Network Packets and IP Addressing"
    },
    {
      id: "q13",
      type: "true_false",
      question: "Only servers have hostnames.",
      correctAnswer: false,
      explanation: "Hostnames are not exclusive to servers. Desktop computers, laptops, network printers, routers, and other network-connected devices can also have hostnames. A hostname provides a human-readable identifier for a device, although not every network device is required to have one.",
      reference: "Module 6 — Chapter 14 — Hostnames and Network Identification"
    },
    {
      id: "q14",
      type: "multiple_select",
      question: "Which of the following are valid IPv4 addresses?\n\n(Choose two)",
      options: [
        "192.301.25.25",
        "192.105.10.10",
        "10.33.55.77",
        "192.105.10.10.2"
      ],
      correctAnswer: [1, 2],
      explanation: "A standard IPv4 address in dotted-decimal notation contains four octets, each with a value from 0 to 255. Both 192.105.10.10 and 10.33.55.77 satisfy these requirements. The address 192.301.25.25 is invalid because 301 exceeds 255, while 192.105.10.10.2 is invalid because it contains five octets.",
      reference: "Module 6 — Chapter 14 — IPv4 Address Format"
    },
    {
      id: "q15",
      type: "multiple_choice",
      question: "Which of the following commands can be used to display socket statistics, and supports all major packet and socket types?",
      options: [
        "top",
        "route",
        "ss",
        "ifconfig"
      ],
      correctAnswer: 2,
      explanation: "The ss command displays socket statistics and information about network connections. It supports multiple socket families and protocols, including TCP, UDP, Unix domain sockets, and packet sockets. It is commonly used as a modern alternative to netstat for inspecting socket information.",
      reference: "Module 6 — Chapter 14 — Socket Statistics"
    },
    {
      id: "q16",
      type: "multiple_choice",
      question: "Which of the following commands will allow you to log into a remote machine?",
      options: [
        "dig",
        "route",
        "netstat",
        "ssh"
      ],
      correctAnswer: 3,
      explanation: "The ssh command establishes a secure encrypted connection to a remote machine and can provide remote command-line access. SSH stands for Secure Shell. The dig command queries DNS, route displays or manages routing information, and netstat displays network statistics.",
      reference: "Module 6 — Chapter 14 — Secure Remote Access"
    }
  ]
});