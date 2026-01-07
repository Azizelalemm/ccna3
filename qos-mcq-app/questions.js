const questions = [
    {
        question: "What is the term used to indicate a variation of delay?",
        options: [
            "latency",
            "serialization delay",
            "speed mismatch",
            "jitter"
        ],
        correct: [3],
        type: "single",
        explanation: "Jitter is a phenomenon caused by a variation in delay. Delay (or latency) is the time it takes for the packet to arrive at its destination. Jitter describes how the voice packets arrive at the destination at varying intervals (not in a steady, consistent stream).",
        image: null
    },
    {
        question: "A network engineer performs a ping test and receives a value that shows the time it takes for a packet to travel from a source to a destination device and return. Which term describes the value?",
        options: [
            "jitter",
            "latency",
            "priority",
            "bandwidth"
        ],
        correct: [1],
        type: "single",
        explanation: "Latency is the time it takes for a packet to travel from source to destination and back.",
        image: null
    },
    {
        question: "What role do network devices play in the IntServ QoS model?",
        options: [
            "Network devices ensure that resources are available before traffic is allowed to be sent by a host through the network.",
            "Network devices provide a best-effort approach to forwarding traffic.",
            "Network devices are configured to service multiple classes of traffic and handle traffic as it may arrive.",
            "Network devices use QoS on a hop-by-hop basis to provide excellent scalability."
        ],
        correct: [0],
        type: "single",
        explanation: "In the IntServ model, network devices ensure that resources are available before allowing traffic to be sent.",
        image: null
    },
    {
        question: "Which device would be classified as a trusted endpoint?",
        options: [
            "switch",
            "router",
            "firewall",
            "IP phone"
        ],
        correct: [3],
        type: "single",
        explanation: "Trusted endpoints are devices that have the capability to mark application traffic at Layer 2 or Layer 3. Trusted endpoints include the following: IP phones, Wireless access points, Videoconferencing gateways and systems, IP conferencing stations and more.",
        image: null
    },
    {
        question: "What is the benefit of deploying Layer 3 QoS marking across an enterprise network?",
        options: [
            "Layer 3 marking can carry the QoS information end-to-end.",
            "Layer 3 marking can carry QoS information on switches that are not IP aware.",
            "Layer 3 marking can be carried in the 802.1Q fields.",
            "Layer 3 marking can be used to carry non-IP traffic."
        ],
        correct: [0],
        type: "single",
        explanation: "Marking traffic at Layer 2 or Layer 3 is very important and will affect how traffic is treated in a network using QoS. Layer 2 marking of frames can be performed for non-IP traffic. Layer 2 marking of frames is the only QoS option available for switches that are not 'IP aware.' Layer 3 marking will carry the QoS information end-to-end.",
        image: null
    },
    {
        question: "What is the function of a QoS trust boundary?",
        options: [
            "A trust boundary identifies the location where traffic cannot be remarked.",
            "A trust boundary only allows traffic to enter if it has previously been marked.",
            "A trust boundary identifies which devices trust the marking on packets that enter a network.",
            "A trust boundary only allows traffic from trusted endpoints to enter the network."
        ],
        correct: [2],
        type: "single",
        explanation: "Network traffic is classified and marked as close to the source device as possible. The trust boundary is the location where the QoS markings on a packet are trusted as they enter an enterprise network.",
        image: null
    },
    {
        question: "What are two approaches to prevent packet loss due to congestion on an interface? (Choose two.)",
        options: [
            "Decrease buffer space.",
            "Disable queuing mechanisms.",
            "Drop lower-priority packets.",
            "Prevent bursts of traffic.",
            "Increase link capacity."
        ],
        correct: [2, 4],
        type: "multiple",
        explanation: "There are three approaches to prevent sensitive traffic from being dropped: Increase link capacity to ease or prevent congestion. Guarantee enough bandwidth and increase buffer space to accommodate bursts of traffic from fragile flows. Prevent congestion by dropping lower-priority packets before congestion occurs.",
        image: null
    },
    {
        question: "A network administrator is deploying QoS with the ability to provide a special queue for voice traffic so that voice traffic is forwarded before network traffic in other queues. Which queuing method would be the best choice?",
        options: [
            "LLQ",
            "CBWFQ",
            "WFQ",
            "FIFO"
        ],
        correct: [0],
        type: "single",
        explanation: "Low latency queuing (LLQ) allows delay-sensitive data, such as voice traffic, to be defined in a strict priority queue (PQ) and to always be sent first before any packets in any other queue are forwarded.",
        image: null
    },
    {
        question: "What are two characteristics of voice traffic? (Choose two.)",
        options: [
            "Voice traffic latency should not exceed 150 ms.",
            "Voice traffic is unpredictable and inconsistent.",
            "Voice traffic requires at least 384 kbs of bandwidth.",
            "Voice traffic consumes lots of network resources.",
            "Dropped voice packets are not retransmitted."
        ],
        correct: [0, 4],
        type: "multiple",
        explanation: "Voice traffic does not consume a lot of network resources, such as bandwidth. However, it is very sensitive to delay and dropped packets cannot be retransmitted. For good voice quality, the amount of latency should always be less than 150 milliseconds.",
        image: null
    },
    {
        question: "Which type of network traffic cannot be managed using congestion avoidance tools?",
        options: [
            "TCP",
            "ICMP",
            "IP",
            "UDP"
        ],
        correct: [3],
        type: "single",
        explanation: "Queuing and compression techniques can help to reduce and prevent UDP packet loss, but there is no congestion avoidance for User Datagram Protocol (UDP) based traffic.",
        image: null
    },
    {
        question: "When QoS is implemented in a converged network, which two factors can be controlled to improve network performance for real-time traffic? (Choose two.)",
        options: [
            "delay",
            "packet addressing",
            "jitter",
            "packet routing",
            "link speed"
        ],
        correct: [0, 2],
        type: "multiple",
        explanation: "Delay is the latency between a sending and receiving device. Jitter is the variation in the delay of the received packets. Both delay and jitter need to be controlled in order to support real-time voice and video traffic.",
        image: null
    },
    {
        question: "What type of traffic is described as requiring latency to be no more than 150 milliseconds (ms)?",
        options: [
            "voice",
            "video",
            "data"
        ],
        correct: [0],
        type: "single",
        explanation: "Voice traffic requires latency to be no more than 150 milliseconds to maintain voice quality.",
        image: null
    },
    {
        question: "What type of traffic is described as requiring latency to be no more than 400 milliseconds (ms)?",
        options: [
            "voice",
            "data",
            "video"
        ],
        correct: [2],
        type: "single",
        explanation: "Video traffic requires latency to be no more than 400 milliseconds.",
        image: null
    },
    {
        question: "What type of traffic is described as requiring at least 30 Kbps of bandwidth?",
        options: [
            "voice",
            "data",
            "video"
        ],
        correct: [0],
        type: "single",
        explanation: "Voice traffic requires at least 30 Kbps of bandwidth.",
        image: null
    },
    {
        question: "What type of traffic is described as being able to tolerate a certain amount of latency, jitter, and loss without any noticeable effects?",
        options: [
            "voice",
            "video",
            "data"
        ],
        correct: [2],
        type: "single",
        explanation: "Data traffic can tolerate a certain amount of latency, jitter, and loss without noticeable effects.",
        image: null
    },
    {
        question: "What type of traffic is described as tending to be unpredictable, inconsistent, and bursty?",
        options: [
            "Audio",
            "Video",
            "Data",
            "Voice"
        ],
        correct: [1],
        type: "single",
        explanation: "Video traffic tends to be unpredictable, inconsistent, and bursty compared to voice traffic.",
        image: null
    },
    {
        question: "What type of traffic is described as not resilient to loss?",
        options: [
            "video",
            "data",
            "voice"
        ],
        correct: [0],
        type: "single",
        explanation: "Video traffic tends to be unpredictable, inconsistent, and bursty compared to voice traffic. Compared to voice, video is less resilient to loss and has a higher volume of data per packet.",
        image: null
    },
    {
        question: "What type of traffic is described as predictable and smooth?",
        options: [
            "data",
            "video",
            "voice"
        ],
        correct: [2],
        type: "single",
        explanation: "Voice traffic is predictable and smooth.",
        image: null
    },
    {
        question: "What type of traffic is described as having a high volume of data per packet?",
        options: [
            "video",
            "voice",
            "data"
        ],
        correct: [0],
        type: "single",
        explanation: "Video traffic has a high volume of data per packet.",
        image: null
    },
    {
        question: "What type of traffic is described as consisting of traffic that requires a higher priority if interactive?",
        options: [
            "data",
            "voice",
            "video"
        ],
        correct: [0],
        type: "single",
        explanation: "Data traffic requires a higher priority if it is interactive.",
        image: null
    },
    {
        question: "What type of traffic is described as consisting of traffic that gets a lower priority if it is not mission-critical?",
        options: [
            "voice",
            "data",
            "video"
        ],
        correct: [1],
        type: "single",
        explanation: "Data traffic gets a lower priority if it is not mission-critical.",
        image: null
    },
    {
        question: "Voice packets are being received in a continuous stream by an IP phone, but because of network congestion the delay between each packet varies and is causing broken conversations. What term describes the cause of this condition?",
        options: [
            "buffering",
            "latency",
            "queuing",
            "jitter"
        ],
        correct: [3],
        type: "single",
        explanation: "Jitter is the variation in the latency or delay of received packets. When data is sent, packets are sent in a continuous stream and are spaced evenly apart. Because of network congestion, the delay between each packet can vary instead of remaining constant.",
        image: null
    },
    {
        question: "What are two characteristics of the best-effort QoS model? (Choose two.)",
        options: [
            "It allows end hosts to signal their QoS needs to the network.",
            "It uses a connection-oriented approach with QoS.",
            "It provides preferential treatment for voice packets.",
            "It does not provide a delivery guarantee for packets.",
            "It treats all network packets in the same way."
        ],
        correct: [3, 4],
        type: "multiple",
        explanation: "The best-effort QoS model provides no guarantees and it is commonly used on the Internet. The best-effort QoS model treats all network packets in the same way.",
        image: null
    },
    {
        question: "Why is QoS an important issue in a converged network that combines voice, video, and data communications?",
        options: [
            "Data communications are sensitive to jitter.",
            "Legacy equipment is unable to transmit voice and video without QoS.",
            "Voice and video communications are more sensitive to latency.",
            "Data communications must be given the first priority."
        ],
        correct: [2],
        type: "single",
        explanation: "Without any QoS mechanisms in place, time-sensitive packets, such as voice and video, will be dropped with the same frequency as email and web browsing traffic.",
        image: null
    },
    {
        question: "Which queuing algorithm has only a single queue and treats all packets equally?",
        options: [
            "CBWFQ",
            "FIFO",
            "LLQ",
            "WFQ"
        ],
        correct: [1],
        type: "single",
        explanation: "FIFO (First In First Out) has only a single queue and treats all packets equally.",
        image: null
    },
    {
        question: "How does a Cisco router using tail drop handle congestion when a traffic queue becomes full?",
        options: [
            "The router will remove the packet in the front of the queue, move all other packets forward, and insert the just arrived packet at the end.",
            "The router will drop any packet that arrives at the end of the queue.",
            "The router will remove the most recent data placed in the queue to make space for an arriving packet.",
            "The router will only drop non delay-sensitive data that is close to the end of the queue."
        ],
        correct: [1],
        type: "single",
        explanation: "Tail drop is a simple congestion management technique where the router drops any packet that arrives when the queue is already full.",
        image: null
    },
    {
        question: "For classifying packets into classes with CBWFQ, what is the purpose of configuring a maximum packet limit for a class?",
        options: [
            "to control the maximum number of packets that can be received each second on an ingress interface",
            "to control the maximum number of packets allowed in a single queue",
            "to control the maximum number of packets allowed to be discarded",
            "to control the maximum number of packets that can be forwarded each second on an egress interface"
        ],
        correct: [1],
        type: "single",
        explanation: "The maximum packet limit for a class in Class-Based Weighted Fair Queuing (CBWFQ) controls the maximum number of packets allowed in that specific class's queue.",
        image: null
    },
    {
        question: "A network engineer is selecting a QoS method to control congestion on a VPN tunnel link between the headquarters site and a branch office. Which queuing method cannot be used to classify and control VPN traffic?",
        options: [
            "FIFO",
            "LLQ",
            "CBWFQ",
            "WFQ"
        ],
        correct: [3],
        type: "single",
        explanation: "Weighted Fair Queuing (WFQ) cannot be used to classify and control VPN traffic because it cannot look into the encrypted payload of the VPN tunnel.",
        image: null
    },
    {
        question: "An administrator has mastered the use of access control lists (ACLs) and wants to deploy QoS by defining different traffic classes through the use of ACLs. Which queuing method provides this functionality?",
        options: [
            "CBWFQ",
            "WFQ",
            "FCFS",
            "FIFO"
        ],
        correct: [0],
        type: "single",
        explanation: "Class-Based Weighted Fair Queuing (CBWFQ) allows the definition of traffic classes using access control lists (ACLs).",
        image: null
    },
    {
        question: "What are two characteristics of DiffServ QoS model? (Choose two.)",
        options: [
            "can divide network traffic into classes based on business requirements",
            "the easiest QoS model to deploy",
            "delivers end to end QoS",
            "uses the Resource Reservation Protocol (RSVP) to signal QoS requirements",
            "groups all TCP flows into a single class"
        ],
        correct: [0],
        type: "multiple",
        explanation: "The Differentiated Services (DiffServ) model divides network traffic into classes based on business requirements and treats each class differently.",
        image: null
    },
    {
        question: "Which QoS model is very resource intensive and provides the highest guarantee of QoS?",
        options: [
            "IntServ",
            "DiffServ",
            "soft QoS",
            "best-effort"
        ],
        correct: [0],
        type: "single",
        explanation: "The Integrated Services (IntServ) model provides the highest guarantee of QoS but is very resource-intensive as it requires signaling and state maintenance on every hop.",
        image: null
    },
    {
        question: "In QoS models, which type of traffic is commonly provided the most preferential treatment over all other application traffic?",
        options: [
            "voice traffic",
            "web traffic",
            "email",
            "file transfers"
        ],
        correct: [0],
        type: "single",
        explanation: "Voice traffic is extremely sensitive to delay and jitter, so it is typically given the highest priority in QoS configurations.",
        image: null
    },
    {
        question: "What two fields are available in IPv4 and IPv6 headers to mark packets for QoS? (Choose two.)",
        options: [
            "Type of Service",
            "Priority",
            "Traffic Class",
            "VLAN ID",
            "Class of Service"
        ],
        correct: [0, 2],
        type: "multiple",
        explanation: "IPv4 uses the Type of Service (ToS) field, while IPv6 uses the Traffic Class field to mark packets for QoS.",
        image: null
    },
    {
        question: "Which QoS technology provides congestion avoidance by allowing TCP traffic to be throttled before buffers become full and tail drops occur?",
        options: [
            "traffic policing",
            "best-effort",
            "first-in, first-out",
            "weighted random early detection"
        ],
        correct: [3],
        type: "single",
        explanation: "Weighted Random Early Detection (WRED) provides congestion avoidance by dropping packets randomly before the queue is full, which signals TCP sources to slow down.",
        image: null
    },
    {
        question: "Refer to the exhibit. As traffic is forwarded out an egress interface with QoS treatment, which congestion avoidance technique is used?",
        options: [
            "traffic shaping",
            "weighted random early detection",
            "classification and marking",
            "traffic policing"
        ],
        correct: [3],
        type: "single",
        explanation: "Traffic policing drops or remarks traffic that exceeds a specified rate, as shown in the exhibit where traffic bursts are being cut off.",
        image: "https://itexamanswers.net/wp-content/uploads/2015/06/i288031v1n1_Traffic_Policing.png"
    },
    {
        question: "Which QoS model uses the DSCP bits to mark packets and provides 64 possible classes of service?",
        options: [
            "best-effort",
            "IntServ",
            "DiffServ",
            "FIFO"
        ],
        correct: [2],
        type: "single",
        explanation: "The DiffServ model uses the 6-bit Differentiated Services Code Point (DSCP) field in the IP header, allowing for 64 different classes of service.",
        image: null
    },
    {
        question: "Which QoS technique retains excess packets in a separate queue for later transmission?",
        options: [
            "classifying",
            "shaping",
            "queuing",
            "marking"
        ],
        correct: [1],
        type: "single",
        explanation: "Traffic shaping buffers excess packets in a queue and sends them later at a steady rate, unlike policing which drops them.",
        image: null
    }
];
