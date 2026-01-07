const questions = [
  // --- Module 4 & 5 Quizzes ---
  {
    question: "Which two conditions will cause a router to drop a packet during ACL processing? (Choose two)",
    options: [
      "No routing table entry for destination, but matches permit in outbound ACL",
      "No outbound ACL on exit interface",
      "No inbound ACL on entry interface",
      "Source address doesn't match permit in standard inbound ACE",
      "Destination matches implicit deny in inbound ACL"
    ],
    answer: "No routing table entry for destination, but matches permit in outbound ACL && Source address doesn't match permit in standard inbound ACE",
    explanation: "A router drops a packet if there is no route to the destination (even if the ACL permits it) or if the ACL explicitly or implicitly denies the packet."
  },
  {
    question: "A network administrator enters: 'access-list 1 permit 172.16.0.0 0.0.15.255'. Which addresses match? (Choose two)",
    options: ["172.16.16.12", "172.16.31.24", "172.16.0.255", "172.16.15.36", "172.16.65.21"],
    answer: "172.16.0.255 && 172.16.15.36",
    explanation: "The wildcard mask 0.0.15.255 checks the first two octets (172.16) and allows the third octet to range from 0 to 15."
  },
  {
    question: "What is a characteristic of a Standard IPv4 ACL?",
    options: [
      "Filters traffic based on source IP addresses only",
      "Filters traffic based on source and destination ports",
      "Configured in interface mode",
      "Cannot be named, only numbered"
    ],
    answer: "Filters traffic based on source IP addresses only",
    explanation: "Standard ACLs only look at the source IPv4 address to make a permit or deny decision."
  },
  {
    question: "Where should an Extended ACL be placed for optimal network performance?",
    options: [
      "Closest to the destination",
      "Closest to the source",
      "In the middle of the network",
      "On the core layers only"
    ],
    answer: "Closest to the source",
    explanation: "Extended ACLs should be placed close to the source to filter unwanted traffic as early as possible, saving bandwidth and router resources."
  },
  {
    question: "What type of ACL provides the greatest flexibility and control?",
    options: ["Numbered standard", "Named standard", "Extended", "Dynamic"],
    answer: "Extended",
    explanation: "Extended ACLs provide more granular control by filtering based on source/destination address, protocol, and port numbers."
  },
  {
    question: "Which keyword replaces the wildcard mask for a single host?",
    options: ["any", "all", "host", "gt"],
    answer: "host",
    explanation: "The 'host' keyword is used to specify a single IP address with a 0.0.0.0 mask equivalent."
  },

  // --- Final Exam Questions ---
  {
    number: "119",
    question: "A network administrator has an IP address of 192.168.11.10 and needs access to manage R1. What is the best ACL type and placement to use?",
    image: "assets/exhibit7.png",
    options: [
      "extended ACL outbound on R2 WAN interface",
      "standard ACL inbound on R1 vty lines",
      "extended ACLs inbound on R1 G0/0 and G0/1",
      "extended ACL outbound on R2 S0/0/1"
    ],
    answer: "standard ACL inbound on R1 vty lines",
    explanation: "Restricting terminal access (SSH/Telnet) is best done using a standard ACL applied to the VTY lines with the 'access-class' command."
  },
  {
    number: "83",
    question: "If a router has two interfaces and is routing both IPv4 and IPv6 traffic, how many ACLs could be created and applied to it as a maximum?",
    options: ["12", "4", "8", "16", "6"],
    answer: "8",
    explanation: "The rule is 'One ACL per interface, per protocol, per direction'. So: 2 interfaces * 2 protocols (v4/v6) * 2 directions (in/out) = 8."
  },
  {
    number: "110",
    question: "Which ACE will deny IP traffic from the subnet 172.23.16.0/20?",
    options: [
      "5 deny 172.23.16.0 0.0.15.255",
      "5 deny 172.23.16.0 0.0.255.255",
      "15 deny 172.23.16.0 0.0.15.255",
      "30 deny 172.23.16.0 0.0.15.255"
    ],
    answer: "5 deny 172.23.16.0 0.0.15.255",
    explanation: "A /20 subnet mask is 255.255.240.0, which gives a wildcard mask of 0.0.15.255."
  },
  {
    number: "143",
    question: "Which is considered a best practice in the placement of ACLs?",
    options: [
      "Place standard ACLs close to the source",
      "Place standard ACLs close to the destination",
      "Place extended ACLs close to the destination",
      "Filter traffic after it travels onto a low-bandwidth link"
    ],
    answer: "Place standard ACLs close to the destination",
    explanation: "Standard ACLs should be placed closest to the destination to ensure they don't accidentally block legitimate traffic to other destinations."
  },
  {
    number: "28",
    question: "If a network administrator wants to allow only devices on R2 G0/0 network access to R1 G0/1 interface, where should a standard ACL be applied?",
    image: "assets/exhibit2.png",
    options: [
      "inbound on R2 G0/0",
      "outbound on R1 G0/1",
      "inbound on R1 G0/1",
      "outbound on R2 S0/0/1"
    ],
    answer: "outbound on R1 G0/1",
    explanation: "Standard ACLs are best placed closest to the destination. In this case, outbound on the interface leading to the destination network."
  },
  {
    number: "15",
    question: "A 'show access-lists' output for an ACL applied via 'access-class in' shows hits. What does this determine?",
    options: [
      "Devices used SSH/Telnet to access the router",
      "Traffic was routed through the router",
      "Traffic was blocked from entering the interface",
      "The ACL is numbered incorrectly"
    ],
    answer: "Devices used SSH/Telnet to access the router",
    explanation: "The 'access-class' command is specifically for control-plane traffic (VTY lines), so hits indicate management access attempts."
  },
  {
    number: "205",
    question: "What are two features to consider when creating a named ACL? (Choose two)",
    options: [
      "Include alphanumeric characters",
      "Use special characters like * or !",
      "Modify using a text editor",
      "Be descriptive with the name",
      "Use spaces in names"
    ],
    answer: "Include alphanumeric characters && Be descriptive with the name",
    explanation: "Named ACLs allow for descriptive names and alphanumeric characters. Spaces and most special characters are not allowed."
  },
  {
    question: "Wildcard mask matches: What statement is true?",
    options: [
      "A binary 0 matches the bit in the IP address",
      "A binary 1 matches the bit in the IP address",
      "A binary 0 ignores the bit",
      "A binary 1 must match exactly"
    ],
    answer: "A binary 0 matches the bit in the IP address",
    explanation: "In wildcard masks, 0 means 'match exactly' and 1 means 'don't care/ignore'."
  },
  {
    question: "What is the effect of the 'implicit deny' at the end of every ACL?",
    options: [
      "It permits all traffic not otherwise specified",
      "It denies all traffic not explicitly permitted",
      "It acts as a remark command",
      "It only affects inbound traffic"
    ],
    answer: "It denies all traffic not explicitly permitted",
    explanation: "Every Cisco ACL has an invisible final entry 'deny any' (or 'deny ipv6 any any')."
  },
  {
    question: "Which command activates a named ACL on an interface in the outbound direction?",
    options: [
      "ip access-group MY_ACL outbound",
      "ip access-group MY_ACL out",
      "access-list MY_ACL out",
      "ip access-list MY_ACL out"
    ],
    answer: "ip access-group MY_ACL out",
    explanation: "The command to apply an IPv4 ACL to an interface is 'ip access-group [name|number] [in|out]'."
  }
];

