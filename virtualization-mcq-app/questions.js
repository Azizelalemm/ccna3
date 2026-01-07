const questions = [
    {
        "id": 1,
        "question": "A company uses a cloud-based payroll system. Which cloud computing technology is this company using?",
        "options": ["infrastructure as a service (IaaS)", "wireless as a service (WaaS)", "software as a service (SaaS)", "browser as a service (BaaS)"],
        "correct": [2],
        "type": "single",
        "explanation": "Software as a service (SaaS) is when applications are hosted by a provider and made available to customers over the internet. A cloud-based payroll system is a classic example of SaaS.",
        "image": null
    },
    {
        "id": 2,
        "question": "For a data center, what is the difference in the server virtualization data traffic compared with the traditional client-server model?",
        "options": ["There is more data traffic flowing from virtual servers to clients.", "Data traffic from clients will be routed to multiple virtual servers.", "There are significant data exchanges between virtual servers.", "More network control traffic is generated between virtual servers and clients."],
        "correct": [2],
        "type": "single",
        "explanation": "With server virtualization, traffic in a data center contains a considerable amount of data exchanges between virtual servers (referred to as East-West traffic).",
        "image": null
    },
    {
        "id": 3,
        "question": "Which component in a traditional infrastructure device provides Layer 2 and Layer 3 functions to create data paths within a network?",
        "options": ["forwarding information base", "control plane", "adjacency table", "data plane"],
        "correct": [1],
        "type": "single",
        "explanation": "The control plane contains Layer 2 and Layer 3 route forwarding mechanisms that construct loop-free paths within a network.",
        "image": null
    },
    {
        "id": 4,
        "question": "Which network traffic management technology is a basic element in SDN implementations?",
        "options": ["OpenStack", "OpenFlow", "Interface to the Routing System", "IEEE 802.1aq"],
        "correct": [1],
        "type": "single",
        "explanation": "OpenFlow is the original and widely implemented southbound API for SDN, used to manage traffic between the controller and network devices.",
        "image": null
    },
    {
        "id": 5,
        "question": "Which two technologies are core components of Cisco ACI architecture? (Choose two.)",
        "options": ["Application Network Profile", "Application Policy Infrastructure Controller", "OpenFlow enabled switches", "Interface to the Routing System", "Transparent Interconnection of Lots of Links"],
        "correct": [0, 1],
        "type": "multiple",
        "explanation": "The core components of Cisco ACI are the Application Network Profile (ANP), Application Policy Infrastructure Controller (APIC), and Cisco Nexus 9000 switches.",
        "image": null
    },
    {
        "id": 6,
        "question": "Which Cloud computing service would be best for a new organization that cannot afford physical servers and networking equipment and must purchase network services on-demand?",
        "options": ["ITaaS", "PaaS", "Iaas", "SaaS"],
        "correct": [2],
        "type": "single",
        "explanation": "Infrastructure as a service (IaaS) provides on-demand infrastructure where users can install any platform as needed, avoiding the cost of physical hardware.",
        "image": null
    },
    {
        "id": 7,
        "question": "Which services are provided by a private cloud?",
        "options": ["encrypted data storage in cloud computing", "secure communications between sensors and actuators", "online services to trusted vendors", "multiple internal IT services in an enterprise"],
        "correct": [3],
        "type": "single",
        "explanation": "A private cloud is a cloud computing infrastructure used solely for an organization's internal IT services.",
        "image": null
    },
    {
        "id": 8,
        "question": "What are two reasons an organization might use cloud computing? (Choose two.)",
        "options": ["enables global access to corporate data", "provides power and physical plants capable of meeting increased requirements", "enables connectivity between disparate networks", "reduces the time needed for maintenance windows", "increases corporate use of technology resources"],
        "correct": [0, 1],
        "type": "multiple",
        "explanation": "Common reasons to use cloud computing include global access to data, outsourced services, and reduced costs for physical plant requirements like electricity and cooling.",
        "image": null
    },
    {
        "id": 9,
        "question": "What is a characteristic of data flow processing in SDN?",
        "options": ["The SDN controller attaches an entry to each packet to identify the flow.", "The SDN controller routes a data flow first and the data plane will use policies to permit or deny the flow.", "Each data flow through the network must be approved by the SDN controller first.", "OpenStack is used to construct the entry in switches to facilitate data forwarding."],
        "correct": [2],
        "type": "single",
        "explanation": "In SDN, each data flow must first get permission from the SDN controller, which then adds an entry for the flow in the switches along the path.",
        "image": null
    },
    {
        "id": 10,
        "question": "What are three abstraction layers of a computer system? (Choose three.)",
        "options": ["firmware", "network", "hardware", "services", "security", "data"],
        "correct": [0, 2, 3],
        "type": "multiple",
        "explanation": "Computer system abstraction layers include Hardware, Firmware, Assembler, Kernel, OS, and Services.",
        "image": null
    },
    {
        "id": 11,
        "question": "In software defined network architecture, what function is removed from network devices and performed by an SDN controller?",
        "options": ["control plane", "security", "data plane", "application policies"],
        "correct": [0],
        "type": "single",
        "explanation": "In SDN, the control plane function is removed from each network device and performed by a centralized controller.",
        "image": null
    },
    {
        "id": 12,
        "question": "Which term describes the data exchanges between virtual servers in a data center?",
        "options": ["backbone traffic", "north-south traffic", "vertical traffic", "east-west traffic"],
        "correct": [3],
        "type": "single",
        "explanation": "East-West traffic refers to data exchanges between virtual servers within a data center.",
        "image": null
    },
    {
        "id": 13,
        "question": "How is the control plane modified to operate with network virtualization?",
        "options": ["The control plane on each device is interconnected to a dedicated high- speed network.", "A hypervisor is installed in each device to allow multiple instances of the control plane.", "The control plane function is consolidated into a centralized controller.", "Control plane redundancy is added to each network device."],
        "correct": [2],
        "type": "single",
        "explanation": "Network virtualization consolidates the control plane function into a centralized controller that communicates with each network device.",
        "image": null
    },
    {
        "id": 14,
        "question": "Which Cloud computing service would be best for an organization that needs to collaboratively create applications and deliver them over the web?",
        "options": ["SaaS", "IaaS", "ITaaS", "PaaS"],
        "correct": [3],
        "type": "single",
        "explanation": "Platform as a service (PaaS) provides a collaborative environment for developers to create software and host applications through a cloud provider.",
        "image": null
    },
    {
        "id": 15,
        "question": "Which of the following is the term for the extension of the internet structure to billions of connected devices?",
        "options": ["BYOD", "Digitization", "IoT", "M2M"],
        "correct": [2],
        "type": "single",
        "explanation": "The Internet of Things (IoT) denotes the billions of electronic devices now able to connect to data networks and the internet.",
        "image": null
    },
    {
        "id": 16,
        "question": "Which cloud computing service would provide the use of network hardware such as routers and switches for a particular company?",
        "options": ["Browser as a service (BaaS)", "Infrastructure as a service (IaaS)", "Software as a service (SaaS)", "Wireless as a service (WaaS)"],
        "correct": [1],
        "type": "single",
        "explanation": "Infrastructure as a service (IaaS) provides access to network equipment, virtualized services, and supporting infrastructure.",
        "image": null
    },
    {
        "id": 17,
        "question": "What technology allows users to access data anywhere and at any time?",
        "options": ["cloud computing", "data analytics", "micromarketing", "virtualization"],
        "correct": [0],
        "type": "single",
        "explanation": "Cloud computing enables access to data anywhere and at any time by hosting it on remote servers accessible via the internet.",
        "image": null
    },
    {
        "id": 18,
        "question": "Which cloud model provides services for a specific organization or entity?",
        "options": ["community cloud", "hybrid cloud", "private cloud", "public cloud"],
        "correct": [2],
        "type": "single",
        "explanation": "A private cloud's applications and services are intended for a specific organization or entity.",
        "image": null
    },
    {
        "id": 19,
        "question": "What is a benefit of virtualization?",
        "options": ["guarantee of power", "improvement of business practices", "supply of consistent air flow", "support of live migration"],
        "correct": [3],
        "type": "single",
        "explanation": "Virtualization supports advanced features like live migration, which increases server uptime and reliability.",
        "image": null
    },
    {
        "id": 20,
        "question": "What is a difference between the functions of cloud computing and virtualization?",
        "options": ["Cloud computing provides services on web-based access, whereas virtualization provides services on data access through virtualized internet connections.", "Cloud computing requires hypervisor technology, whereas virtualization is a fault-tolerance technology.", "Cloud computing separates the application from the hardware, whereas virtualization separates the OS from the underlying hardware.", "Cloud computing utilizes data center technology, whereas virtualization is not used in data centers."],
        "correct": [2],
        "type": "single",
        "explanation": "Virtualization separates the OS from the hardware, while cloud computing separates the application from the hardware.",
        "image": null
    },
    {
        "id": 21,
        "question": "Which of the following applies to a Type 2 hypervisor?",
        "options": ["best suited for enterprise environments", "does not require management console software", "has direct access to server hardware resources", "installs directly on hardware"],
        "correct": [1],
        "type": "single",
        "explanation": "Type 2 hypervisors do not require separate management console software, making them popular for consumers and individual use.",
        "image": null
    },
    {
        "id": 22,
        "question": "Which is a characteristic of a Type 1 hypervisor?",
        "options": ["best suited for consumers and not for an enterprise environment", "does not require management console software", "installed directly on a server", "installed on an existing operating system"],
        "correct": [2],
        "type": "single",
        "explanation": "A Type 1 hypervisor (bare metal) is installed directly on the server hardware, providing direct access to resources for better performance.",
        "image": null
    },
    {
        "id": 23,
        "question": "Which technology virtualizes the control plane and moves it to a centralized controller?",
        "options": ["cloud computing", "fog computing", "IaaS", "SDN"],
        "correct": [3],
        "type": "single",
        "explanation": "Software-defined networking (SDN) virtualizes the control plane by moving it from individual devices to a central SDN controller.",
        "image": null
    },
    {
        "id": 24,
        "question": "Which two layers of the OSI model are associated with SDN network control plane functions that make forwarding decisions? (Choose two.)",
        "options": ["Layer 1", "Layer 2", "Layer 3", "Layer 4", "Layer 5"],
        "correct": [1, 2],
        "type": "multiple",
        "explanation": "The control plane manages Layer 2 (switching) and Layer 3 (routing) forwarding mechanisms.",
        "image": null
    },
    {
        "id": 25,
        "question": "Which type of hypervisor would most likely be used in a data center?",
        "options": ["Nexus 9000 switch", "Oracle VM VirtualBox", "Type 1", "Type 2"],
        "correct": [2],
        "type": "single",
        "explanation": "Type 1 hypervisors (bare metal) are the standard for enterprise servers and data centers due to their efficiency and scalability.",
        "image": null
    },
    {
        "id": 26,
        "question": "Which type of hypervisor would most likely be used by a consumer?",
        "options": ["Nexus 9000 switch", "Oracle VM VirtualBox", "Type 1", "Type 2"],
        "correct": [3],
        "type": "single",
        "explanation": "Type 2 (hosted) hypervisors like Oracle VM VirtualBox are popular with consumers for running virtual machines on top of an existing OS.",
        "image": null
    },
    {
        "id": 27,
        "question": "What component is considered the brains of the ACI architecture and translates application policies?",
        "options": ["Application Network Profile endpoints", "Application Policy Infrastructure Controller", "hypervisor", "Nexus 9000 switch"],
        "correct": [1],
        "type": "single",
        "explanation": "The Application Policy Infrastructure Controller (APIC) is the 'brains' of Cisco ACI, managing the fabric and translating policies into network configurations.",
        "image": null
    }
];
