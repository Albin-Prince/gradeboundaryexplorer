**Specification:** OCR GCSE (9–1) Computer Science J277 · **Topic:** Computer Networks and Protocols

A network connects two or more devices so that they can share data and resources. This note covers the types of network, the hardware that builds them, how the Internet works, topologies, wired and wireless connections, addressing, protocols, layers and encryption.

## 1. At a glance

| Item | Detail |
| --- | --- |
| Where assessed | J277/01 Computer systems: 1.3 Computer networks, connections and protocols |
| Paper | J277/01: 1 hour 30 minutes, 80 marks, 50% of the GCSE |
| Calculator | Not allowed |
| Key sub-topics | 1.3.1 Networks and topologies; 1.3.2 Wired and wireless networks, protocols and layers |
| Question styles | Definitions, comparisons, scenario recommendations, explaining how hardware or protocols work, and short descriptions of processes such as DNS lookup |

## 2. What you need to know

### LANs and WANs (1.3.1)
| Feature | LAN (Local Area Network) | WAN (Wide Area Network) |
| --- | --- | --- |
| Area covered | A small area, such as one building or school site | A large geographic area, such as a city, country or the world |
| Ownership | Usually owned and managed by the organisation | Usually uses infrastructure leased from telecommunications companies |
| Examples | A school network, an office network, a home Wi-Fi network | The Internet, a bank's network linking branches in different cities |
| Hardware | Switches, wireless access points, routers and cabling on site | Routers, leased lines, satellites and other long-distance links |

**Benefits of networks:** users can share files, printers, storage and an internet connection; data can be stored centrally and backed up; communication and collaboration are easier; software and updates can be managed centrally.

**Drawbacks of networks:** malware and unauthorised access can spread between devices; hardware, cabling and specialist staff cost money; a fault or bottleneck can affect many users; security must be managed carefully.

**Factors that affect network performance:**
- the number of devices using the network at the same time;
- the bandwidth available (the amount of data that can be transferred per second);
- the type and quality of the transmission media, such as wired Ethernet versus Wi-Fi;
- interference, distance from a wireless access point, and network congestion.

### Client-server and peer-to-peer networks (1.3.1)
| Model | How it works | Strengths | Weaknesses |
| --- | --- | --- | --- |
| Client-server | Clients request services; a central server provides them, such as file storage, web pages, printing or login checks | Central management, backups and security updates; easier to scale for many users | Server hardware and software cost money; if the server fails, clients may lose the service; specialist staff may be needed |
| Peer-to-peer (P2P) | Devices connect as equals and share files or resources directly | Cheap and simple for a small number of devices; no dedicated server needed | Harder to manage and secure; each device must be online to share; backups are spread across devices; performance can vary |

### LAN hardware (1.3.1)
| Device | Task |
| --- | --- |
| Network Interface Card (NIC) | Connects a device to the network and has a unique MAC address. It converts data between the device and the transmission medium. |
| Wireless Access Point (WAP) | Connects wireless devices to a wired network using radio signals. |
| Switch | Connects devices in a LAN and forwards data only to the intended device, using MAC addresses. |
| Router | Connects different networks, such as a school LAN to the Internet, and routes packets using IP addresses. |
| Transmission media | The path that carries signals, such as copper Ethernet cable, fibre-optic cable or wireless radio waves. |

### The Internet, DNS, hosting and the Cloud (1.3.1)
The **Internet** is a worldwide collection of interconnected computer networks. It is not the same as the World Wide Web: the Web is one service that runs on the Internet.

**DNS (Domain Name Service):** DNS is made up of many domain name servers. It converts a domain name or URL, such as `www.school.example`, into the IP address of the server that hosts the website. A browser needs the IP address to send its request to the right server.

**Hosting:** a hosting company stores a website's files on a web server connected to the Internet. A **web server** stores and delivers web pages; a **web client**, such as a browser, requests and displays them. A file server stores files that users can retrieve over the network.

**The Cloud:** remote services provided over the Internet, including cloud storage, cloud software and cloud processing. The user's device accesses these services through a network rather than running everything locally.

| Cloud advantages | Cloud disadvantages |
| --- | --- |
| Access files from any connected device | Needs a reliable, fast Internet connection |
| Easy to scale storage up or down | Ongoing subscription costs |
| Provider handles backups, updates and some security | Data is held by a third party, so privacy and security must be checked |
| Supports collaboration and remote working | Access may be slower if the connection is poor; service may be unavailable |

A DNS lookup and web request follow these stages:

```text
1. The user types www.school.example into a browser.
2. DNS converts the domain name into an IP address, for example 203.0.113.20.
3. The browser (the client) sends a request to the web server at that IP address.
4. The web server sends the web page back to the client, which displays it.
```