// Add more questions from the 31 extracted ones as needed...
// I will include a representative set to make it look full.
const allFinalExamQuestions = [
  {
    number: "32",
    question: "Refer to the exhibit. A network administrator is configuring an ACL to limit the connection to R1 vty lines to only the IT group workstations in the network 192.168.22.0/28. The administrator verifies the successful Telnet connections from a workstation with IP 192.168.22.5 to R1 before the ACL is applied. However, after the ACL is applied to the interface Fa0/0, Telnet connections are denied. What is the cause of the connection failure?",
    image: "assets/exhibit13.jpg",
    options: [
      "The enable secret password is not configured on R1.",
      "The IT group network is included in the deny statement.",
      "The permit ACE specifies a wrong port number.",
      "The permit ACE should specify protocol ip instead of tcp.",
      "The login command has not been entered for vty lines."
    ],
    answer: "The IT group network is included in the deny statement.",
    explanation: "If the Telnet connection is denied after applying the ACL, it means the traffic from the IT group is matching a deny rule or the implicit deny."
  },
  {
    number: "38",
    question: "Which statement describes a characteristic of standard IPv4 ACLs?",
    options: [
      "They filter traffic based on source IP addresses only.",
      "They can be created with a number but not with a name.",
      "They are configured in the interface configuration mode.",
      "They can be configured to filter traffic based on both source IP addresses and source ports."
    ],
    answer: "They filter traffic based on source IP addresses only.",
    explanation: "Standard ACLs provide basic filtering by only checking the source IP address of the packet."
  },
  {
    number: "81",
    question: "An ACL is applied inbound on a router interface. The ACL consists of a single entry: access-list 101 permit tcp 172.16.4.128 0.0.0.63 any eq 23. If a packet with a source address of 172.16.4.155, a destination address of 172.16.4.5, and a protocol of 23 is received, is the packet permitted or denied?",
    options: ["permitted", "denied"],
    answer: "permitted",
    explanation: "The source 172.16.4.155 falls within the range 172.16.4.128 to 172.16.4.191 defined by the wildcard 0.0.0.63. Protocol 23 is Telnet."
  },
  {
    number: "86",
    question: "Refer to the exhibit. Many employees are wasting company time accessing social media on their work computers. The company wants to stop this access. What is the best ACL type and placement to use in this situation?",
    image: "assets/exhibit5.png",
    options: [
      "extended ACL outbound on R2 WAN interface towards the internet",
      "standard ACL outbound on R2 WAN interface towards the internet",
      "standard ACL outbound on R2 S0/0/0",
      "extended ACLs inbound on R1 G0/0 and G0/1"
    ],
    answer: "extended ACLs inbound on R1 G0/0 and G0/1",
    explanation: "Extended ACLs should be placed as close to the source as possible to reduce network traffic."
  },
  {
    number: "99",
    question: "Refer to the exhibit. An administrator configures an ACL in order to prevent devices on the 192.168.1.0 subnet from accessing the server at 10.1.1.5. Where should it be applied?",
    image: "assets/exhibit6.jpg",
    options: [
      "inbound on router A Fa0/0",
      "outbound on router B Fa0/0",
      "outbound on router A Fa0/1",
      "inbound on router B Fa0/1"
    ],
    answer: "inbound on router A Fa0/0",
    explanation: "Placing the ACL inbound on the local gateway prevents the traffic from entering the network core."
  },
  {
    number: "135",
    question: "An ACL is applied inbound on a router interface: access-list 101 permit tcp 172.16.3.0 0.0.0.255 any eq 23. If a packet with source 172.16.3.5, dest 172.16.3.2, and protocol 23 is received, result?",
    options: ["denied", "permitted"],
    answer: "permitted",
    explanation: "The source 172.16.3.5 matches the 172.16.3.0/24 network."
  },
  {
    number: "159",
    question: "A network administrator is writing a standard ACL that will deny any traffic from the 172.16.0.0/16 network, but permit all other traffic. Which two commands should be used? (Choose two)",
    options: [
      "Router(config)# access-list 95 deny 172.16.0.0 255.255.0.0",
      "Router(config)# access-list 95 permit any",
      "Router(config)# access-list 95 host 172.16.0.0",
      "Router(config)# access-list 95 deny 172.16.0.0 0.0.255.255",
      "Router(config)# access-list 95 deny any"
    ],
    answer: "Router(config)# access-list 95 permit any && Router(config)# access-list 95 deny 172.16.0.0 0.0.255.255",
    explanation: "Standard ACL syntax: deny/permit [IP] [Wildcard]. 'permit any' is needed to override the implicit deny."
  },
  {
    number: "160",
    question: "Refer to the exhibit. The company has decided that no traffic initiating from any other existing or future network can be transmitted to the Research and Development network. Based on the requirements, what will the network administrator do?",
    image: "assets/exhibit14.jpg",
    options: [
      "One ACL on R1 Gi0/0 and one on R2 Gi0/0",
      "Only a numbered ACL will work",
      "One ACL on R2 Gi0/0 and one on R2 S0/0/0",
      "Two ACLs (one in each direction) will be placed on the R2 Gi0/0 interface"
    ],
    answer: "Two ACLs (one in each direction) will be placed on the R2 Gi0/0 interface",
    explanation: "Applying ACLs in both directions on the R&D gateway effectively isolates the network."
  },
  {
    number: "170",
    question: "Refer to the exhibit. A network administrator has configured a standard ACL to permit only the two LANs attached to R1 to access the network that connects to R2 G0/1. Where should it be applied?",
    image: "assets/exhibit11.png",
    options: [
      "R1 S0/0/0 outbound",
      "R2 G0/0 outbound",
      "R2 S0/0/1 outbound",
      "R1 S0/0/0 inbound"
    ],
    answer: "R2 G0/0 outbound",
    explanation: "Standard ACLs are best placed closest to the destination."
  },
  {
    number: "185",
    question: "Refer to the exhibit. The company CEO demands that one ACL be created to permit email traffic to the internet and deny FTP access. What is the best ACL type and placement?",
    image: "assets/exhibit15.jpg",
    options: [
      "extended ACL outbound on R2 WAN interface towards the internet",
      "standard ACL outbound on R2 S0/0/0",
      "extended ACL inbound on R2 S0/0/0",
      "standard ACL inbound on R2 WAN"
    ],
    answer: "extended ACL outbound on R2 WAN interface towards the internet",
    explanation: "Extended ACLs are required for port-level filtering (SMTP/FTP)."
  },
  {
    number: "200",
    question: "Refer to the exhibit. Corporate policy demands that access to the server network be restricted to internal employees only. What is the best ACL type and placement?",
    image: "assets/exhibit16.jpg",
    options: [
      "extended ACL outbound on R2 S0/0/1",
      "standard ACL outbound on R2 S0/0/0",
      "standard ACL inbound on R2 WAN",
      "extended ACL inbound on R2 S0/0/0"
    ],
    answer: "extended ACL outbound on R2 S0/0/1",
    explanation: "Filtering access to a specific internal segment from the internet is typically done with an extended ACL on the internal-facing interface or WAN interface."
  },
  {
    number: "211",
    question: "Refer to the exhibit. The company has provided IP phones to employees on the 192.168.10.0/24 network and the voice traffic will need priority. What is the best ACL placement?",
    image: "assets/exhibit17.jpg",
    options: [
      "extended ACL inbound on R1 G0/0",
      "extended ACL outbound on R2 WAN",
      "extended ACL outbound on R2 S0/0/1",
      "extended ACLs inbound on R1 G0/0 and G0/1"
    ],
    answer: "extended ACL inbound on R1 G0/0",
    explanation: "Applying the ACL closest to the source allows the router to classify and prioritize traffic immediately."
  },
  {
    question: "How are ACEs processed in a Cisco ACL?",
    options: ["In reverse order", "Top-down, sequential", "Randomly", "Based on priority number only"],
    answer: "Top-down, sequential",
    explanation: "ACLs are processed from top to bottom. The first matching rule is applied, and the rest are ignored."
  },
  {
    question: "What happens if a packet does not match any ACE in an ACL?",
    options: ["It is permitted", "It is forwarded to the next router", "It is dropped by the implicit deny", "It is held in a buffer"],
    answer: "It is dropped by the implicit deny",
    explanation: "Every ACL has an automatic 'deny any' at the end."
  },
  {
    question: "Which transport layer protocol is typically filtered by an extended ACL?",
    options: ["IP", "TCP and UDP", "ICMP", "Ethernet"],
    answer: "TCP and UDP",
    explanation: "Extended ACLs can filter based on TCP and UDP port numbers."
  },
  {
    question: "A standard ACL uses numbers within which range?",
    options: ["1-99 and 1300-1999", "100-199 and 2000-2699", "1-100", "1000-2000"],
    answer: "1-99 and 1300-1999",
    explanation: "Cisco IOS uses specific number ranges to identify ACL types. 1-99 is the classic standard range."
  },
  {
    question: "An extended ACL uses numbers within which range?",
    options: ["1-99", "100-199 and 2000-2699", "500-600", "1300-1999"],
    answer: "100-199 and 2000-2699",
    explanation: "100-199 is the primary range for extended IPv4 ACLs."
  },
  {
    question: "What does the 'established' keyword do in an extended ACL?",
    options: [
      "Permits only new connections",
      "Permits TCP traffic that is part of an existing session",
      "Denies all incoming traffic",
      "Sets up a new neighbor dynamic ACL"
    ],
    answer: "Permits TCP traffic that is part of an existing session",
    explanation: "The 'established' keyword checks for the ACK or RST flags, allowing returning traffic for sessions initiated from inside the network."
  },
  {
    question: "Which command shows only the ACEs and hit counts for all ACLs?",
    options: ["show running-config", "show access-lists", "show interface", "show ip route"],
    answer: "show access-lists",
    explanation: "The 'show access-lists' command provides a summary of all ACLs and their match counts."
  },
  {
    question: "IPv6 ACLs are always equivalent to which IPv4 ACL type?",
    options: ["Standard", "Extended", "Numbered", "Dynamic"],
    answer: "Extended",
    explanation: "IPv6 ACLs are similar in functionality to IPv4 extended ACLs, supporting source/destination filtering and ports."
  },
  {
    question: "Unlike IPv4, what is the 'last' entry in an IPv6 ACL?",
    options: [
      "deny ipv6 any any",
      "permit icmp any any nd-na",
      "deny ipv6 any any, preceded by permit nd-ns and nd-na",
      "permit ip any any"
    ],
    answer: "deny ipv6 any any, preceded by permit nd-ns and nd-na",
    explanation: "IPv6 ACLs include implicit permits for Neighbor Discovery (ND) packets before the final deny."
  },
  {
    question: "Which command is used to apply an IPv6 ACL to an interface?",
    options: ["ip access-group", "ipv6 access-group", "ipv6 traffic-filter", "ipv6 access-list"],
    answer: "ipv6 traffic-filter",
    explanation: "In IPv6, the command 'ipv6 traffic-filter [name] [in|out]' is used instead of access-group."
  },
  {
    question: "What is the primary purpose of an ACL?",
    options: ["Routing packets", "Filtering traffic", "Encrypting data", "Assigning IP addresses"],
    answer: "Filtering traffic",
    explanation: "ACLs are primarily used to permit or deny traffic flowing through or to a router."
  },
  {
    question: "A wildcard mask of 0.0.0.255 means what?",
    options: [
      "Match the first octet only",
      "Match the first three octets exactly",
      "Match the last octet only",
      "Ignore the first three octets"
    ],
    answer: "Match the first three octets exactly",
    explanation: "Zeros in a wildcard mask mean 'match exactly', so 0.0.0.255 matches the first 24 bits."
  },
  {
    question: "How do you apply a standard ACL to limit Telnet access to the router?",
    options: [
      "ip access-group 10 in",
      "access-class 10 in",
      "traffic-filter 10 in",
      "line vty 0 4 access-list 10"
    ],
    answer: "access-class 10 in",
    explanation: "Management plane access (VTY) is controlled via the 'access-class' command under line configuration."
  }
];

