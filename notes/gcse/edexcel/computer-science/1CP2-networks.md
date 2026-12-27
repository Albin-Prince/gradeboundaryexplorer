**Specification:** Pearson Edexcel GCSE (9–1) Computer Science 1CP2 · **Topic:** Computer Networks and Protocols

Networks connect devices so they can share data and resources. Paper 1 tests network types, the internet, performance, protocols, the four-layer TCP/IP model, topologies and network security. You must also be able to calculate transmission time using the correct units.

## 1. At a glance

| Item | Detail |
| --- | --- |
| Paper | Paper 1: Principles of Computer Science (1CP2/01) |
| Specification | Topic 4 Networks: 4.1 Networks, 4.2 Network security |
| Question styles | Define, compare wired and wireless, match protocols to purposes, order TCP/IP layers, compare topologies, calculate transmission time, explain security measures |
| Also useful for | Topic 5.3 Cyber security (see the cyber security note) |
| Unit rule | File sizes use binary multiples (1 KiB = 1024 bytes); network speeds use decimal multiples (1 Mbit/s = 1,000,000 bits per second) |

## 2. What you need to know

### Why networks are used and the types of network

Networked computers can share files, share hardware such as printers and storage, communicate quickly, and be managed and backed up centrally. Drawbacks include the cost of equipment, the risk that malware can spread between connected devices, and reliance on the network.

- A **local area network (LAN)** covers a small geographical area such as one school, office or home. The organisation owns the hardware, and connections are usually wired Ethernet or Wi-Fi.
- A **wide area network (WAN)** covers a large geographical area, such as a city, country or the world. WANs use infrastructure owned by telecommunications companies, and the internet is the largest WAN.

### How the internet is structured

The internet is a global network of interconnected networks. Data is broken into **packets**. Each packet has a header containing the source and destination **IP addresses**, sequence information and error-checking data. **Routers** connect different networks and forward each packet towards its destination along a suitable path. Packets from the same message may take different routes and are reassembled in order at the destination. An IP address identifies a device or interface on a network; IPv4 addresses are 32-bit and IPv6 addresses are 128-bit.

### Wired and wireless connectivity

| Feature | Wired (for example Ethernet copper or fibre) | Wireless (for example Wi-Fi) |
| --- | --- | --- |
| Speed and bandwidth | Generally higher and more consistent; fibre can be very fast | Usually lower and shared between devices |
| Range | Limited by cable length but can be extended with switches and repeaters | Limited by distance, walls and interference; a wireless access point covers a local area |
| Latency | Usually lower because the connection is direct and stable | Often higher and less predictable |
| Reliability and interference | Low interference; cable faults are easy to locate | Affected by walls, other networks and electrical interference |
| Security | Harder to intercept without physical access | Radio signals can be intercepted, so encryption such as WPA2 or WPA3 is essential |
| Convenience | Needs cabling and fixed ports | Lets devices move around and makes adding devices easier |

**Bandwidth** is the maximum amount of data a connection can carry each second. **Latency** is the delay between sending data and receiving a response. **Speed** and **bandwidth** are often used together to describe capacity, while **range** is the distance over which the connection still works reliably.

### Network speed and transmission calculations

Network speeds are measured in bits per second. **Kilobit, megabit and gigabit use decimal multiples of 1000:** 1 kbit/s = 1000 bit/s, 1 Mbit/s = 1,000,000 bit/s and 1 Gbit/s = 1,000,000,000 bit/s. File sizes use binary multiples: 1 KiB = 1024 bytes and 1 MiB = 1024 KiB.

Use these relationships:

- time in seconds = file size in bits ÷ transmission rate in bits per second
- file size in bits = transmission rate × time in seconds
- transmission rate = file size in bits ÷ time in seconds

**Worked example:** A 2 MiB file is sent at 8 Mbit/s. Convert the file to bits: 2 × 1024 × 1024 = 2,097,152 bytes; multiply by 8 to get 16,777,216 bits. Convert the rate: 8 Mbit/s = 8 × 1,000,000 = 8,000,000 bits per second. Time = 16,777,216 ÷ 8,000,000 = 2.097152 seconds, which is about 2.10 seconds. Always check whether the question gives bytes or bits and whether it gives KiB/MiB or kB/MB.

### Protocols and email protocols

A **protocol** is a set of rules that governs how data is sent and received.