### Network topologies (1.3.1)
| Topology | How devices are connected | Advantages | Disadvantages |
| --- | --- | --- | --- |
| Star | Every device connects by its own cable to a central switch or hub | If one cable fails, only that device is affected; easy to add or remove devices; central management and fault finding; good performance | If the central switch fails, the whole network goes down; more cable is needed; cost of the central device |
| Mesh | Devices connect to several other devices, giving multiple paths between nodes | No single point of failure; if one link fails, data can take another path; reliable and scalable | Expensive because of more cabling and network interfaces; complex to manage and configure |

A star topology is common in a LAN such as a school computer room. A mesh topology is used where reliability is critical, such as parts of the Internet backbone, wide area networks and wireless mesh systems.

### Wired and wireless connections (1.3.2)
| Connection | How it works | Advantages | Disadvantages |
| --- | --- | --- | --- |
| Ethernet (wired) | Sends data as electrical signals over copper cable or light over fibre-optic cable | Fast, reliable and low latency; less affected by interference; more secure because a device must be physically connected | Limited by cable length and sockets; less flexible for mobile devices; installation can be costly |
| Wi-Fi (wireless) | Sends data using radio waves between devices and a wireless access point | Supports mobile devices; easy to connect new devices; less cabling | Can suffer from interference and weaker signals with distance or walls; shared bandwidth; needs strong encryption and secure configuration |
| Bluetooth (wireless) | Short-range radio connection between devices | Low power and convenient for accessories such as headphones, keyboards and phones | Very short range; lower data rate than Wi-Fi; suitable for personal area networks rather than a whole school network |

When recommending a connection, link the choice to the scenario. For example, a desktop computer that needs a fast, stable connection for video editing should use wired Ethernet, while a tablet used around a classroom should use Wi-Fi.

### Encryption across network transfers (1.3.2)
**Encryption** scrambles readable data (plaintext) into unreadable data (ciphertext) using an algorithm and a key. The receiver uses a key to decrypt it back to plaintext. If data is intercepted during transfer, it cannot be read without the key.

- **Symmetric encryption:** the same secret key is used to encrypt and decrypt. It is fast, but both sides need a safe way to share the key.
- **Public-private key (asymmetric) encryption:** a public key can be shared and is used to encrypt data; the matching private key is kept secret and is used to decrypt it. This helps two parties communicate securely without sharing one secret key in advance.

Encryption protects confidentiality during transfer; it does not stop an attacker from trying to intercept traffic, so it is used alongside secure protocols such as HTTPS.

### IP and MAC addresses (1.3.2)
- **IP address:** a logical address given to a device or network interface so that data can be routed between networks. It can change when a device joins a different network. Routers use IP addresses to forward packets towards their destination.
- **MAC address:** a unique physical address assigned to a NIC by its manufacturer. It is used within a local network, for example by a switch, to deliver data to the correct device. It normally does not change.

An example IPv4 address is `192.168.1.20`; an example MAC address is `00:1A:2B:3C:4D:5E`. You do not need to learn the differences between static and dynamic, public and private IP addresses for this specification.

### Common protocols (1.3.2)
A **protocol** is a set of rules for communication. Protocols agree how data is formatted, sent, received and checked.

| Protocol | Purpose and key features |
| --- | --- |
| TCP/IP | The suite of protocols that runs the Internet. TCP breaks data into packets, checks that they arrive, puts them in order and requests missing packets again. IP addresses and routes packets between networks. |
| HTTP | HyperText Transfer Protocol: requests and transfers web pages between a web client and a web server. It is not encrypted. |
| HTTPS | Secure HTTP: HTTP sent over an encrypted connection, so the content cannot easily be read or altered in transit. Used for banking, shopping and logins. |
| FTP | File Transfer Protocol: transfers files between a client and a server. |
| POP | Post Office Protocol: retrieves email from a mail server to a device, usually removing it from the server. It suits access from one device. |
| IMAP | Internet Message Access Protocol: keeps email on the server and synchronises it across devices, including folders and read status. |
| SMTP | Simple Mail Transfer Protocol: sends email from a client to a mail server and between mail servers. |

### Layers (1.3.2)
A layered model splits network communication into separate layers, each responsible for one part of the job and providing services to the layer above it. Benefits include:
- simpler design, because each layer can be developed and tested separately;
- easier to change one layer without rewriting the others;
- standard rules let equipment from different manufacturers work together.

A teaching example is the four-layer TCP/IP model. You do not need to memorise the names and functions of each layer for OCR, but you should understand why layering is useful.

## 3. What the examiner wants

- **Accurate definitions and tasks.** Say what each device does, not just its name: a switch forwards data within a LAN using MAC addresses; a router connects different networks using IP addresses.
- **Comparisons with both sides.** When comparing LAN and WAN, star and mesh, or wired and wireless, give points for both options.
- **Justified recommendations.** If a scenario asks you to recommend a topology or connection, make a choice and give reasons linked to cost, reliability, speed, mobility or security.
- **The right process in the right order.** For DNS, explain that the domain name is converted to an IP address before the client contacts the web server.
- **Protocol purpose plus key feature.** For example, SMTP sends email, while IMAP keeps and synchronises email on the server.
- **Applied answers.** Use the scenario's devices and needs rather than writing a generic list.