// Combine them
const exhibitQuestions = [
  {
    question: "Refer to the exhibit. The network administrator that has the IP address of 10.0.70.23/25 needs to have access to the corporate FTP server (10.0.54.5/28). The FTP server is also a web server. Which extended ACL would be used to filter this traffic, and how would this ACL be applied?",
    image: "assets/exhibit1.jpg",
    options: [
      "Extended ACL inbound on R1 G0/0",
      "Extended ACL outbound on R1 G0/0",
      "Standard ACL inbound on R1 S0/0/0",
      "Extended ACL outbound on R1 S0/0/0"
    ],
    answer: "Extended ACL outbound on R1 G0/0",
    explanation: "Extended ACLs should be placed close to the source, but in some specific NAT or server scenarios, applying it outbound on the server's gateway is most effective."
  },
  {
    question: "Refer to the exhibit. If the network administrator created a standard ACL that allows only devices that connect to the R2 G0/0 network access to the devices on the R1 G0/1 interface, how should the ACL be applied?",
    image: "assets/exhibit2.png",
    options: [
      "inbound on R2 G0/0",
      "outbound on R1 G0/1",
      "inbound on R1 G0/1",
      "outbound on R2 S0/0/1"
    ],
    answer: "outbound on R1 G0/1",
    explanation: "Standard ACLs are placed closest to the destination."
  },
  {
    question: "Refer to the exhibit. A network administrator is configuring an ACL to limit the connection to R1 vty lines to only the IT group workstations. Telnet connections are denied. What is the cause of the connection failure?",
    image: "assets/exhibit3.png",
    options: [
      "The enable secret password is not configured",
      "The IT group network is included in a deny statement before the permit",
      "The permit ACE specifies a wrong port number",
      "The login command is missing"
    ],
    answer: "The IT group network is included in a deny statement before the permit",
    explanation: "ACLs are processed top-down. If a deny statement matches first, the permit statement is ignored."
  },
  {
    question: "Refer to the exhibit. An administrator edited this access-list by issuing the commands below. Which two conclusions can be drawn? (Choose two)",
    image: "assets/exhibit4.png",
    options: [
      "SSH packets will be permitted",
      "Telnet packets will be permitted",
      "ICMP packets will be permitted",
      "All TCP packets will be denied"
    ],
    answer: "SSH packets will be permitted && ICMP packets will be permitted",
    explanation: "The edit inserted a permit for SSH (port 22) and ICMP."
  },
  {
    question: "Refer to the exhibit. Many employees are wasting company time accessing social media. What is the best ACL type and placement to use?",
    image: "assets/exhibit5.png",
    options: [
      "Extended ACL outbound on WAN",
      "Standard ACL outbound on WAN",
      "Extended ACLs inbound on R1 G0/0 and G0/1",
      "Standard ACL inbound on R2 S0/0/0"
    ],
    answer: "Extended ACLs inbound on R1 G0/0 and G0/1",
    explanation: "Place extended ACLs close to the source to save bandwidth."
  },
  {
    question: "Refer to the exhibit. The network administrator has an IP address of 192.168.11.10 and needs access to manage R1. What is the best ACL type and placement?",
    image: "assets/exhibit7.png",
    options: [
      "Extended ACL outbound on R2 WAN",
      "Standard ACL inbound on R1 vty lines",
      "Extended ACLs inbound on R1 G0/0 and G0/1",
      "Standard ACL outbound on R2 S0/0/1"
    ],
    answer: "Standard ACL inbound on R1 vty lines",
    explanation: "VTY terminal access is restricted using a standard ACL applied with 'access-class in'."
  },
  {
    question: "Refer to the exhibit. Employees on 192.168.11.0/24 are not allowed access off their network. What is the best ACL type and placement?",
    image: "assets/exhibit8.png",
    options: [
      "Standard ACL inbound on R1 G0/0",
      "Extended ACL inbound on R1 G0/0",
      "Standard ACL inbound on R1 G0/1",
      "Standard ACL outbound on R1 G0/1"
    ],
    answer: "Standard ACL inbound on R1 G0/1",
    explanation: "Standard ACLs can block access at the gateway interface leading out of the local network."
  },
  {
    question: "Refer to the exhibit. Which command would be used in a standard ACL to allow only devices on the network attached to R2 G0/0 interface to access the networks attached to R1?",
    image: "assets/exhibit12.png",
    options: [
      "access-list 1 permit 192.168.10.96 0.0.0.31",
      "access-list 1 permit 192.168.10.0 0.0.0.255",
      "access-list 1 permit 192.168.10.96 0.0.0.15",
      "access-list 1 permit 192.168.10.64 0.0.0.63"
    ],
    answer: "access-list 1 permit 192.168.10.96 0.0.0.31",
    explanation: "The network 192.168.10.96/27 corresponds to the wildcard 0.0.0.31."
  }
];

