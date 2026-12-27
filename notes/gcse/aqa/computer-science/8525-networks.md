**Specification:** AQA GCSE Computer Science 8525 · **Topic:** Computer Networks and Protocols

A network connects devices so they can share data, hardware and services. Paper 2 asks you to compare network types and connections, explain protocols, describe the TCP/IP model, and choose suitable security methods for a scenario. Learn the exact purpose of each protocol and layer.

## 1. At a glance

| Item | Detail |
| --- | --- |
| Section | 3.5 Fundamentals of computer networks |
| Exam | Paper 2: Computing Concepts (1 hour 45 minutes, 90 marks, 50%) |
| Typical questions | Define network terms, compare LAN and WAN, compare wired and wireless, match protocols to purposes, describe TCP/IP layers, explain security methods |
| Security methods | Authentication, encryption, firewall and MAC address filtering |
| Notes for 2027 exams | The current specification removed LAN star and bus topologies and the Ethernet, Wi-Fi, UDP and FTP protocols. Older past papers may still mention them; they are not required for 2027 exams. The four-layer TCP/IP model remains required |

## 2. What you need to know

### What is a computer network?

A computer network is two or more computers or devices connected together to share data, resources and services.

| Advantages | Disadvantages |
| --- | --- |
| Share files and hardware such as printers | Security risks: unauthorised access and data theft |
| Share an internet connection | Malware can spread quickly from one device to others |
| Central management of users, software and backups | Buying network hardware and cabling costs money |
| Easy communication between users | If the server or main connection fails, many users are affected |
| Users can work on shared documents from different devices | Heavy traffic can slow down the network |

### Network types

| Type | What it covers | Key features |
| --- | --- | --- |
| Personal Area Network (PAN) | A very small area around one person, such as connecting wireless headphones to a phone | Uses Bluetooth; short range; usually a few personal devices |
| Local Area Network (LAN) | A small geographical area such as a home, school or office | Usually owned and managed by one person or organisation; devices connect through switches and cables or wireless access points |
| Wide Area Network (WAN) | A large geographical area | Often under collective or distributed ownership; connects networks across cities or countries; the internet is the largest WAN |

### Wired and wireless connections

Wired networks use cables. Copper cables are cheaper and suit shorter distances within a building. Fibre optic cables carry data as pulses of light and suit long distances and high bandwidth, such as the backbone of a WAN or links between buildings.

| Wired networks | Wireless networks |
| --- | --- |
| Usually faster and more reliable | Allow devices to move around freely |
| Less affected by interference from walls or other devices | Quicker and cheaper to add a device; no cables to install |
| Harder to intercept without physical access, so often more secure | Signals weaken with distance and are blocked by walls; interference is possible |
| Cables limit where devices can be placed and can be trip hazards | Often slower than wired connections; radio signals can be intercepted, so encryption is important |

### Network protocols

A **protocol** is an agreed set of rules for how devices communicate over a network. Both devices must use the same protocol so that they format and interpret data in the same way.

| Protocol | Layer | Purpose |
| --- | --- | --- |
| TCP (Transmission Control Protocol) | Transport | Sets up communication between two hosts, agrees settings such as packet size and helps ensure data is delivered reliably |
| IP (Internet Protocol) | Internet | Addresses devices and routes packets across networks |
| HTTP (Hypertext Transfer Protocol) | Application | Transfers web pages between a web server and a browser; not encrypted |
| HTTPS (Hypertext Transfer Protocol Secure) | Application | An encrypted version of HTTP for secure web transactions |
| SMTP (Simple Mail Transfer Protocol) | Application | Sends and transfers email, for example from a client to a mail server and between servers |
| IMAP (Internet Message Access Protocol) | Application | Retrieves and manages email stored on a server, keeping mail synchronised across devices |

### The four-layer TCP/IP model

| Layer | Main function | Protocols named at this layer |
| --- | --- | --- |
| Application | Where network applications such as web browsers and email programs operate | HTTP, HTTPS, SMTP and IMAP |
| Transport | Sets up communication between the two hosts and agrees settings such as the size of packets | TCP |
| Internet | Addresses and packages data for transmission and routes packets across the network | IP |
| Link | Where network hardware such as the network interface card (NIC) is located, together with operating system device drivers | No named protocol required |

Data passes down the layers on the sending device and back up the layers on the receiving device. Each layer adds or reads its own information, so a web request created at the application layer is carried by TCP at the transport layer, addressed and routed by IP at the internet layer, and physically sent through the network hardware at the link layer.

### Network security methods

- **Authentication:** checking that a user or device is who it claims to be before allowing network access, for example with a username and password or multi-factor check.
- **Encryption:** encoding data so that only authorised parties with the key can read it. This protects data travelling across a network from interception.
- **Firewall:** a network security device that monitors incoming and outgoing traffic and allows or blocks it according to a set of rules.
- **MAC address filtering:** allows or blocks a device from joining a network based on the MAC address embedded in its network adapter. It is useful for small trusted networks but can be bypassed by someone who copies a permitted address, so it works best alongside other methods.