| Protocol | Purpose |
| --- | --- |
| Ethernet | Wired LAN communication; defines how devices put data into frames on a wired network. |
| Wi-Fi | Wireless LAN communication using radio waves between devices and an access point. |
| TCP/IP | The suite of protocols used on the internet. IP handles addressing and routing; TCP establishes a reliable connection, splits data, checks for errors and reassembles it in order. |
| HTTP | Transfers web pages between a web server and browser; not encrypted. |
| HTTPS | HTTP sent over an encrypted secure connection (TLS), protecting data such as passwords and card details. |
| FTP | Transfers files between a client and a server. |
| SMTP | Sends outgoing email from a client and between mail servers. |
| POP3 | Downloads incoming email to one device; messages are often removed from the server afterwards. |
| IMAP | Accesses and synchronises email stored on the server across several devices, including folders and read status. |

### The four-layer TCP/IP model

| Layer | Main job | Examples |
| --- | --- | --- |
| Application | Provides network services to applications and formats the data. | HTTP, HTTPS, FTP, SMTP, IMAP, POP3 |
| Transport | Splits data into segments, adds port numbers, manages delivery and reliability. | TCP, UDP |
| Internet | Adds IP addresses and routes packets between networks. | IP, routers |
| Link | Sends data over the physical network between neighbouring devices. | Ethernet, Wi-Fi, MAC addresses |

When data is sent, it passes down the layers on the sending device. Each layer adds its own header in a process called encapsulation. The data travels across the physical link, then the receiving device strips the headers in reverse order as it passes up the layers to the application.

### Network topologies

| Topology | How devices are connected | Advantages | Disadvantages |
| --- | --- | --- | --- |
| Bus | All devices connect to one central backbone cable with terminators at each end. | Cheap and simple; needs little cable. | A fault in the backbone stops the whole network; collisions and shared bandwidth limit performance; hard to troubleshoot. |
| Star | Every device connects by its own cable to a central switch or hub. | Easy to add devices; a faulty device or cable only affects that device; easier to isolate faults. | More cable; if the central switch fails, the whole network goes down; costs more than bus. |
| Mesh | Devices connect to several other devices, giving multiple paths. | High fault tolerance; if one link fails, traffic can take another path; no single central point of failure. | Many cables or wireless links; expensive and complex to set up and manage. |

A **switch** forwards data only to the intended device on a wired LAN, while a hub sends data to every port and causes more collisions. Star topology using switches is the most common wired LAN design. Wireless mesh networks are used to provide resilient coverage in homes, schools and smart devices.

### Network security (Section 4.2)

Network security protects data and systems from unauthorised access, damage and disruption. Important ideas:

- **Identifying vulnerabilities:** **penetration testing** is an authorised, planned simulated attack to find weaknesses in a network, such as weak passwords, unpatched servers or an open wireless network. **Ethical hacking** is authorised hacking with written permission, where the tester finds and reports weaknesses rather than causing harm. Both help an organisation fix problems before criminals exploit them.
- **Protecting networks:** **access control** uses user accounts, strong passwords, permissions and least privilege so people can only reach the resources they need. **Physical security** protects equipment with locked server rooms, CCTV, security staff and locks on devices. **Firewalls** inspect incoming and outgoing traffic and allow or block it according to rules, blocking unauthorised connections.

The cyber security note covers malware, social engineering and further defences, which are also assessed under Topic 5.

## 3. What the examiner wants

- **Precise protocol purposes.** Do not just name HTTP; say it transfers web pages, and contrast it with HTTPS, which encrypts the connection.
- **Layer order and layer jobs.** The TCP/IP layers are application, transport, internet and link, in that order from the top. Link each layer to its job and an example.
- **Comparisons with trade-offs.** For wired versus wireless, give a benefit of one and a limitation of the other; for topologies, name the effect of a failure.
- **Correct unit conversion in calculations.** Change bytes to bits and KiB/MiB to bytes using 1024, and Mbit/s to bit/s using 1,000,000. Show the expression, value and unit.
- **Security linked to a threat.** Say which vulnerability a measure fixes, such as "a firewall blocks unauthorised incoming connections, reducing the risk of hacking".

## 4. Mark scheme in plain words

| Question type | How marks are earned |
| --- | --- |
| Define or identify (1 mark) | A correct term or definition, such as "a LAN covers a small geographical area". |
| Explain a comparison (2–4 marks) | A clear feature plus its effect. "Fibre is faster because it has higher bandwidth and less interference" earns more than "fibre is faster". |
| Match protocols or layers (1–4 marks) | One mark per correct match or ordering. Learn the exact purposes of each named protocol. |
| Calculate transmission time (2–4 marks) | Marks for converting the file size to bits, converting the rate to bits per second, and dividing correctly with the unit in seconds. |
| Describe a topology (2–4 marks) | Correct arrangement plus a valid advantage or disadvantage. For mesh, mention alternative paths and fault tolerance. |
| Explain a security measure (2–4 marks) | Name the measure and explain how it prevents a specific attack or limits unauthorised access. |