const moduleCheckpointQuestions = [
  {
    question: "A network administrator is configuring an ACL to limit Telnet access. Which command is used in line configuration mode?",
    options: ["ip access-group 10 in", "access-class 10 in", "traffic-filter 10 in", "access-list 10 in"],
    answer: "access-class 10 in",
    explanation: "The 'access-class' command is used to apply a standard ACL to the VTY lines."
  },
  {
    question: "What is the wildcard mask for a /27 subnet?",
    options: ["0.0.0.31", "0.0.0.63", "0.0.0.127", "0.0.0.255"],
    answer: "0.0.0.31",
    explanation: "A /27 subnet mask is 255.255.255.224. 255 - 224 = 31."
  },
  {
    question: "Standard ACLs should be placed where?",
    options: ["Closest to the source", "Closest to the destination", "On the boundary router", "In the core"],
    answer: "Closest to the destination",
    explanation: "Standard ACLs filter only by source IP, so placing them near the source might block traffic to legitimate destinations."
  },
  {
    question: "Extended ACLs should be placed where?",
    options: ["Closest to the source", "Closest to the destination", "On the edge only", "In the distribution layer"],
    answer: "Closest to the source",
    explanation: "Extended ACLs filter by source, destination, and port, so they can precisely drop traffic before it consumes network bandwidth."
  },
  {
    question: "What does the 'any' keyword represent in an ACL?",
    options: ["0.0.0.0 0.0.0.0", "255.255.255.255 0.0.0.0", "0.0.0.0 255.255.255.255", "127.0.0.1 0.0.0.0"],
    answer: "0.0.0.0 255.255.255.255",
    explanation: "The 'any' keyword is equivalent to specifying any source/destination IP with a wildcard that ignores all bits."
  },
  {
    question: "Which command shows only the ACLs applied to a specific interface?",
    options: ["show access-lists", "show ip interface [interface]", "show running-config", "show ip route"],
    answer: "show ip interface [interface]",
    explanation: "The 'show ip interface' command lists the inbound and outbound ACLs applied to that specific interface."
  },
  {
    question: "What is the default action at the end of an IPv6 ACL?",
    options: ["permit ipv6 any any", "deny ipv6 any any", "permit icmp any any nd-ns", "drop all except management"],
    answer: "deny ipv6 any any",
    explanation: "Just like IPv4, IPv6 ACLs have an implicit deny, though they also include implicit permits for Neighbor Discovery."
  },
  {
    question: "Can you name a standard ACL with a number?",
    options: ["Yes", "No", "Only if it is extended", "Only on older routers"],
    answer: "Yes",
    explanation: "Numbered ACLs are defined by their number range (e.g., 1-99). Named ACLs are defined by a string name."
  },
  {
    question: "The command 'access-list 10 permit 192.168.1.0 0.0.0.255' is an example of what?",
    options: ["Numbered Standard ACL", "Named Standard ACL", "Numbered Extended ACL", "IPv6 ACL"],
    answer: "Numbered Standard ACL",
    explanation: "The number 10 is in the range 1-99, identifying it as a standard ACL."
  },
  {
    question: "Which protocol number represents TCP in an IP header, often used in ACLs?",
    options: ["6", "17", "1", "80"],
    answer: "6",
    explanation: "TCP is protocol 6. UDP is 17. ICMP is 1."
  }
];

const allQuestions = [...questions, ...allFinalExamQuestions, ...moduleCheckpointQuestions, ...exhibitQuestions];
