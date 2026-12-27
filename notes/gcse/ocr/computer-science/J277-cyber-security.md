**Specification:** OCR GCSE (9–1) Computer Science J277 · **Topic:** Cyber Security

Cyber security is about protecting computer systems, networks and data from attacks. Paper 1 tests the main threats and the methods used to identify and prevent vulnerabilities. You need to know how each attack works, its purpose, and how a matching defence reduces the risk.

## 1. At a glance

| Item | Detail |
| --- | --- |
| Where assessed | J277/01 Computer systems: 1.4.1 Threats to computer systems and networks; 1.4.2 Identifying and preventing vulnerabilities |
| Paper | J277/01: 1 hour 30 minutes, 80 marks, 50% of the GCSE |
| Calculator | Not allowed |
| Related content | 1.3.2 encryption for secure network transfers; 1.6.1 legal impacts such as the Computer Misuse Act 1990 and the Data Protection Act 2018 |
| Question styles | Matching threats to definitions, explaining how an attack works, recommending and justifying prevention methods, and extended response questions |

## 2. What you need to know

### Threats to computer systems and networks (1.4.1)
| Threat | How it works | Purpose or impact |
| --- | --- | --- |
| Malware | Malicious software installed on a device. A **virus** attaches to a file and spreads when the file is run; a **worm** copies itself across networks without needing a host file; a **trojan** pretends to be useful software; **ransomware** encrypts files and demands payment; **spyware** secretly records activity or keystrokes. | To damage systems, steal data, spy on users, or make money through ransomware. |
| Social engineering | Manipulating people into revealing information or giving access. **Phishing** uses fake emails or messages that appear to come from a trusted organisation and ask the user to click a link or enter details. People are often the weakest point in security. | To steal passwords, bank details or personal data, or to install malware. |
| Brute-force attack | Trying many passwords or keys systematically until the correct one is found. | To gain unauthorised access to an account or system. |
| Denial of service (DoS) | Flooding a server or network with so many requests or so much traffic that it cannot respond to legitimate users. A distributed denial of service (DDoS) uses many compromised devices at once. | To make a service unavailable, cause disruption or damage reputation. |
| Data interception and theft | Capturing data as it travels across a network, for example by eavesdropping on an unsecured Wi-Fi network or intercepting traffic between a client and server. | To steal personal data, login details or confidential information. |
| SQL injection | Entering malicious SQL code into an input field so that the database runs unintended commands. This can bypass a login, reveal records, or change or delete data. | To access, steal or damage data stored in a database. |

A **SQL injection** happens when a program builds a database query by joining raw user input directly into SQL. Here is an illustration:

```text
Intended SQL:  SELECT * FROM users WHERE username = 'alice' AND password = 'secret';
Attacker types in the username box:  ' OR '1'='1' --
Resulting SQL: SELECT * FROM users WHERE username = '' OR '1'='1' --' AND password = '';
```

The condition `'1'='1'` is always true, and the comment symbol turns the rest of the line into a comment, so the password check is ignored. A secure program treats user input as data, not as SQL code. It validates input and uses **parameterised queries** (also called prepared statements):

```python
import sqlite3

conn = sqlite3.connect("school.db")
cursor = conn.cursor()
username = input("Username: ")
password = input("Password: ")
cursor.execute(
    "SELECT * FROM users WHERE username = ? AND password = ?",
    (username, password),
)
rows = cursor.fetchall()
print(len(rows) > 0)  # True if a matching user was found
```

In a real system, passwords should also be stored as salted hashes, never as plain text. The parameterised query above shows how the database treats the input as data rather than executable SQL.

### Identifying and preventing vulnerabilities (1.4.2)
| Method | How it helps |
| --- | --- |
| Anti-malware software | Scans files, downloads and email attachments for known malware patterns (signatures) or suspicious behaviour. It can block, quarantine or remove malware and should be kept updated. |
| Firewall | Monitors and filters incoming and outgoing network traffic using rules. It can block unauthorised connections, suspicious IP addresses or certain ports and services. |
| Encryption | Scrambles data so that it is unreadable if intercepted. It can protect data in transit (for example HTTPS or a VPN) and data at rest on a device. |
| User access levels | Give each user only the permissions needed for their role (least privilege). For example, students cannot change admin settings, so a compromised student account causes less damage. |
| Secure passwords | Use long passwords or passphrases that are difficult to guess, avoid reusing passwords and never share them. Multi-factor authentication (MFA) adds a second check such as a code or fingerprint. |
| Penetration testing | An authorised simulated attack on a system to find weaknesses before criminals do. External tests check from outside the organisation; internal tests check what an insider could access. Findings are fixed. |
| Network forensics | Captures and analyses network traffic and logs to investigate an attack or suspicious activity, find its source and method, and gather evidence. |
| Network policies | Written rules for acceptable use, password rules, access control, backups, incident response and staff responsibilities. Policies guide behaviour and make security consistent. |
| Physical security | Locks, CCTV, security guards, biometric access and locked server rooms stop people from physically accessing or stealing equipment. |
| Staff training | Teaches employees to recognise phishing, report suspicious messages and follow security policies, reducing the risk from social engineering. |
| Software updates and patches | Fix known security bugs before attackers can exploit them. |
| Regular backups | Copies of important data kept separately (ideally offline or off-site) allow recovery after ransomware, theft or hardware failure. |

A **network policy** might include a password policy, an acceptable use policy, rules about installing software, and an incident response plan. **Penetration testing** is about finding weaknesses; **network forensics** is about investigating and analysing activity, often after an incident. **Anti-malware** protects against malicious software; a **firewall** controls network traffic. They do different jobs and should be used together.

## 3. What the examiner wants

