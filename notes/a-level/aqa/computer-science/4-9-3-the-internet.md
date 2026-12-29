**Specification:** AQA A-Level Computer Science 7517 — 4.9.3 The Internet.

## 1. How the Internet works

The Internet is a global network of interconnected networks. Data is sent using **packet switching**: messages are split into packets containing a header (source and destination addresses, sequence number, protocol) and payload. **Routers** forward each packet independently along a route to its destination, where packets are reassembled in order. A **gateway** connects networks that use different protocols, translating between them. Routing uses routing tables that may be updated dynamically by routing protocols.

A **URL** specifies the protocol, domain name and path of a resource, for example https://www.example.com/page. A **domain name** is a human-readable name such as example.com; it is organised hierarchically from right to left (root, top-level domain, second-level domain, subdomains). A **fully qualified domain name (FQDN)** gives the complete name from host to top-level domain. An **IP address** identifies an interface on a network. **DNS** (Domain Name System) servers resolve domain names to IP addresses using a distributed hierarchy and caching. **Internet registries** allocate domain names and address blocks and keep them unique.

## 2. Internet security

- **Firewall:** filters traffic using **packet filtering** (rules on addresses, ports and protocols), a **proxy server** (intercepts and checks requests) or **stateful inspection** (tracks connections and verifies packets belong to a valid session).
- **Symmetric encryption:** one shared secret key encrypts and decrypts; fast but key distribution is hard. **Asymmetric encryption:** a public key encrypts and a matching private key decrypts (or signs); solves key exchange but is slower. **Key exchange** lets parties agree a shared session key.
- **Digital certificates** bind a public key to an identity and are issued by trusted certificate authorities. **Digital signatures** use the sender's private key to prove authenticity and integrity.
- **Malware:** viruses attach to files and spread when executed; worms self-replicate across networks; trojans disguise themselves as useful software. Defences include good code quality, patching, antivirus, monitoring, least privilege and user education.

## 3. Worked example

You enter a URL in a browser. DNS resolves the domain to an IP address. The browser opens a TLS connection: the server presents a certificate, keys are exchanged, and HTTPS encrypts the request. Packets are routed across the Internet. A firewall at the server or network boundary admits traffic to port 443 and blocks unexpected inbound connections.

## 4. Exam tips and common mistakes

- Do not say packets always follow the same route or arrive in order.
- A router forwards packets between networks; a gateway translates between different protocols.
- Hiding an SSID is not Internet security; explain encryption and certificates.
- A digital signature proves integrity and origin, not confidentiality.

## 5. Specification link

AQA 7517, 4.9.3 The Internet (4.9.3.1–4.9.3.2): structure, packet switching, routers, gateways, routing, URLs, FQDNs, DNS, registries, firewalls, encryption, certificates, signatures and malware.