## 5. Worked example

**Question:** A school backs up a 24 MiB file to a remote server over a 16 Mbit/s connection. (a) Calculate the time taken, in seconds, to 2 decimal places. (2 marks) (b) Explain one reason the school should use wired Ethernet rather than Wi-Fi for its desktop computers. (2 marks)

**Model answer:** (a) 24 MiB = 24 × 1024 × 1024 = 25,165,824 bytes. In bits this is 25,165,824 × 8 = 201,326,592 bits. 16 Mbit/s = 16,000,000 bits per second. Time = 201,326,592 ÷ 16,000,000 = 12.582912 seconds, which is 12.58 seconds. (b) Wired Ethernet usually gives higher bandwidth and lower latency than Wi-Fi and is not affected by walls or interference, so large backups and online exams are more reliable. It is also harder to intercept without physical access, which improves security.

## 6. Exam tips

- Write the phrase "bits per second" next to every rate calculation and convert bytes to bits by multiplying by 8.
- Remember network speed prefixes are 1000 times bigger at each step, but file storage prefixes are 1024 times bigger. Read the unit in the question.
- Learn protocols in pairs: HTTP and HTTPS, POP3 and IMAP, TCP and IP. State the difference in one sentence for each pair.
- Recite the TCP/IP model as "All Teachers Internet Link" or another memory aid, then say what each layer does.
- For topology questions, draw a quick labelled sketch in the margin before writing your answer.
- When explaining security, always link the measure to the threat it reduces.
- If a question asks why a network uses a switch rather than a hub, mention that a switch sends data only to the intended device, reducing collisions and improving security.

## 7. Common mistakes

- **Treating Mbit/s as Mibit/s or using 1024 for network speeds.** Network speed uses powers of 1000; storage uses powers of 1024.
- **Forgetting to multiply bytes by 8.** A rate in bits per second needs a file size in bits.
- **Confusing POP3 and IMAP.** POP3 downloads to one device; IMAP keeps and synchronises mail on the server.
- **Saying HTTPS is "just a faster HTTP".** HTTPS is HTTP with encryption, providing confidentiality and integrity.
- **Putting TCP on the internet layer.** TCP belongs to the transport layer; IP belongs to the internet layer.
- **Confusing a router with a switch.** Routers connect different networks and route packets using IP addresses; switches forward frames within a local network.
- **Claiming a mesh network has one central point of failure.** Mesh networks use multiple paths precisely to avoid that.
- **Thinking a firewall stops all threats.** A firewall filters network traffic but does not stop a user installing a Trojan or clicking a phishing link.

## 8. Key terms

| Term | Simple definition |
| --- | --- |
| LAN | A network covering a small area, such as one building, usually owned by one organisation. |
| WAN | A network covering a large geographical area, often using third-party infrastructure. |
| IP address | A number that identifies a device on a network so packets can be delivered. |
| Router | A device that connects networks and forwards packets between them. |
| Packet | A small unit of data with a header containing addresses and control information. |
| Bandwidth | The maximum amount of data a connection can carry per second. |
| Latency | The delay between sending data and receiving a response. |
| Protocol | An agreed set of rules for communication between devices. |
| TCP/IP | The protocol suite used on the internet, usually described in four layers. |
| Topology | The physical or logical arrangement of devices and links in a network. |
| Switch | A network device that forwards data only to the intended device on a LAN. |
| Firewall | Hardware or software that filters network traffic according to rules. |
| Penetration testing | An authorised simulated attack used to find security weaknesses. |
| Ethical hacking | Authorised testing of systems to find and report vulnerabilities. |

## 9. Specification links

- Topic 4 Networks: 4.1.1 reasons for networks; 4.1.2 LAN and WAN; 4.1.3 internet structure, IP addressing and routers; 4.1.4 wired and wireless characteristics; 4.1.5 network speed units and file size, rate and time expressions; 4.1.6 network and email protocols; 4.1.7 four-layer TCP/IP model; 4.1.8 bus, star and mesh topologies.
- 4.2.1 network security: importance, penetration testing, ethical hacking, access control, physical security and firewalls.
- Topic 5.3.1–5.3.2 covers malware, social engineering and further protection methods.
- Confirm with your teacher the current Edexcel 1CP2 specification and any updates to network topics or unit conventions.
