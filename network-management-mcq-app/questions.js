const questions = [
    {
        question: "What configuration scenario would offer the most protection to SNMP get and set messages?",
        options: [
            "SNMPv2 for in-band management with read-write community strings",
            "SNMPv1 with out-of-band management in a private subnet",
            "SNMPv3 configured with the auth security level",
            "SNMP community strings"
        ],
        correct: [2],
        type: "single",
        explanation: "SNMPv3 supports authentication and encryption with the auth and priv security levels. SNMPv1 and SNMPv2 do not support authentication or encryption. Using a default community string is not secure because the default string of 'public' is well known and would allow anyone with SNMP systems to read device MIBs.",
        image: null
    },
    {
        question: "Refer to the exhibit. The network administrator enters these commands into the R1 router: R1# copy running-config tftp Address or name of remote host [ ]? When the router prompts for an address or remote host name, what IP address should the administrator enter at the prompt?",
        options: [
            "192.168.9.254",
            "192.168.10.2",
            "192.168.11.252",
            "192.168.11.254",
            "192.168.10.1"
        ],
        correct: [1],
        type: "single",
        explanation: "The requested address is the address of the TFTP server. A TFTP server is an application that can run on a multitude of network devices including a router, server, or even a networked PC.",
        image: "https://itexamanswers.net/wp-content/uploads/2019/12/i283561v1n1_208760.jpg"
    },
    {
        question: "The command ntp server 10.1.1.1 is issued on a router. What impact does this command have?",
        options: [
            "determines which server to send system log files to",
            "synchronizes the system clock with the time source with IP address 10.1.1.1",
            "identifies the server on which to store backup configurations",
            "ensures that all logging will have a time stamp associated with it"
        ],
        correct: [1],
        type: "single",
        explanation: "The ntp server ip-address global configuration command configures the NTP server for IOS devices.",
        image: null
    },
    {
        question: "What are three functions provided by the syslog service? (Choose three.)",
        options: [
            "to select the type of logging information that is captured",
            "to periodically poll agents for data",
            "to provide statistics on packets that are flowing through a Cisco device",
            "to provide traffic analysis",
            "to gather logging information for monitoring and troubleshooting",
            "to specify the destinations of captured messages"
        ],
        correct: [0, 4, 5],
        type: "multiple",
        explanation: "There are three primary functions provided by the syslog service: 1. gathering logging information 2. selection of the type of information to be logged 3. selection of the destination of the logged information",
        image: null
    },
    {
        question: "What is the function of the MIB element as part of a network management system?",
        options: [
            "to collect data from SNMP agents",
            "to send and retrieve network management information",
            "to change configurations on SNMP agents",
            "to store data about a device"
        ],
        correct: [3],
        type: "single",
        explanation: "The Management Information Base (MIB) resides on a networking device and stores operational data about the device. The SNMP manager can collect information from SNMP agents. The SNMP agent provides access to the information.",
        image: null
    },
    {
        question: "Which statement describes SNMP operation?",
        options: [
            "An SNMP agent that resides on a managed device collects information about the device and stores that information remotely in the MIB that is located on the NMS.",
            "A set request is used by the NMS to change configuration variables in the agent device.",
            "An NMS periodically polls the SNMP agents that are residing on managed devices by using traps to query the devices for data.",
            "A get request is used by the SNMP agent to query the device for data."
        ],
        correct: [1],
        type: "single",
        explanation: "An SNMP agent that resides on a managed device collects and stores information about the device and its operation. This information is stored by the agent locally in the MIB. An NMS periodically polls the SNMP agents that are residing on managed devices by using the get request to query the devices for data.",
        image: null
    },
    {
        question: "A network manager wants to add a time to log messages so that there is record of when the message was generated. What command should the administrator use on a Cisco router?",
        options: [
            "show cdp interface",
            "ntp server 10.10.14.9",
            "service timestamps log datetime",
            "clock timezone PST -7"
        ],
        correct: [2],
        type: "single",
        explanation: "The service timestamps log datetime command adds timestamps to log messages.",
        image: null
    },
    {
        question: "A network manager wants lists the contents of flash. What command should the administrator use on a Cisco router?",
        options: [
            "show file systems",
            "dir",
            "lldp enable",
            "service timestamps log datetime"
        ],
        correct: [1],
        type: "single",
        explanation: "The dir command lists the contents of flash memory.",
        image: null
    },
    {
        question: "A network manager wants to determine the size of the Cisco IOS image file on the networking device. What command should the administrator use on a Cisco router?",
        options: [
            "show flash:0",
            "copy flash: tftp:",
            "config-register 0x2102",
            "confreg 0x2142"
        ],
        correct: [0],
        type: "single",
        explanation: "The show flash:0 command displays information about flash memory including file sizes.",
        image: null
    },
    {
        question: "A network manager wants to view the amount of available and free memory, the type of file system, and its permissions. What command should the administrator use on a Cisco router?",
        options: [
            "ntp server 10.10.14.9",
            "lldp enable",
            "clock timezone PST -7",
            "show file systems"
        ],
        correct: [3],
        type: "single",
        explanation: "The show file systems command displays detailed information about file systems including available space and permissions.",
        image: null
    },
    {
        question: "A network manager wants to configure the router to load a new image from flash during bootup. What command should the administrator use on a Cisco router?",
        options: [
            "copy flash: tftp:",
            "boot system",
            "clock set 14:25:00 nov 13 2018",
            "copy tftp startup-config"
        ],
        correct: [1],
        type: "single",
        explanation: "The boot system command is used to specify the IOS image to load during boot.",
        image: null
    },
    {
        question: "A network manager wants to ensure that the device will ignore the startup config file during startup and bypass the required passwords. What command should the administrator use on a Cisco router?",
        options: [
            "copy usbflash0:/R1-Config",
            "copy running-config tftp",
            "confreg 0x2142",
            "config-register 0x2102"
        ],
        correct: [2],
        type: "single",
        explanation: "The confreg 0x2142 command is used to ignore the startup-config file and bypass passwords.",
        image: null
    },
    {
        question: "A network manager wants to backup the running configuration to a file server. What command should the administrator use on a Cisco router?",
        options: [
            "cd usbflash0:",
            "show file systems",
            "copy running-config tftp",
            "dir"
        ],
        correct: [2],
        type: "single",
        explanation: "The copy running-config tftp command is used to backup the running configuration to a TFTP server.",
        image: null
    },
    {
        question: "An administrator wants to replace the configuration file on a Cisco router by loading a new configuration file from a TFTP server. What two things does the administrator need to know before performing this task? (Choose two.)",
        options: [
            "name of the configuration file that is currently stored on the router",
            "configuration register value",
            "name of the configuration file that is stored on the TFTP server",
            "router IP address",
            "TFTP server IP address"
        ],
        correct: [2, 4],
        type: "multiple",
        explanation: "In order to identify the exact location of the desired configuration file, the IP address of the TFTP server and the name of the configuration file are essential information. Because the file is a new configuration, the name of the current configuration file is not necessary.",
        image: null
    },
    {
        question: "Refer to the exhibit. A network administrator issues the show lldp neighbors command on a switch. What are two conclusions that can be drawn? (Choose two.)",
        options: [
            "Dev1 is connected to interface Fa0/5 of S1.",
            "Dev1 is a switch with mixed types of interfaces.",
            "Dev2 is a switch.",
            "Dev1 is connected to interface Fa0/4 of Dev2.",
            "S1 has only two interfaces."
        ],
        correct: [0, 2],
        type: "multiple",
        explanation: "In the output from the show lldp command, under Capability, R indicates a router and B indicates a bridge (switch). Nothing indicates that Dev1 and Dev2 are connected to one another.",
        image: "https://itexamanswers.net/wp-content/uploads/2019/12/i278776v1n1_278776.png"
    },
    {
        question: "A network administrator configures a router with the command sequence: R1(config)# boot system tftp://c1900-universalk9-mz.SPA.152-4.M3.bin R1(config)# boot system rom What is the effect of the command sequence?",
        options: [
            "On next reboot, the router will load the IOS image from ROM.",
            "The router will search and load a valid IOS image in the sequence of flash, TFTP, and ROM.",
            "The router will copy the IOS image from the TFTP server and then reboot the system.",
            "The router will load IOS from the TFTP server. If the image fails to load, it will load the IOS image from ROM."
        ],
        correct: [3],
        type: "single",
        explanation: "The boot system command is a global configuration command that allows the user to specify the source for the Cisco IOS Software image to load. In this case, the router is configured to boot from the IOS image that is stored on the TFTP server and will use the ROMmon image that is located in the ROM if it fails to locate the TFTP server or fails to load a valid image from the TFTP server.",
        image: null
    },
    {
        question: "What are two reasons for an administrator to issue the copy running-config tftp command on a switch or router? (Choose two.)",
        options: [
            "to force an automatic reload of the device",
            "to have a backup of the running configuration file in the router",
            "to overwrite the current configuration",
            "to transfer the current configuration file to a server",
            "to save the running configuration file to a remote location"
        ],
        correct: [3, 4],
        type: "multiple",
        explanation: "The copy running-config tftp command is used to copy the current configuration file to a TFTP server.",
        image: null
    },
    {
        question: "What information can be gathered about a neighbor device from the show cdp neighbors detail command that cannot be found with the show cdp neighbors command?",
        options: [
            "the platform that is used by the neighbor",
            "the IP address of the neighbor",
            "the capabilities of the neighbor",
            "the hostname of the neighbor"
        ],
        correct: [1],
        type: "single",
        explanation: "The show cdp neighbors detail command will display the IP address of the neighbor. The show cdp neighbors command displays the platform, capabilities, and name of neighbors, but does not specify IP addresses.",
        image: null
    },
    {
        question: "When SNMPv1 or SNMPv2 is being used, which feature provides secure access to MIB objects?",
        options: [
            "message integrity",
            "community strings",
            "packet encryption",
            "source validation"
        ],
        correct: [1],
        type: "single",
        explanation: "SNMPv1 and SNMPv2 use community strings to control access to the MIB. SNMPv3 uses encryption, message integrity, and source validation.",
        image: null
    },
    {
        question: "What command must be issued on a Cisco router that will serve as an authoritative NTP server?",
        options: [
            "ntp master 1",
            "ntp broadcast client",
            "clock set 11:00:00 DEC 20 2010",
            "ntp server 172.16.0.1"
        ],
        correct: [0],
        type: "single",
        explanation: "Routers that will serve as NTP masters must be configured with the ntp master command.",
        image: null
    },
    {
        question: "Which protocol or service can be configured to send unsolicited messages to alert the network administrator about a network event such as an extremely high CPU utilization on a router?",
        options: [
            "NetFlow",
            "NTP",
            "SNMP",
            "syslog"
        ],
        correct: [2],
        type: "single",
        explanation: "SNMP can be used to collect and store information such as device CPU utilization. Syslog is used to access and store system messages.",
        image: null
    },
    {
        question: "Which statement describes a syslog message severity level?",
        options: [
            "A syslog alarm with a severity level of 7 indicates an emergency situation that can render the system unusable.",
            "A syslog alarm at the severity level 4 and higher is sent to an external syslog server by default.",
            "A severity level 7 message is only accessible through the terminal line.",
            "Severity level 0 is the most critical severity level."
        ],
        correct: [3],
        type: "single",
        explanation: "The syslog severity levels increase in severity as the level number gets smaller. Level 0 is the highest severity level and indicates an emergency situation that can render a system unusable. Syslog severity level 7 is used for debugging messages.",
        image: null
    },
    {
        question: "What is an SNMP management agent?",
        options: [
            "a database that a device keeps about network performance",
            "software that is installed on devices managed by SNMP",
            "a communication protocol that is used by SNMP",
            "a computer loaded with management software and used by an administrator to monitor a network"
        ],
        correct: [1],
        type: "single",
        explanation: "A management station is used by an administrator for monitoring. An MIB is a database of monitoring information. The Simple Network Management Protocol is the communications protocol that is used between the management station and the management agents. Management agents run the software that enables administrators to gather network performance data.",
        image: null
    },
    {
        question: "What are two characteristics of SNMP community strings? (Choose two.)",
        options: [
            "SNMP read-only community strings can be used to get information from an SNMP-enabled device.",
            "If the manager sends one of the correct read-only community strings, it can get information and set information in an agent.",
            "Commonly known community strings should be used when configuring secure SNMP.",
            "A vulnerability of SNMPv1, SNMPv2, and SNMPv3 is that they send the community strings in plaintext.",
            "SNMP read-write community strings can be used to set information on an SNMP-enabled device."
        ],
        correct: [0, 3],
        type: "multiple",
        explanation: "There are two types of SNMP community strings, read-only and read-write. The read-only community string allows the manager to get information from the agent and the read-write allows the manager to get or set information in the agent. A vulnerability is that they are sent in plaintext (versions 1 and 2, and v3 if not configured for encryption).",
        image: null
    },
    {
        question: "A network administrator issues the copy tftp running-config command on a router. What is the administrator trying to achieve?",
        options: [
            "copy the configuration file from the RAM of the router to the TFTP server",
            "copy the configuration file from the NVRAM of the router to the TFTP server",
            "copy the configuration file from the TFTP server to the NVRAM of the router",
            "copy the configuration file from the TFTP server to the RAM of the router"
        ],
        correct: [3],
        type: "single",
        explanation: "The running configuration file is located in RAM. The position of the keyword tftp within the command indicates that the source of the file will be the tftp server, and the keyword running-config indicates that the file will be placed in the RAM of the router.",
        image: null
    },
    {
        question: "What is a characteristic of the MIB?",
        options: [
            "Information is organized in a flat manner so that SNMP can access it quickly.",
            "Information in the MIB cannot be changed.",
            "The OIDS are organized in a hierarchical structure.",
            "A separate MIB tree exists for any given device in the network."
        ],
        correct: [2],
        type: "single",
        explanation: "SNMP set, get, and trap messages are used to access and manipulate the information contained in the MIB. This information is organized hierarchically so that SNMP can access it quickly.",
        image: null
    },
    {
        question: "What data would be saved and where would the data be placed if a network administrator issued the 'copy startup-config tftp' command? (Choose two.)",
        options: [
            "The data will be saved to a TFTP server.",
            "The data to be saved is the configuration that is stored in NVRAM.",
            "The data to be saved is the configuration that is stored on a TFTP server.",
            "The data to be saved is the configuration that is being modified in RAM.",
            "The data will be saved in RAM."
        ],
        correct: [0, 1],
        type: "multiple",
        explanation: "The syntax for the command is copy source destination. The source of startup-config is the configuration saved in NVRAM. The destination of tftp is a TFTP server.",
        image: null
    },
    {
        question: "Which command would a network engineer use to restore the IOS image c1900-universalk9-mz.SPA.152-4.M3.bin to a router?",
        options: [
            "copy tftp: flash0:",
            "copy c1900-universalk9-mz.SPA.152-4.M3.bin tftp:",
            "copy flash0: c1900-universalk9-mz.SPA.152-4.M3.bin",
            "copy flash0: tftp:"
        ],
        correct: [0],
        type: "single",
        explanation: "The command syntax to restore an IOS image is copy source destination, where, in this case, source is a TFTP server and destination is the router flash memory.",
        image: null
    },
    {
        question: "Why would a network administrator issue the show cdp neighbors command on a router?",
        options: [
            "to display device ID and other information about directly connected Cisco devices",
            "to display line status and other information about directly connected Cisco devices",
            "to display routing table and other information about directly connected Cisco devices",
            "to display router ID and other information about OSPF neighbors"
        ],
        correct: [0],
        type: "single",
        explanation: "The show cdp neighbors command provides information on directly connected Cisco devices including Device ID, local interface, capability, platform, and port ID of the remote device.",
        image: null
    },
    {
        question: "What are SNMP trap messages?",
        options: [
            "unsolicited messages that are sent by the SNMP agent and alert the NMS to a condition on the network",
            "messages that are sent periodically by the NMS to the SNMP agents that reside on managed devices to query the device for data",
            "messages that are used by the NMS to query the device for data",
            "messages that are used by the NMS to change configuration variables in the agent device"
        ],
        correct: [0],
        type: "single",
        explanation: "A GET request is a message that is used by the NMS to query the device for data. A SET request is a message that is used by the NMS to change configuration variables in the agent device. An NMS periodically polls the SNMP agents residing on managed devices, by querying the device for data by using the GET request.",
        image: null
    },
    {
        question: "Which of the following is one difference between CDP and LLDP?",
        options: [
            "CDP can gather information from routers, switches, and wireless APs, whereas LLDP can only gather information from routers and switches.",
            "CDP can obtain both Layer 2 and Layer 3 information, whereas LLDP can only obtain Layer 2 information.",
            "CDP is a proprietary protocol, whereas LLDP is a vendor-neutral protocol.",
            "CDP is enabled on an interface using two commands, while LLDP requires only one command."
        ],
        correct: [2],
        type: "single",
        explanation: "CDP is a Cisco proprietary protocol, while LLDP is a vendor-neutral protocol.",
        image: null
    },
    {
        question: "A network administrator wants to configure a router so that only a specific interface will send and receive CDP information. Which two configuration steps accomplish this? (Choose two.)",
        options: [
            "R1(config)# no cdp enable",
            "R1(config)# no cdp run",
            "R1(config-if)# cdp enable",
            "R1(config-if)# cdp receive",
            "R1(config-if)# cdp transmit"
        ],
        correct: [1, 2],
        type: "multiple",
        explanation: "To limit CDP to specific interfaces, you typically disable it globally with 'no cdp run' and then enable it on specific interfaces, or leave it enabled globally and disable on all others. Given the options, 'no cdp run' disables it globally and 'cdp enable' enables it on an interface.",
        image: null
    },
    {
        question: "What is the configuration command to globally enable LLDP on a Cisco Catalyst switch?",
        options: [
            "enable lldp",
            "feature lldp",
            "lldp enable",
            "lldp run"
        ],
        correct: [3],
        type: "single",
        explanation: "The lldp run global configuration command enables LLDP globally.",
        image: null
    },
    {
        question: "Which option correctly enables LLDP on an interface?",
        options: [
            "R1(config-if)# lldp enable",
            "R1(config-if)# lldp enable \n R1(config-if)# lldp receive",
            "R1(config-if)# lldp receive \n R1(config-if)# lldp transmit",
            "R1(config-if)# lldp enable \n R1(config-if)# lldp receive \n R1(config-if)# lldp transmit"
        ],
        correct: [3],
        type: "single",
        explanation: "To enable LLDP on interfaces, use lldp transmit and lldp receive.",
        image: null
    },
    {
        question: "What are the most common syslog messages?",
        options: [
            "Error messages about hardware or software malfunctions",
            "Link up and link down messages",
            "Output messages that are generated from debug output",
            "Messages that occur when a packet matches a parameter condition in an access control list"
        ],
        correct: [1],
        type: "single",
        explanation: "These are all syslog messages, but the most common ones are link up and link down messages.",
        image: null
    },
    {
        question: "Which syslog logging severity level indicates that a device is unusable?",
        options: [
            "Level 0-Emergency",
            "Level 1-Alert",
            "Level 2-Critical",
            "Level 3-Error"
        ],
        correct: [0],
        type: "single",
        explanation: "Emergency-Level 0 messages indicate that the system is unusable.",
        image: null
    },
    {
        question: "Which protocol or service allows network administrators to receive system messages that are provided by network devices?",
        options: [
            "NTP",
            "NetFlow",
            "SNMP",
            "Syslog"
        ],
        correct: [3],
        type: "single",
        explanation: "Syslog is used to access and store system messages.",
        image: null
    },
    {
        question: "Which syslog message type is accessible only to an administrator via the Cisco CLI?",
        options: [
            "Alerts",
            "Debugging",
            "Emergency",
            "Errors"
        ],
        correct: [1],
        type: "single",
        explanation: "Debug-level messages are only forwarded to the internal buffer and are accessible only through the Cisco CLI.",
        image: null
    },
    {
        question: "Which default destination do Cisco routers and switches use to send Syslog messages?",
        options: [
            "Console",
            "Nearest syslog server",
            "NVRAM",
            "RAM"
        ],
        correct: [0],
        type: "single",
        explanation: "The console receives all syslog messages by default.",
        image: null
    },
    {
        question: "What is the result of configuring the logging trap 4 global configuration command?",
        options: [
            "The syslog client sends to the syslog server any event message that has a severity level of 4 or lower.",
            "The syslog client sends to the syslog server event messages with an identification trap level of only 4.",
            "The syslog client sends to the syslog server any event message that has a severity level of 4 or higher.",
            "After four events, the syslog client sends an event message to the syslog server."
        ],
        correct: [0],
        type: "single",
        explanation: "The logging trap level allows a network administrator to limit event messages that are being sent to a syslog server based on severity. Level 4 refers to Warning, so it sends Warning (4) and anything more severe (0-3).",
        image: null
    },
    {
        question: "Which two statements are true about NTP servers in an enterprise network? (Choose two.)",
        options: [
            "All NTP servers synchronize directly to a stratum 1 time source.",
            "NTP servers at stratum 1 are directly connected to an authoritative time source.",
            "NTP servers control the mean time between failures (MTBF) for key network devices.",
            "NTP servers ensure an accurate timestamp on logging and debugging information.",
            "There can be only one NTP server on an enterprise network."
        ],
        correct: [1, 3],
        type: "multiple",
        explanation: "NTP servers at stratum 1 are directly connected to an authoritative time source. Accurate NTP synchronization ensures useful timestamps for logs.",
        image: null
    },
    {
        question: "What can a network administrator do to access a router if the password has been lost?",
        options: [
            "Access the router remotely through Telnet and use the show running-config command.",
            "Boot the router into ROMMON mode and reinstall IOS from a TFTP server.",
            "From ROMMON mode, configure the router to ignore the startup configuration when the router initializes.",
            "Reboot the router and use the break key sequence to bypass the password during IOS bootup."
        ],
        correct: [3],
        type: "single",
        explanation: "Rebooting and using the break sequence to enter ROMMON allows bypassing the startup config (password recovery).",
        image: null
    },
    {
        question: "What is the result of configuring the confreg 0x2142 command at the rommon 1> prompt?",
        options: [
            "Contents in NVRAM are erased.",
            "Contents in NVRAM are ignored.",
            "Contents in RAM are erased.",
            "Contents in RAM are ignored."
        ],
        correct: [1],
        type: "single",
        explanation: "With the configuration register at 0x2142, the device ignores the startup configuration file (in NVRAM) during startup.",
        image: null
    },
    {
        question: "A network technician is attempting a password recovery on a router. From ROMMON mode, which command must be entered to bypass the startup configuration file?",
        options: [
            "rommon> config-register 0x2102",
            "rommon> confreg 0x2102",
            "rommon> config-register 0x2142",
            "rommon> confreg 0x2142"
        ],
        correct: [3],
        type: "single",
        explanation: "The confreg 0x2142 command sets the register to bypass startup config.",
        image: null
    },
    {
        question: "What must an administrator have in order to reset a lost password on a router?",
        options: [
            "A crossover cable",
            "A TFTP server",
            "Access to another router",
            "Physical access to the router"
        ],
        correct: [3],
        type: "single",
        explanation: "An administrator must have physical access to the device along with a console connection to perform password recovery.",
        image: null
    },
    {
        question: "A network engineer is upgrading the Cisco IOS image on a 2900 Series ISR. What command could the engineer use to verify the total amount of flash memory as well as how much flash memory is currently available?",
        options: [
            "show boot memory",
            "show flash0:",
            "show interfaces",
            "show startup-config",
            "show version"
        ],
        correct: [1],
        type: "single",
        explanation: "The show flash0: command displays the amount of flash available (free) and the amount of flash used.",
        image: null
    },
    {
        question: "Which two conditions should a network administrator verify before attempting to upgrade a Cisco IOS image using a TFTP server? (Choose two.)",
        options: [
            "Verify connectivity between the router and TFTP server by using the ping command.",
            "Verify that the checksum for the image is valid by using the show version command.",
            "Verify that the TFTP server is running by using the tftpdnld command.",
            "Verify the name of the TFTP server by using the show hosts command.",
            "Verify that there is enough flash memory for the new Cisco IOS image by using the show flash command."
        ],
        correct: [0, 4],
        type: "multiple",
        explanation: "Connectivity to the TFTP server and sufficient flash space are critical prerequisites.",
        image: null
    }
];