These methods work together: authentication controls who gets in, encryption protects data in transit, a firewall limits dangerous traffic, and MAC address filtering restricts which devices can connect.

## 3. What the examiner wants

Match the protocol to its exact job. "TCP sends email" is wrong; SMTP sends email. For layer questions, name both the layer and its function, and place HTTP, HTTPS, SMTP and IMAP at the application layer, TCP at the transport layer and IP at the internet layer. For scenario questions about security, choose a method that fits the threat and explain how it reduces the risk.

## 4. Mark scheme in plain words

- **Definitions:** one mark for a clear meaning, such as "a protocol is a set of rules for communication between devices".
- **Advantages and disadvantages:** one mark per developed point. "Wired is more reliable because it is less affected by interference" earns the mark; "wired is better" does not.
- **Protocol matching:** one mark per correct protocol or purpose. Learn the difference between HTTP and HTTPS and between SMTP and IMAP.
- **TCP/IP model:** marks for naming the layer and describing its main function. Include the correct protocols at the correct layers.
- **Security explanations:** one mark for the method and one for how it protects the data or system. Link the answer to the scenario, such as patient records or a school network.

## 5. Worked example

**Question (4 marks):** A clinic sends patient records from one building to another over the internet. Explain how HTTPS and a firewall help to protect the data. [4 marks]

**Model answer:** HTTPS is the encrypted version of HTTP, so when the records are sent through a web browser or web service, the data is scrambled in transit and cannot be read by anyone who intercepts it. HTTPS also helps confirm that the browser is connected to the legitimate website rather than an impostor. A firewall monitors incoming and outgoing network traffic and blocks traffic that does not match the clinic's security rules, which reduces the risk of unauthorised access or malicious data reaching the clinic's computers.

## 6. Exam tips

1. Link each security method to the risk it reduces; do not just list methods.
2. Remember that HTTPS is encrypted HTTP and is used for secure web transactions, while SMTP sends email and IMAP retrieves it.
3. For "compare wired and wireless" questions, give at least one advantage and one disadvantage of each, or two points on each side if the mark tariff is higher.
4. Learn the TCP/IP layers in order and attach the named protocols: HTTP, HTTPS, SMTP and IMAP at the application layer; TCP at transport; IP at internet.
5. If asked where a firewall should be placed, say between the network and the internet, where it can filter traffic entering and leaving.
6. Use the exact term "MAC address filtering" and explain that it uses the physical address built into the network adapter.
7. Be aware that removed content may appear in old past papers. Do not spend revision time on LAN topologies, Ethernet, Wi-Fi, UDP or FTP for the current exams.

## 7. Common mistakes

- **Saying the internet is a LAN.** The internet is the largest example of a WAN.
- **Mixing up SMTP and IMAP.** SMTP sends mail; IMAP retrieves and manages mail stored on a server.
- **Saying HTTPS is just a faster HTTP.** HTTPS is HTTP with encryption for secure transactions.
- **Placing IP at the transport layer.** IP operates at the internet layer; TCP operates at the transport layer.
- **Confusing authentication with encryption.** Authentication checks identity; encryption scrambles data so it cannot be read without the key.
- **Thinking MAC address filtering is foolproof.** A MAC address can be spoofed, so filtering should support other security measures.
- **Describing wireless as always better because it has no cables.** Wireless is less reliable, slower and easier to intercept unless encrypted.

## 8. Key terms

| Term | Simple definition |
| --- | --- |
| Computer network | Two or more devices connected to share data, resources and services |
| PAN | A personal area network over a very short range, usually using Bluetooth |
| LAN | A local area network covering a small area and usually owned by one organisation |
| WAN | A wide area network covering a large area, often with distributed ownership; the internet is the largest WAN |
| Protocol | An agreed set of rules for communication between devices |
| TCP | A transport-layer protocol that sets up communication and helps ensure data is delivered reliably |
| IP | An internet-layer protocol that addresses devices and routes packets across networks |
| HTTP and HTTPS | Protocols for transferring web pages; HTTPS is the encrypted, secure version |
| SMTP | A protocol for sending and transferring email |
| IMAP | A protocol for retrieving and managing email stored on a server |
| Firewall | A device that monitors traffic and allows or blocks it using security rules |
| Encryption | Encoding data so that only authorised people can read it |
| MAC address filtering | Allowing or blocking devices from a network based on their hardware address |
| NIC | Network interface card; the hardware that connects a device to a network |

## 9. Specification links

- 3.5 Fundamentals of computer networks: network definition and advantages/disadvantages; PAN, LAN and WAN; wired and wireless networks; network protocols; need for and methods of network security; the four-layer TCP/IP model.
- Assessed on Paper 2 (8525/2).
- This note matches AQA GCSE Computer Science 8525 specification version 1.5 (November 2026) for exams from summer 2027, which removed LAN topologies and the Ethernet, Wi-Fi, UDP and FTP protocols. Confirm any specification updates with your teacher.
