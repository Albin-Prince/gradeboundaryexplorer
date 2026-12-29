**Specification:** AQA A-Level Computer Science 7517 — 4.9.2 Networking.

## 1. Network topologies

A **physical star topology** connects every device to a central switch or hub. Each device has its own link, so a faulty cable affects only one device; the centre is a single point of failure. A **logical bus topology** describes how data is transmitted: all devices share a common communication medium and a message is broadcast so every device receives it, although only the addressed device processes it. A network wired as a physical star can behave logically as a bus when a bus protocol and appropriate switching are used. Distinguish the physical wiring from the logical data path.

## 2. Host networking models

- **Peer-to-peer (P2P):** each computer has equal status and can act as both client and server, sharing files or resources directly. It is cheap and simple for small home or office networks but has weaker central security and backup, and performance can vary.
- **Client–server:** clients request services and one or more servers provide them, for example file, web, email or database servers. This gives centralised control, security, backup and scalability, but servers cost more and a server failure can disrupt many clients.

## 3. Wireless networking

**WiFi** is a wireless local area network based on international standards (IEEE 802.11). It lets devices connect to a network without cables. Required components include a **wireless network adapter** in each device and a **wireless access point (WAP)** connected to the wired network. The **SSID** is the network name broadcast by the access point; hiding it reduces casual discovery but is not strong security.

Wireless networks are secured by strong encryption such as **WPA/WPA2/WPA3**, disabling SSID broadcast, MAC address allow lists and strong passwords. Because radio is shared, devices use **CSMA/CA** (Carrier Sense Multiple Access with Collision Avoidance): a device senses the medium, waits if busy, and after a random backoff transmits. With **RTS/CTS** (Request to Send / Clear to Send), a device reserves the medium through the access point, reducing collisions from hidden nodes. AQA does not require CSMA/CD, which is used on wired Ethernet.

## 4. Worked example

A school office has desktop computers wired to a central switch (physical star) running an Ethernet-based network; file requests go to one file server (client–server). Staff laptops connect through WAPs using WPA2. When several laptops send at once, CSMA/CA makes them wait and back off, and optional RTS/CTS protects large transmissions.

## 5. Exam tips and common mistakes

- Do not describe a logical bus as requiring a single physical cable in every case.
- WiFi is wireless; WAP connects wireless devices to the wired network.
- Hiding an SSID is not encryption.
- MAC allow lists are not sufficient on their own because MAC addresses can be spoofed.

## 6. Specification link

AQA 7517, 4.9.2 Networking (4.9.2.1–4.9.2.3): physical star and logical bus, peer-to-peer and client–server, wireless networking, WPA, SSID, MAC filtering and CSMA/CA with and without RTS/CTS.