## 4. Mark scheme in plain words

Most questions use a **points-based mark scheme**. Each correct fact, task or explained point earns a mark. For "explain" questions, link the feature to an effect: for example, "A mesh topology has multiple paths, so if one link fails data can still reach its destination."

For comparisons, marks are usually awarded for paired statements. "Star uses one central switch, whereas mesh connects devices to several others" is better than describing only one topology.

For "recommend" or "justify" questions, a mark is given for a clear choice and further marks for reasons that match the scenario. A recommendation with no reason earns little. A balanced answer may mention a drawback and explain why the benefit still matters.

A high-scoring answer uses correct technical terms and applies them to the scenario. A middle-scoring answer has correct facts but does not link them to the question or gives only one side of a comparison.

## 5. Worked example

**Question:** A hospital is building a new network for its wards. It needs the network to keep working if a single cable or device fails. Staff also use tablets while moving around the wards, while desktop computers at nurses' stations need a fast, stable connection. Recommend a network topology and connection methods, and justify your choices. (6 marks)

**Model answer:** The hospital should use a **mesh topology** for its main network. In a mesh, devices are connected to several other devices, so there are multiple paths between them. If one cable fails, data can take another route and the network keeps working. This is important in a hospital where staff need constant access to patient records. A star topology would be cheaper and easier to manage, but the central switch would be a single point of failure, so mesh is more suitable despite its higher cost and complexity.

For the desktop computers at nurses' stations, the hospital should use **wired Ethernet** connections. Ethernet is fast, reliable and less affected by interference, and it is more secure because a device must be physically connected. For staff tablets, the hospital should use **Wi-Fi** through wireless access points placed around the wards. Wi-Fi allows staff to stay connected while moving, but the hospital should secure it with strong encryption and a separate guest network so that visitors cannot access patient data.

## 6. Exam tips

- Learn a one-line task for each LAN device: NIC, WAP, switch and router.
- Remember that a router joins different networks, while a switch connects devices inside one network.
- Practise comparing topologies using two columns: advantages and disadvantages.
- For DNS questions, always say "domain name to IP address" and mention that DNS is made up of multiple servers.
- Match each protocol to its job, and learn one key difference, such as HTTP being unencrypted and HTTPS being encrypted.
- When a question gives a scenario, name the specific device or user from the scenario in your answer.
- Remember that wired connections are generally faster and more reliable, while wireless connections give mobility.

## 7. Common mistakes

- **Saying the Internet and the World Wide Web are the same thing.** The Web is a service that runs on the Internet.
- **Confusing a router with a switch.** A router connects different networks; a switch connects devices within a LAN.
- **Saying DNS converts an IP address to a domain name.** DNS converts a domain name or URL into an IP address.
- **Forgetting a weakness of a star topology.** The central switch is a single point of failure.
- **Saying mesh networks have no cables.** Mesh networks can be wired, wireless or a mixture of both.
- **Confusing IP and MAC addresses.** An IP address is a logical address used for routing between networks; a MAC address is a physical address used within a local network.
- **Mixing up POP and IMAP.** POP usually downloads email to one device; IMAP keeps email on the server and syncs devices.
- **Mixing up SMTP with receiving protocols.** SMTP is for sending email; POP and IMAP are for retrieving it.
- **Saying encryption stops interception.** Encryption makes intercepted data unreadable; it does not stop the attempt to intercept it.

## 8. Key terms

| Term | Simple definition |
| --- | --- |
| LAN | A local area network covering a small area, such as one building. |
| WAN | A wide area network covering a large geographic area, often using leased infrastructure. |
| Topology | The arrangement of devices and connections in a network. |
| Star topology | A network where every device connects to a central switch or hub. |
| Mesh topology | A network where devices connect to several others, giving multiple routes. |
| NIC | The network interface card that connects a device to a network and holds its MAC address. |
| Wireless access point | A device that connects wireless devices to a wired network. |
| Switch | A device that forwards data to the intended device within a LAN. |
| Router | A device that connects different networks and routes packets using IP addresses. |
| IP address | A logical address used to route data between networks. |
| MAC address | A unique physical address assigned to a network interface card. |
| Protocol | A set of rules for how devices communicate. |
| DNS | The service that converts domain names into IP addresses. |
| Bandwidth | The amount of data that can be transferred through a connection per second. |
| Cloud computing | Remote storage, software or processing accessed over the Internet. |
| Encryption | Encoding data so that only someone with the correct key can read it. |

## 9. Specification links

This note covers **J277/01 Computer systems**: 1.3.1 Networks and topologies and 1.3.2 Wired and wireless networks, protocols and layers. It also links to 1.4 Network security and 1.3.2 encryption. OCR J277 has no optional units: both J277/01 and J277/02 are compulsory. Confirm your entry and any specification updates with your teacher.