- **How and why for each threat.** Do not just name malware. Say how it gets onto a system and what it is designed to do.
- **A defence matched to the threat.** For example, phishing is reduced by staff training and email filtering; SQL injection is reduced by input validation and parameterised queries; data interception is reduced by encryption.
- **Specific prevention explanations.** "A firewall" on its own earns little. Add what it does: "A firewall filters incoming and outgoing traffic using rules, so unauthorised connections are blocked."
- **Scenario context.** If the question describes a school, hospital or online shop, link your points to its data, users and systems.
- **Correct technical terms.** Use terms such as malware, phishing, brute force, denial of service, SQL injection, firewall, encryption and penetration testing accurately.
- **A balanced extended answer.** For 8-mark questions, discuss both risks and measures, and finish with a supported judgement.

## 4. Mark scheme in plain words

Most threats and prevention questions use a **points-based mark scheme**. For example, a 3-mark "Explain how a phishing attack works" question typically rewards:
1. an attacker sends a fake message pretending to be a trusted organisation;
2. the message asks the user to click a link, open an attachment or enter login details;
3. the user is tricked into giving away information or installing malware.

For "describe two ways to reduce the risk" questions, each prevention method needs a specific explanation. Naming a firewall earns a mark only when the question asks for a name; if it asks how the method helps, you must explain its job.

For a comparison question, give a point about both methods. For an 8-mark extended response, a high-scoring answer explains several threats and defences in the context of the scenario, shows why they matter, and reaches a clear judgement. A middle-scoring answer lists some correct methods but does not explain how they work or link them to the context.

## 5. Worked example

**Question:** An online shop stores customer accounts in a database. Explain how an attacker could use SQL injection to access customer data, and describe two ways the shop could reduce this risk. (6 marks)

**Model answer:** SQL injection happens when the shop's website puts user input directly into a database query without treating it as data. For example, an attacker could type SQL code such as an `OR` condition into a login or search box. The database then runs the altered query, which may return every row in the table or bypass the login check. This could let the attacker read customer names, addresses and order details, which would also be a serious breach of personal data under the Data Protection Act 2018.

One way to reduce the risk is to use **input validation and sanitisation** on every input field. The shop should check the type, length and allowed characters of the input, and reject or clean anything unexpected before it reaches the database. A second way is to use **parameterised queries** (prepared statements), so the database treats the input as data and never as executable SQL. The shop should also give the website's database account only the permissions it needs, hide detailed error messages, and carry out penetration testing to find weaknesses before attackers do.

## 6. Exam tips

- Learn one attack at a time using three columns: how it works, purpose, prevention.
- For SQL injection, remember the two words that fix it: validation and parameterised queries (plus least-privilege access).
- Do not confuse a firewall with anti-malware software: one filters network traffic, the other scans for malicious files.
- Use multi-factor authentication as an extra layer beyond a strong password.
- Include staff training for social engineering questions, because people are the target of those attacks.
- For 8-mark questions, use short paragraphs: two or three threats or risks, matching defences, and a judgement.
- If a question asks for two methods, describe two clearly separate methods rather than repeating one twice.

## 7. Common mistakes

- **Confusing viruses and worms.** A virus needs a host file or user action to spread; a worm can copy itself across a network.
- **Calling all malware "a virus".** Malware includes viruses, worms, trojans, ransomware and spyware.
- **Confusing phishing with brute force.** Phishing tricks a person; brute force tries many passwords automatically.
- **Saying a firewall stops all attacks.** A firewall filters traffic using rules; it does not stop a user from being tricked by phishing or fix a weak password.
- **Saying anti-malware makes a system completely safe.** New malware may not match known signatures, so updates and other defences are still needed.
- **Writing "use a strong password" without explaining why.** Long, unique passwords are harder to guess or brute-force.
- **Mixing up penetration testing and network forensics.** Penetration testing finds weaknesses in advance; network forensics investigates and analyses activity.
- **Confusing SQL injection with a denial of service attack.** SQL injection targets the database through input; DoS floods a service with traffic.
- **Forgetting that encryption makes intercepted data unreadable but does not stop interception.**

## 8. Key terms

| Term | Simple definition |
| --- | --- |
| Malware | Malicious software designed to damage, disrupt or gain access to a system. |
| Virus | Malware that attaches to a file and spreads when the file is run. |
| Worm | Malware that copies itself across networks without needing a host file. |
| Trojan | Malware hidden inside software that appears to be legitimate. |
| Ransomware | Malware that encrypts files or locks a system and demands payment. |
| Social engineering | Tricking people into revealing information or giving access. |
| Phishing | Fake messages that pretend to be from a trusted organisation to steal information. |
| Brute-force attack | Trying many passwords systematically until the correct one is found. |
| Denial of service | Overloading a service with traffic so legitimate users cannot use it. |
| Data interception | Capturing data while it travels across a network. |
| SQL injection | Putting malicious SQL into an input field so the database runs unintended commands. |
| Firewall | Software or hardware that filters network traffic using rules. |
| Anti-malware software | Software that detects, blocks, quarantines or removes malicious software. |
| Encryption | Scrambling data so that only someone with the correct key can read it. |
| Penetration testing | An authorised simulated attack to find security weaknesses. |
| Network forensics | Capturing and analysing network traffic and logs to investigate incidents. |
| User access level | The permissions given to a user account, ideally only what the role needs. |
| Multi-factor authentication | Using two or more different checks to confirm a user's identity. |

## 9. Specification links

This note covers **J277/01 Computer systems**: 1.4.1 Threats to computer systems and networks and 1.4.2 Identifying and preventing vulnerabilities. It also links to 1.3.2 encryption and 1.6.1 legal impacts. OCR J277 has no optional units: both J277/01 and J277/02 are compulsory. Confirm your entry and any specification updates with your teacher.
