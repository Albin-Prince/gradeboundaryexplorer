**Specification:** OCR A-Level Computer Science H446 — 1.3.3 Networks (Component 01, Computer systems).

## 1. Characteristics, protocols and standards

A network connects devices so they can share data, hardware and services. Key characteristics include bandwidth, latency, reliability, security, scalability and topology. **Protocols** are agreed rules for communication; **standards** ensure equipment from different manufacturers interoperates. Examples include TCP, IP, HTTP/HTTPS, FTP, SMTP, POP3/IMAP and Ethernet.

A **LAN** covers a small area such as a school and is usually owned by one organisation; a **WAN** covers a large area and uses links leased from providers, such as the internet. Benefits of networking include central data, shared peripherals and communication; drawbacks include cost, security risks and dependence on the network.

## 2. TCP/IP stack and the internet

The **TCP/IP stack** is a layered model:

- **Application layer:** protocols such as HTTP, HTTPS, SMTP, FTP and DNS.
- **Transport layer:** TCP (connection-oriented, reliable, retransmits lost packets, orders segments) or UDP (connectionless, low overhead, no guarantee).
- **Internet layer:** IP addresses and routing packets between networks.
- **Link layer:** physical transmission and MAC addressing on the local network.

**Protocol layering** lets each layer provide services to the layer above and use the layer below without knowing its details, simplifying design and allowing one layer to change independently.

**DNS (Domain Name System)** translates human-readable domain names into IP addresses by querying a hierarchy of name servers. **Packet switching** splits data into packets with headers and routes each packet independently, which is resilient and efficient; packets may arrive out of order. **Circuit switching** reserves a dedicated path for the whole communication, giving predictable timing but wasting capacity when idle.

## 3. Network security and hardware

Threats include malware, phishing, man-in-the-middle interception, denial of service, packet sniffing and unauthorised access. Countermeasures include **firewalls** (filter traffic by rules), **proxies** (intermediate and filter requests), **encryption** (protect data in transit), strong authentication, VLANs and regular patching.

Hardware includes routers (connect networks and route packets using IP addresses), switches (forward frames within a LAN using MAC addresses), hubs (repeat signals to all ports, inefficient and insecure), access points (wireless), network interface cards (NICs), modems and cables (copper or fibre).

## 4. Client-server and peer-to-peer

In a **client-server** network, clients request services from central servers, which manage authentication, files, email or web content. This is easier to manage, back up and secure centrally, but servers cost money and can be a single point of failure or bottleneck. In a **peer-to-peer (P2P)** network, each device can act as both client and server and share files directly. P2P scales cheaply and avoids a central server, but management, security and consistency are harder.

## 5. Exam tips and common mistakes

- State what each layer does; do not just list protocols.
- TCP guarantees delivery and order; UDP does not.
- DNS resolves names to IP addresses; it does not assign IP addresses (DHCP does that).
- Routers use IP addresses; switches use MAC addresses.

## 6. Specification link

OCR A-Level Computer Science H446, 1.3.3 Networks.
