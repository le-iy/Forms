
window.PandoraQuizzes.register({
  id: "IT0015-M09-DIAG04",
  subject: "IT0015",
  module: 9,
  assessmentGroup: "assessment-4",
  coverage: [9, 10],
  title: "Diagnostic Assessment 4",
  kind: "practice",
  version: 1,
  description: "Routing concepts, packet forwarding, administrative distance, routing table entries, static and dynamic routing, floating static routes, and IPv6 static routes.",
  createdAt: "2026-11-30T21:44:48+08:00",
  showOnHome: true,
  questions: [
    {
      id: "q001",
      type: "true_false",
      question: "The Default route specifies a next-hop to use when the routing table does not contain a specific route that matches the destination IP address.",
      correctAnswer: true,
      explanation: "A default route acts as the gateway of last resort when no more specific route matches the destination address. IPv4 uses 0.0.0.0/0, while IPv6 uses ::/0.",
      reference: "IT0015 Canvas Module 9; Cisco NetAcad SRWE Module 14 — Routing Concepts, Path Determination."
    },
    {
      id: "q002",
      type: "multiple_choice",
      question: "Which step of packet forwarding decision process is when the router finds the longest matching prefix in the routing table.",
      options: [
        "Fourth",
        "Second",
        "Third",
        "First"
      ],
      correctAnswer: 2,
      explanation: "According to the Cisco NetAcad packet forwarding decision process:\n\n1. The incoming frame arrives at the ingress interface.\n2. The router examines the destination IP address and consults the routing table.\n3. The router determines the longest matching prefix.\n4. The router encapsulates and forwards the packet through the appropriate egress interface.\n5. If no matching route exists, the packet is dropped.\n\nFinding the longest matching prefix is the third step.",
      reference: "IT0015 Canvas Module 9; Cisco NetAcad SRWE Module 14, Section 14.2 — Packet Forwarding."
    },
    {
      id: "q003",
      type: "multiple_choice",
      question: "What route would have the lowest administrative distance?",
      options: [
        "a directly connected network",
        "a route received through the EIGRP routing protocol",
        "a route received through the OSPF routing protocol",
        "a static route"
      ],
      correctAnswer: 0,
      explanation: "Cisco IOS uses administrative distance to determine the preference of competing route sources for the same destination prefix.\n\nDirectly connected: 0\nStatic: 1\nInternal EIGRP: 90\nOSPF: 110\n\nA directly connected route has the lowest default administrative distance.",
      reference: "IT0015 Canvas Module 9; Cisco NetAcad SRWE Module 14; https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/15986-admin-distance.html"
    },
    {
      id: "q004",
      type: "true_false",
      question: "To change the name of the Router. You use the name router-name command in global configuration mode.",
      correctAnswer: false,
      explanation: "The correct Cisco IOS global configuration command is hostname router-name, not name router-name.\n\nExample:\nRouter(config)# hostname R1\nR1(config)#",
      reference: "IT0015 — Basic Router Configuration; Cisco IOS Hostname Configuration."
    },
    {
      id: "q005",
      type: "true_false",
      question: "Directly Connected Networks are added to the routing table when a local interface is configured with an IP address and subnet mask (prefix length) and is active (down and down).",
      correctAnswer: false,
      explanation: "A directly connected route is installed when the interface has an appropriate IP address and prefix length and is operational. The expected interface status is up/up, not down/down. An inactive interface normally cannot provide a usable connected route.",
      reference: "IT0015 Canvas Module 9; Cisco NetAcad SRWE Module 14 — Build the Routing Table."
    },
    {
      id: "q006",
      type: "true_false",
      question: "S - Identifies the address assigned to a router interface.",
      correctAnswer: false,
      explanation: "In Cisco IOS routing tables, S identifies a static route. L identifies a local route associated with an IP address assigned to a router interface. C identifies a directly connected network.",
      reference: "IT0015 Canvas Module 9; Cisco NetAcad SRWE Module 14 — IP Routing Table Codes."
    },
    {
      id: "q007",
      type: "multiple_choice",
      question: "When would it be more beneficial to use a dynamic routing protocol instead of static routing?",
      options: [
        "in an organization with a smaller network that is not expected to grow in size",
        "on a stub network that has a single exit point",
        "in an organization where routers suffer from performance issues",
        "on a network where there is a lot of topology changes"
      ],
      correctAnswer: 3,
      explanation: "Dynamic routing protocols automatically exchange routing information and adapt to network topology changes. This reduces the need for administrators to manually update routes whenever links or available paths change. Static routing is generally more suitable for simple and stable networks.",
      reference: "IT0015 Canvas Module 9; Cisco NetAcad SRWE Module 14 — Static and Dynamic Routing."
    },
    {
      id: "q008",
      type: "true_false",
      question: "S - Identifies a directly connected network.",
      correctAnswer: false,
      explanation: "The routing table code S identifies a manually configured static route. A directly connected network is identified by C.",
      reference: "IT0015 Canvas Module 9; Cisco NetAcad SRWE Module 14 — Routing Table Codes."
    },
    {
      id: "q009",
      type: "true_false",
      question: "C - Identifies a static route created to reach a specific network.",
      correctAnswer: false,
      explanation: "The code C identifies a directly connected network. The code S identifies a static route manually configured to reach a destination network.",
      reference: "IT0015 Canvas Module 9; Cisco NetAcad SRWE Module 14 — Routing Table Codes."
    },
    {
      id: "q010",
      type: "multiple_choice",
      question: "Which one has is the lowest administrative distance?",
      options: [
        "RIP",
        "OSPF",
        "EIGRP summary route",
        "Directly connected"
      ],
      correctAnswer: 3,
      explanation: "The default Cisco administrative distances are:\n\nDirectly connected: 0\nEIGRP summary route: 5\nOSPF: 110\nRIP: 120\n\nDirectly connected has the lowest administrative distance among the listed options.",
      reference: "IT0015 Canvas Module 9; Cisco Administrative Distance Table; https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/15986-admin-distance.html"
    },
    {
      id: "q011",
      type: "multiple_choice",
      question: "Which of these is highlighted in the routing table entry?",
      image: "./SUBJECTS/quizzes/IT0015/imgs/it0015-da4-q11-ad.png",
      options: [
        "metric",
        "source",
        "timestamp",
        "administrative distance"
      ],
      correctAnswer: 3,
      explanation: "The highlighted value is 120 in the routing table entry [120/2]. Cisco IOS displays these values in the format [administrative distance/metric].\n\n120 = administrative distance of RIP.\n2 = routing metric or hop count.\nR = route source, RIP.\n\nTherefore, the highlighted value represents administrative distance.",
      reference: "IT0015 Canvas Module 9; Cisco NetAcad SRWE Module 14 — Routing Table Entries; supplied assessment, page 4."
    },
    {
      id: "q012",
      type: "multiple_choice",
      question: "In Next-hop options, which one have both Next-hop IP address and exit interface that are specified?",
      options: [
        "Next-hop route",
        "Half specified static route",
        "Full specified static route",
        "Directly connected static route"
      ],
      correctAnswer: 2,
      explanation: "A fully specified static route includes both the outgoing interface and the next-hop IP address.\n\nNext-hop static route: specifies only the next-hop IP address.\nDirectly connected static route: specifies only the exit interface.\nFully specified static route: specifies both.\n\nThe original option uses the wording Full specified static route, referring to a fully specified static route.",
      reference: "IT0015 Canvas Module 10; Cisco NetAcad SRWE Module 15 — Static Routes, Next-Hop Options."
    },
    {
      id: "q013",
      type: "true_false",
      question: "In directly connected static route, the only router exit interface is specified.",
      correctAnswer: true,
      explanation: "A directly connected static route specifies the outgoing router interface instead of a next-hop IP address. This configuration is commonly suitable for point-to-point interfaces. On multiaccess Ethernet networks, specifying the next-hop address as well is generally preferable.",
      reference: "IT0015 Canvas Module 10; Cisco NetAcad SRWE Module 15 — Directly Connected Static Routes."
    },
    {
      id: "q014",
      type: "multiple_choice",
      question: "Which one is NOT a type of static route?",
      options: [
        "Floating",
        "Standard",
        "Dynamic",
        "Summary"
      ],
      correctAnswer: 2,
      explanation: "Common types of static routes include standard static routes, default static routes, summary static routes, and floating static routes. Dynamic routes are learned through routing protocols rather than manually configured as static routes.",
      reference: "IT0015 Canvas Module 10; Cisco NetAcad SRWE Module 15 — Types of Static Routes."
    },
    {
      id: "q015",
      type: "multiple_choice",
      question: "Which of these is best described as a routing table entry that contains either a next-hop IPv4 address or an exit interface?",
      options: [
        "ultimate route",
        "level 1 route",
        "level 2 child route",
        "level 1 parent route"
      ],
      correctAnswer: 0,
      explanation: "An ultimate route contains forwarding information in the form of a next-hop IP address, an exit interface, or both. It provides the information needed to forward a packet, unlike a parent route entry that primarily organizes more specific child routes.",
      reference: "Cisco Networking Academy — IPv4 Routing Table Structure, Ultimate Routes."
    },
    {
      id: "q016",
      type: "multiple_choice",
      question: "Refer to the exhibit. This network has two connections to the ISP, one via router C and one via router B. The serial link between router A and router C supports EIGRP and is the primary link to the Internet. If the primary link fails, the administrator needs a floating static route that avoids recursive route lookups and any potential next-hop issues caused by the multiaccess nature of the Ethernet segment with router B. What should the administrator configure?",
      image: "./SUBJECTS/quizzes/IT0015/imgs/it0015-da4-q16-topology.png",
      options: [
        "Create a static route pointing to 10.1.1.1 with an AD of 95.",
        "Create a fully specified static route pointing to Fa0/0 with an AD of 95.",
        "Create a static route pointing to 10.1.1.1 with an AD of 1.",
        "Create a fully specified static route pointing to Fa0/0 with an AD of 1."
      ],
      correctAnswer: 1,
      explanation: "A floating static route must have a higher administrative distance than the primary route. Assuming an internal EIGRP route with an AD of 90, a backup AD of 95 allows the EIGRP route to remain preferred.\n\nA fully specified static route includes both the exit interface and the next-hop IP address, reducing recursive lookup and multiaccess Ethernet next-hop issues.\n\nExample configuration on Router A:\nip route 0.0.0.0 0.0.0.0 FastEthernet0/0 10.1.1.1 95\n\nThe second option is the intended answer. Although its wording mentions only Fa0/0, a genuinely fully specified configuration must also include the next-hop address 10.1.1.1.",
      reference: "IT0015 Canvas Module 10; Cisco NetAcad SRWE Module 15 — Floating and Fully Specified Static Routes; https://www.cisco.com/c/en/us/support/docs/dial-access/floating-static-route/118263-technote-nexthop-00.html"
    },
    {
      id: "q017",
      type: "multiple_choice",
      question: "Which of these is highlighted in the routing table entry?",
      image: "./SUBJECTS/quizzes/IT0015/imgs/it0015-da4-q17-destination.png",
      options: [
        "exit interface",
        "next-hop address",
        "destination",
        "source"
      ],
      correctAnswer: 2,
      explanation: "The highlighted entry, 172.16.4.0/28, identifies the destination network prefix.\n\nR = routing source, RIP.\n172.16.4.0/28 = destination network.\n120 = administrative distance.\n2 = metric.\n209.165.200.226 = next-hop address.\n00:00:12 = route age.\nSerial 0/0/0 = exit interface.",
      reference: "IT0015 Canvas Module 9; Cisco NetAcad SRWE Module 14 — Routing Table Entries; supplied assessment, page 7."
    },
    {
      id: "q018",
      type: "true_false",
      question: "The Default route specifies a next-hop to use when the routing table does not contain a specific route that matches the destination IP address.",
      correctAnswer: true,
      explanation: "A default route is used when no more specific route matches the packet's destination address. Its prefix length is zero, allowing it to match any destination address while remaining less specific than other matching routes.",
      reference: "IT0015 Canvas Module 9; Cisco NetAcad SRWE Module 14 — Default Routes."
    },
    {
      id: "q019",
      type: "multiple_choice",
      question: "What is a characteristic of a static route that matches all packets?",
      options: [
        "It is configured with a higher administrative distance than the original dynamic routing protocol has.",
        "It identifies the gateway IP address to which the router sends all IP packets for which it does not have a learned or static route.",
        "It backs up a route already discovered by a dynamic routing protocol.",
        "It uses a single network address to send multiple static routes to one destination address."
      ],
      correctAnswer: 1,
      explanation: "A default static route uses a zero-length prefix, such as 0.0.0.0/0 in IPv4. It provides a gateway of last resort for packets without a more specific matching route. The first and third options instead describe characteristics of floating static routes.",
      reference: "IT0015 Canvas Module 10; Cisco NetAcad SRWE Module 15 — Default Static Routes."
    },
    {
      id: "q020",
      type: "multiple_choice",
      question: "What characteristic completes the following statement?\n\nWhen an IPv6 static route is configured, the next-hop address can be ......",
      options: [
        "the interface type and interface number.",
        "a destination host route with a /128 prefix.",
        "the \"show ipv6 route static\" command.",
        "an IPv6 link-local address on the adjacent router."
      ],
      correctAnswer: 3,
      explanation: "An IPv6 static route can use the adjacent router's link-local IPv6 address as its next-hop address. Because link-local addresses are scoped to an individual link, the outgoing interface must also be specified.\n\nExample:\nipv6 route ::/0 GigabitEthernet0/0 FE80::1\n\nIPv6 global unicast addresses may also be used as next-hop addresses in appropriate configurations.",
      reference: "IT0015 Canvas Module 10; Cisco NetAcad SRWE Module 15 — IPv6 Static Routes; https://www.cisco.com/en/US/docs/ios-xml/ios/ipv6/configuration/15-0sy/ip6-stat-routes.html"
    }
  ]
});
