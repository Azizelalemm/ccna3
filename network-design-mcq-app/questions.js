const questions = [
    {
        question: "As the network administrator you have been asked to implement EtherChannel on the corporate network. What does this configuration consist of?",
        options: [
            "providing redundant links that dynamically block or forward traffic",
            "grouping two devices to share a virtual IP address",
            "grouping multiple physical ports to increase bandwidth between two switches",
            "providing redundant devices to allow traffic to flow in the event of device failure"
        ],
        correct: [2],
        type: "single",
        explanation: "EtherChannel is utilized on a network to increase speed capabilities by grouping multiple physical ports into one or more logical EtherChannel links between two switches. STP is used to provide redundant links that dynamically block or forward traffic between switches. FHRPs are used to group physical devices to provide traffic flow in the event of failure.",
        image: null
    },
    {
        question: "What is a definition of a two-tier LAN network design?",
        options: [
            "access and core layers collapsed into one tier, and the distribution layer on a separate tier",
            "distribution and core layers collapsed into one tier, and the access layer on a separate tier",
            "access, distribution, and core layers collapsed into one tier, with a separate backbone layer",
            "access and distribution layers collapsed into one tier, and the core layer on a separate tier"
        ],
        correct: [1],
        type: "single",
        explanation: "Maintaining three separate network tiers is not always required or cost-efficient. All network designs require an access layer, but a two-tier design can collapse the distribution and core layers into one layer to serve the needs of a small location with few users.",
        image: null
    },
    {
        question: "What network design would contain the scope of disruptions on a network should a failure occur?",
        options: [
            "the reduction in the number of redundant devices and connections in the network core",
            "the installation of only enterprise class equipment throughout the network",
            "the deployment of distribution layer switches in pairs and the division of access layer switch connections between them",
            "the configuration of all access layer devices to share a single gateway"
        ],
        correct: [2],
        type: "single",
        explanation: "One way to contain the impact of a failure on the network is to implement redundancy. One way this is accomplished is by deploying redundant distribution layer switches and dividing the access layer switch connections between the redundant distribution layer switches. This creates what is called a switch block. Failures in a switch block are contained to that block and do not bring down the whole network.",
        image: null
    },
    {
        question: "Which action should be taken when planning for redundancy on a hierarchical network design?",
        options: [
            "add alternate physical paths for data to traverse the network",
            "continually purchase backup equipment for the network",
            "implement STP portfast between the switches on the network",
            "immediately replace a non-functioning module, service or device on a network"
        ],
        correct: [0],
        type: "single",
        explanation: "One method of implementing redundancy is path redundancy, installing alternate physical paths for data to traverse the network. Redundant links in a switched network supports high availability and can be used for load balancing, reducing congestion on the network.",
        image: null
    },
    {
        question: "What are two benefits of extending access layer connectivity to users through a wireless medium? (Choose two.)",
        options: [
            "increased flexibility",
            "increased network management options",
            "decreased number of critical points of failure",
            "reduced costs",
            "increased bandwidth availability"
        ],
        correct: [0, 3],
        type: "multiple",
        explanation: "Wireless connectivity at the access layer provides increased flexibility, reduced costs, and the ability to grow and adapt to changing business requirements. Utilizing wireless routers and access points can provide an increase in the number of central points of failure. Wireless routers and access points will not provide an increase in bandwidth availability.",
        image: null
    },
    {
        question: "What is a basic function of the Cisco Borderless Architecture access layer?",
        options: [
            "aggregates Layer 2 broadcast domains",
            "provides access to the user",
            "aggregates Layer 3 routing boundaries",
            "provides fault isolation"
        ],
        correct: [1],
        type: "single",
        explanation: "A function of the Cisco Borderless Architecture access layer is providing network access to the users. Layer 2 broadcast domain aggregation, Layer 3 routing boundaries aggregation, and high availability are distribution layer functions. The core layer provides fault isolation and high-speed backbone connectivity.",
        image: null
    },
    {
        question: "Which characteristic would most influence a network design engineer to select a multilayer switch over a Layer 2 switch?",
        options: [
            "ability to have multiple forwarding paths through the switched network based on VLAN number(s)",
            "ability to build a routing table",
            "ability to provide power to directly-attached devices and the switch itself",
            "ability to aggregate multiple ports for maximum data throughput"
        ],
        correct: [1],
        type: "single",
        explanation: "Multilayer switches, also known as Layer 3 switches, can route and build a routing table. This capability is required in a multi-VLAN network and would influence the network designer to select a multilayer switch. The other options are features also available on Layer 2 switches, so they would not influence the decision to select a multilayer switch.",
        image: null
    },
    {
        question: "What are the three layers of the switch hierarchical design model? (Choose three.)",
        options: [
            "distribution",
            "network access",
            "data link",
            "enterprise",
            "access",
            "core"
        ],
        correct: [0, 4, 5],
        type: "multiple",
        explanation: "The access layer is the lowest layer and it provides network access to users. The distribution layer has many functions, but it aggregates data from the access layer, provides filtering, policy control, and sets Layer 3 routing boundaries. The core layer provides high speed connectivity.",
        image: null
    },
    {
        question: "Refer to the exhibit. Which devices exist in the failure domain when switch S3 loses power?",
        options: [
            "S4 and PC_2",
            "PC_3 and PC_2",
            "PC_3 and AP_2",
            "S1 and S4",
            "AP_2 and AP_1"
        ],
        correct: [2],
        type: "single",
        explanation: "A failure domain is the area of a network that is impacted when a critical device such as switch S3 has a failure or experiences problems.",
        image: "https://itexamanswers.net/wp-content/uploads/2019/12/i278658v1n1_222708.png"
    },
    {
        question: "A network designer is considering whether to implement a switch block on the company network. What is the primary advantage of deploying a switch block?",
        options: [
            "This is network application software that prevents the failure of a single network device.",
            "The failure of a switch block will not impact all end users.",
            "This is a security feature that is available on all new Catalyst switches.",
            "A single core router provides all the routing between VLANs."
        ],
        correct: [1],
        type: "single",
        explanation: "The configuration of a switch block provides redundancy so that the failure of a single network device generally has little or no effect on end users.",
        image: null
    },
    {
        question: "Match the functions to the corresponding layers. (Not all options are used.)",
        options: [
            "Access Layer - provides network access to users",
            "Distribution Layer - aggregates Layer 2 broadcast domains",
            "Core Layer - provides high-speed backbone connectivity"
        ],
        correct: [0, 1, 2],
        type: "multiple",
        explanation: "The Access Layer provides network access to users. The Distribution Layer aggregates Layer 2 broadcast domains. The Core Layer provides high-speed backbone connectivity.",
        image: null
    },
    {
        question: "Match the borderless switched network guideline description to the principle. (Not all options are used.)",
        options: [
            "Hierarchical - facilitates understanding the role of each device at every tier, simplifies deployment, operation, and management, and reduces fault domains at every tier",
            "Modularity - allows seamless network expansion and integrated service enablement on an on-demand basis",
            "Resiliency - satisfies user expectations for keeping the network always on",
            "Flexibility - allows intelligent traffic load sharing by using all network resources"
        ],
        correct: [0, 1, 2, 3],
        type: "multiple",
        explanation: "Hierarchical facilitates understanding the role of each device. Modularity allows seamless network expansion. Resiliency keeps the network always on. Flexibility allows intelligent traffic load sharing.",
        image: null
    },
    {
        question: "Which cost-effective physical network topology design is recommended when building a three-tier campus network that connects three buildings?",
        options: [
            "mesh",
            "dual ring",
            "extended star",
            "bus"
        ],
        correct: [2],
        type: "single",
        explanation: "For efficiency, scalability, and cost-effectiveness, building an extended star topology from a centralized site to all other campus sites is recommended.",
        image: null
    },
    {
        question: "How much traffic is a 48-port gigabit switch capable of switching when operating at full wire speed?",
        options: [
            "48 Gb/s, by providing full bandwidth to each port",
            "1 Gb/s, because data can only be forwarded from one port at a time",
            "44 Gb/s, due to overhead requirements",
            "24 Gb/s, because this is the maximum forwarding rate on Cisco switches"
        ],
        correct: [0],
        type: "single",
        explanation: "A switch operating at full wire speed is capable of switching the cumulative amount of each port on the switch. A 48-port gigabit switch could forward (48 x 1 Gb/s = 48 Gb/s) of data.",
        image: null
    },
    {
        question: "What is the term that is used for the area of a network that is affected when a device or network service experiences problems?",
        options: [
            "collision domain",
            "user domain",
            "failure domain",
            "broadcast domain"
        ],
        correct: [2],
        type: "single",
        explanation: "A failure domain is a portion of the network that is affected when a device or service fails or experiences problems.",
        image: null
    },
    {
        question: "Which type of router would an enterprise use to allow customers to access content anytime and anyplace, regardless of whether they are at home or work?",
        options: [
            "branch routers",
            "network edge routers",
            "modular routers",
            "service provider routers"
        ],
        correct: [1],
        type: "single",
        explanation: "Network edge routers provide customer interactivity, personalization, and mobility.",
        image: null
    },
    {
        question: "Which design feature will limit the size of a failure domain in an enterprise network?",
        options: [
            "the purchase of enterprise equipment that is designed for large traffic volume",
            "the installation of redundant power supplies",
            "the use of a collapsed core design",
            "the use of the building switch block approach"
        ],
        correct: [3],
        type: "single",
        explanation: "In order to best limit the size of a failure domain, routers or multilayer switches can be deployed in pairs (switch block approach).",
        image: null
    },
    {
        question: "What is a function of the distribution layer?",
        options: [
            "fault isolation",
            "network access to the user",
            "high-speed backbone connectivity",
            "interconnection of large-scale networks in wiring closets"
        ],
        correct: [3],
        type: "single",
        explanation: "The distribution layer interacts between the access layer and the core by aggregating access layer connections in wiring closets.",
        image: null
    },
    {
        question: "What is the function of PoE pass-through?",
        options: [
            "allows switches, phones, and wireless access points to receive power over existing Ethernet cables from an upstream switch",
            "allows a multilayer switch to forward IP packets at a rate close to that of Layer 2 switching by bypassing the CPU",
            "allows multiple physical switch ports to be aggregated together and act as a single logical to increase bandwidth on trunk links",
            "allows a switch to disable redundant Layer 2 paths in the topology to prevent Layer 2 loops"
        ],
        correct: [0],
        type: "single",
        explanation: "PoE pass-through allows a switch to receive power from an upstream switch and pass it through to PoE devices.",
        image: null
    },
    {
        question: "What is a collapsed core in a network design?",
        options: [
            "a combination of the functionality of the access, distribution, and core layers",
            "a combination of the functionality of the access and distribution layers",
            "a combination of the functionality of the distribution and core layers",
            "a combination of the functionality of the access and core layers"
        ],
        correct: [2],
        type: "single",
        explanation: "In smaller networks, the three-layer division of functional layers is collapsed into two layers, with the core and distribution layers combined to form a collapsed core.",
        image: null
    },
    {
        question: "What is the name of the layer in the Cisco borderless switched network design that is considered to be the backbone used for high-speed connectivity and fault isolation?",
        options: [
            "network",
            "core",
            "data link",
            "access"
        ],
        correct: [1],
        type: "single",
        explanation: "The core layer is called the backbone and core switches commonly have high-speed redundant connections.",
        image: null
    },
    {
        question: "Which technology is required when switched networks are designed to include redundant links?",
        options: [
            "Spanning Tree Protocol",
            "virtual LANs",
            "virtual private networks",
            "link aggregation"
        ],
        correct: [0],
        type: "single",
        explanation: "Spanning Tree Protocol (STP) is required when switched networks include redundant Layer 2 links.",
        image: null
    },
    {
        question: "Which feature could be used in a network design to increase the bandwidth by combining multiple physical links into a single logical link?",
        options: [
            "trunk ports",
            "VLANs",
            "subinterfaces",
            "EtherChannel"
        ],
        correct: [3],
        type: "single",
        explanation: "EtherChannel provides the ability to combine multiple physical links into a single logical link.",
        image: null
    },
    {
        question: "Which statement describes a characteristic of Cisco Catalyst 2960 switches?",
        options: [
            "New Cisco Catalyst 2960-C switches support PoE pass-through.",
            "They are best used as distribution layer switches.",
            "They do not support an active switched virtual interface (SVI) with IOS versions prior to 15.x.",
            "They are modular switches."
        ],
        correct: [0],
        type: "single",
        explanation: "New Cisco Catalyst 2960-C switches support PoE pass-through.",
        image: null
    },
    {
        question: "Which network design solution will best extend access layer connectivity to host devices?",
        options: [
            "implementing wireless connectivity",
            "implementing redundancy",
            "implementing EtherChannel",
            "implementing routing protocols"
        ],
        correct: [0],
        type: "single",
        explanation: "Wireless connectivity provides network access to a large number of users at the access layer.",
        image: null
    },
    {
        question: "What is a basic function of the Cisco Borderless Networks architecture distribution layer?",
        options: [
            "Acting as a backbone",
            "Aggregating all the campus blocks",
            "Aggregating Layer 2 and Layer 3 routing boundaries",
            "Providing access to end-user devices"
        ],
        correct: [2],
        type: "single",
        explanation: "One of the basic functions of the distribution layer is to perform routing between different VLANs and aggregare Layer 2/3 boundaries.",
        image: null
    },
    {
        question: "Which two previously independent technologies should a network administrator attempt to combine after choosing to upgrade to a converged network infrastructure? (Choose two.)",
        options: [
            "Electrical system",
            "Mobile cell phone traffic",
            "Scanners and printers",
            "User data traffic",
            "VoIP phone traffic"
        ],
        correct: [3, 4],
        type: "multiple",
        explanation: "A converged network provides a single infrastructure that combines voice, video, and data.",
        image: null
    },
    {
        question: "A local law firm is redesigning the company network so that all 20 employees can be connected to a LAN and to the internet. The law firm would prefer a low-cost and easy solution for the project. What type of switch should be selected?",
        options: [
            "fixed configuration",
            "modular configuration",
            "stackable configuration",
            "data center switch"
        ],
        correct: [0],
        type: "single",
        explanation: "A fixed-configuration switch would meet all the requirements of the law firm in this example (low cost, simple).",
        image: null
    },
    {
        question: "What is one function of a Layer 2 switch?",
        options: [
            "determining which interface is used to forward a frame, based on the destination MAC address",
            "duplicating the electrical signal of each frame to every port",
            "forwarding data based on logical addressing",
            "learning the port assigned to a host by examining the destination MAC address"
        ],
        correct: [0],
        type: "single",
        explanation: "To forward a frame onward, the switch examines the destination MAC address, looks in the MAC address table for a port number associated with that destination MAC address, and sends it to the specific port.",
        image: null
    },
    {
        question: "Which network device can be used to eliminate collisions on an Ethernet network?",
        options: [
            "Hub",
            "NIC",
            "Switch",
            "Wireless access point"
        ],
        correct: [2],
        type: "single",
        explanation: "A switch provides microsegmentation so that no other devices compete for the same Ethernet network bandwidth.",
        image: null
    },
    {
        question: "Which type of address does a switch use to build the MAC address table?",
        options: [
            "Destination IP address",
            "Destination MAC address",
            "Source IP address",
            "Source MAC address"
        ],
        correct: [3],
        type: "single",
        explanation: "When a switch receives a frame with a source MAC address that is not in the MAC address table, the switch adds that MAC address to the table and maps that address to a specific port.",
        image: null
    },
    {
        question: "What are two reasons a network administrator would segment a network with a Layer 2 switch? (Choose two.)",
        options: [
            "To create fewer collision domains",
            "To create more broadcast domains",
            "To eliminate virtual circuits",
            "To enhance user bandwidth",
            "To isolate traffic between segments"
        ],
        correct: [3, 4],
        type: "multiple",
        explanation: "Segmentation increases available bandwidth per user and isolates traffic (collision domains).",
        image: null
    },
    {
        question: "Which statement describes the microsegmentation feature of a LAN switch?",
        options: [
            "All ports inside the switch form one collision domain.",
            "Each port forms a collision domain.",
            "Frame collisions are forwarded.",
            "The switch does not forward broadcast frames."
        ],
        correct: [1],
        type: "single",
        explanation: "When a LAN switch with the microsegmentation feature is used, each port represents a segment, which in turns forms a collision domain.",
        image: null
    },
    {
        question: "A _______________ network is one that uses the same infrastructure to carry voice, data, and video signals.",
        options: [
            "converged",
            "switched",
            "routed",
            "diverged"
        ],
        correct: [0],
        type: "single",
        explanation: "A converged network carries voice, data, and video on the same infrastructure.",
        image: null
    },
    {
        question: "In the Cisco enterprise architecture, which two functional parts of the network are combined to form a collapsed core design? (Choose two.)",
        options: [
            "Access layer",
            "Core layer",
            "Distribution layer",
            "Enterprise edge",
            "Provider edge"
        ],
        correct: [1, 2],
        type: "multiple",
        explanation: "In a collapsed core, the core and distribution layers are combined.",
        image: null
    },
    {
        question: "Which statement describes Cisco Meraki switches?",
        options: [
            "They are campus LAN switches that perform the same functions as Cisco 2960 switches.",
            "They are cloud-managed access switches that enable virtual stacking of switches.",
            "They are service provider switches that aggregate traffic at the edge of the network.",
            "They promote infrastructure scalability, operational continuity, and transport flexibility."
        ],
        correct: [1],
        type: "single",
        explanation: "Cisco Meraki cloud-managed access switches enable virtual stacking of switches.",
        image: null
    },
    {
        question: "What term is used to describe the thickness or height of a switch?",
        options: [
            "Domain size",
            "Module size",
            "Port density",
            "Rack unit"
        ],
        correct: [3],
        type: "single",
        explanation: "The thickness of a switch is measured in rack units.",
        image: null
    },
    {
        question: "What are two functions of a router? (Choose two.)",
        options: [
            "It connects multiple IP networks.",
            "It controls the flow of data via the use of Layer 2 addresses.",
            "It determines the best path for sending packets.",
            "It increases the size of the broadcast domain.",
            "It manages the VLAN database."
        ],
        correct: [0, 2],
        type: "multiple",
        explanation: "Routers connect multiple IP networks and determine the best path for packet delivery.",
        image: null
    }
];
