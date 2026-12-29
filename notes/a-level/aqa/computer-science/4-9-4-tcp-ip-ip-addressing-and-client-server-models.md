**Specification:** AQA A-Level Computer Science 7517 — 4.9.4 The Transmission Control Protocol/Internet Protocol (TCP/IP) protocol.

## 1. TCP/IP stack

The four layers are:

- **Application layer:** protocols used by applications such as HTTP, HTTPS, FTP, SMTP, POP3 and SSH. It prepares data for transport.
- **Transport layer:** TCP or UDP. TCP provides reliable, ordered delivery with acknowledgements, retransmission and flow control; UDP is connectionless and faster but unreliable. **Ports** identify applications: well-known ports (0–1023) are reserved for standard services (HTTP 80, HTTPS 443, SMTP 25, POP3 110, SSH 22), while clients use temporary **ephemeral ports** for a connection. A **socket** is an IP address plus a port number.
- **Network layer:** IP routes packets between networks using IP addresses; it handles addressing and fragmentation.
- **Link layer:** moves frames over a local link, using **MAC addresses** for hardware delivery within the local network.

## 2. Protocols and addressing

Standard application protocols: **FTP** transfers files (anonymous or authenticated); **HTTP/HTTPS** request and deliver web pages (HTTPS encrypts with TLS); **POP3** retrieves email; **SMTP** sends email; **SSH** provides encrypted remote login and file transfer. A web server serves pages; a browser requests and renders them.

An IPv4 address is 32 bits; an IPv6 address is 128 bits, introduced because IPv4 addresses are exhausted. An IP address has a network identifier and host identifier. A **subnet mask** identifies which bits are the network part, allowing a network to be split into subnets. **Public** IP addresses are routable on the Internet; **private** addresses (such as 192.168.x.x) are non-routable and used inside local networks. **DHCP** automatically assigns IP addresses, masks, gateway and DNS settings to hosts. **NAT** translates private addresses to a public address for outbound traffic, conserving IPv4 space. **Port forwarding** maps an external port to a specific internal host so incoming connections reach a service.

## 3. Client-server and web models

In the **client–server model**, a client sends a request and a server returns a response. **WebSocket** provides a persistent full-duplex connection over TCP between browser and server, useful for chat, games and live updates. **CRUD** means Create, Retrieve, Update, Delete. **REST** maps CRUD to HTTP methods: GET/SELECT, POST/INSERT, PUT/UPDATE and DELETE/DELETE. Data is commonly transmitted as **JSON** or **XML**; JSON is more compact, easier to read and faster to parse than XML.

**Thin clients** rely on a server for processing and storage; they are cheap and easy to manage but need a network and powerful server. **Thick (fat) clients** do more processing locally; they work offline and use local resources but are costlier to manage and update.

## 4. Exam tips and common mistakes

- Do not confuse port numbers with IP addresses; a socket combines both.
- SMTP sends mail; POP3 retrieves it; HTTP is not encrypted, HTTPS is.
- NAT conserves public IPv4 addresses; it does not replace firewalls.
- Well-known ports are for servers; client ports are temporary.

## 5. Specification link

AQA 7517, 4.9.4 (4.9.4.1–4.9.4.11): TCP/IP layers, sockets, MAC addresses, ports, application protocols, email/web, IPv4/IPv6, subnet masks, DHCP, NAT, port forwarding, client-server, WebSocket, REST/CRUD, JSON/XML and thin versus thick clients.
