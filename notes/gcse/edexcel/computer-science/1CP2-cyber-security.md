**Specification:** Pearson Edexcel GCSE (9–1) Computer Science 1CP2 · **Topic:** Cyber Security

Cyber security is tested in Paper 1, mainly through Topic 4 Section 4.2 Network security and Topic 5 Section 5.3 Cybersecurity. Questions often give a scenario, such as a small business or a hospital, and ask you to identify a threat and explain how a named defence reduces the risk. Be specific about how each threat works.

## 1. At a glance

| Item | Detail |
| --- | --- |
| Paper | Paper 1: Principles of Computer Science (1CP2/01) |
| Specification | 4.2.1 network security; 5.3.1 malware and attacks; 5.3.2 protection methods; 3.2.3 robust software, audit trails and code reviews |
| Question styles | Identify, describe how a threat works, explain how a defence protects a system, suggest and justify measures, 6-mark discuss questions |
| Key terms | Malware, virus, worm, Trojan, ransomware, key logger, social engineering, phishing, penetration testing, encryption, firewall |
| Calculator | Not allowed |

## 2. What you need to know

### Why cyber security matters

A cyber attack can steal or expose personal data, damage or delete files, stop systems from working and damage an organisation's reputation and finances. Security aims to protect:

- **Confidentiality:** only authorised people can read data.
- **Integrity:** data is accurate and has not been altered without permission.
- **Availability:** systems and data are accessible when needed.

A **threat** is something that could cause harm, such as malware or a hacker. A **vulnerability** is a weakness that a threat can exploit, such as unpatched software or a weak password. Good security uses several layers of defence, because no single measure stops every attack.

### Malware

**Malware** means malicious software. The specification names five types:

| Malware | How it works | Typical effect |
| --- | --- | --- |
| Virus | Attaches itself to a host file or program and spreads when that file is opened or executed, often by sharing it with others. | Corrupts files, slows the system or damages software. |
| Worm | Self-replicating program that spreads across networks by itself, without needing a host file or the user to open anything. | Consumes network bandwidth and can overload or slow many systems. |
| Trojan | Disguised as legitimate or useful software that the user is tricked into installing. | Opens a backdoor so an attacker can access the system or steal data. |
| Ransomware | Encrypts the victim's files and demands payment for the decryption key. | Files become unreadable until a ransom is paid; data may still be lost. |
| Key logger | Records every keystroke made on a device, often secretly as part of another piece of malware or a physical device. | Captures passwords, card numbers and private messages. |

A virus needs a host and usually a user action to spread. A worm spreads on its own. A Trojan relies on deception. Ransomware blocks access; a key logger secretly records input. Exam questions often test these differences.

### Technical vulnerabilities and how hackers exploit them

- **Unpatched or out-of-date software:** known security bugs remain open. Attackers can use published exploits against systems that have not installed updates, so patching promptly closes those holes.
- **Out-of-date anti-malware:** new malware may not be recognised if the malware definitions and software are old, leaving the system unprotected.
- **Weak or reused passwords:** attackers can guess them, use brute force or reuse passwords leaked from another site.
- **Misconfigured access rights:** too many users have admin rights or can read data they do not need.
- **Unsecured networks and devices:** open Wi-Fi, default router passwords and devices without updates give attackers an easy way in.

### Social engineering

**Social engineering** manipulates people into giving away information or access rather than attacking software directly. Common methods:

- **Phishing:** fake emails, messages or websites that look genuine and ask the victim to click a link, open an attachment or enter login/bank details.
- **Spear phishing:** a targeted phishing message aimed at a specific person or organisation, using personal details to seem convincing.
- **Smishing and vishing:** phishing by SMS text message or voice phone call.
- **Baiting:** leaving something tempting, such as an infected USB drive or a fake free download, for the victim to use.
- **Tailgating:** following an authorised person through a secure door without using a pass.
- **Shoulder surfing:** watching someone type a password or PIN.
- **Impersonation or pretexting:** pretending to be IT support, a manager or a bank to persuade someone to reveal information.

Social engineering is hard to stop with software alone. Staff training, clear reporting procedures and multi-factor authentication reduce the risk.

### Identifying vulnerabilities

- **Penetration testing:** an authorised, simulated attack on a system to find weaknesses before criminals do. The tester plans the scope, tries to break in using tools and manual techniques, then reports the findings and fixes. It may test external access from the internet or internal access inside the organisation.
- **Ethical hacking:** authorised hacking with written permission. An ethical hacker uses similar tools to a criminal but reports vulnerabilities to the owner instead of exploiting them.
- **Audit trails:** logs that record who did what and when. Unusual logins or file changes can be spotted and traced.
- **Code reviews:** another programmer checks code for bugs, logic errors, poor validation and security flaws before release.

### Protection methods

| Defence | How it protects | Best against |
| --- | --- | --- |
| Anti-malware | Scans files, memory and downloads for known malware signatures and suspicious behaviour, then blocks, quarantines or removes threats. Update it regularly. | Viruses, worms, Trojans, ransomware, key loggers. |
| Encryption | Converts readable data (plaintext) into unreadable ciphertext using a key. Only someone with the key can decrypt it. Used for HTTPS, encrypted storage and VPNs. | Data theft and interception; if data is stolen it is useless without the key. |
| Acceptable use policy (AUP) | Written rules for users: what they may access, how to handle data, no unauthorised software or USB devices, and how to report incidents. Supported by training. | Risky user behaviour, social engineering, accidental data loss. |
| Backup and recovery procedures | Regular backups copied off-site and offline, with tested restore steps. | Ransomware, hardware failure, accidental deletion; restores availability. |
| Access control | Unique accounts, strong passwords, multi-factor authentication, permissions and least privilege; disable accounts when people leave. | Unauthorised access, key loggers, password theft, insider misuse. |
| Physical security | Locks, CCTV, security staff, locked server rooms and cable locks on devices. | Tailgating, theft of devices, shoulder surfing, physical tampering. |
| Firewalls | Inspect incoming and outgoing network traffic and allow or block it using rules. | Unauthorised network connections, hacking and some malware. |
| Patching and updates | Install operating system and application updates promptly to fix known vulnerabilities. | Exploits against unpatched software. |
| Staff training | Teach users to spot phishing, baiting and impersonation and to report incidents. | Social engineering and accidental mistakes. |

No single defence is enough. For example, encryption does not stop malware running on a computer, and backups do not stop a phishing email arriving; combining measures gives defence in depth.

## 3. What the examiner wants

- **Accurate mechanisms.** Say how a threat works, not just its name: "ransomware encrypts files and demands payment for the key".
- **Threat-specific defences.** Match the defence to the threat with a reason: "offline backups let the hospital restore files without paying the ransom" or "staff training helps users recognise phishing emails before clicking links".
- **Scenario detail.** If the scenario involves customer card data, mention encryption, access control, firewalls and PCI DSS-type care; if it involves a school, mention AUPs, training and filtered access.
- **Balanced discussion for 6-mark questions.** Give threats and defences, consider cost or usability trade-offs, and finish with a clear judgement.

## 4. Mark scheme in plain words

| Question type | How marks are earned |
| --- | --- |
| Identify or state (1 mark) | A correct named threat, defence or vulnerability. |
| Describe how a threat works (2–3 marks) | A mark for a correct process or effect, such as "a worm copies itself and spreads across a network without a host file". |
| Explain how a defence protects a system (2–4 marks) | Name the defence, explain what it does, and link it to the risk it reduces. "Use encryption because it scrambles data so a thief cannot read stolen records" earns more than "use encryption". |
| Suggest protections for a scenario (4–6 marks) | Different relevant measures with a reason each, applied to the scenario. |
| Discuss (6 marks) | A balanced answer with developed points on more than one side and a clear conclusion. Level 1 is simple identification; Level 2 links threats and defences; Level 3 gives a well-developed judgement with trade-offs. |

## 5. Worked example

**Question:** A hospital stores patient records on a network. Discuss the cyber security threats the hospital faces and how it should protect patient data. (6 marks)

**Model answer:** Patient records are valuable, so the hospital faces several threats. Ransomware could encrypt records and demand payment, stopping doctors from accessing them. Phishing emails could trick staff into revealing passwords, and a key logger on a compromised computer could capture further logins. Unpatched software could let a hacker access the network. The hospital should protect records with several layers. Anti-malware and prompt software updates reduce the chance of infection. Staff training and multi-factor authentication make phishing less likely to succeed. Encryption of stored records and HTTPS on remote access protect confidentiality if data is intercepted, while strict access control ensures only authorised clinical staff can open a patient's record. Regular offline backups and tested recovery procedures let the hospital restore records after ransomware without paying. A firewall and physical security on server rooms add further protection. These measures cost money and can make systems slightly slower to use, but the risk to patient safety and privacy is too serious to rely on one defence alone; a combination of staff training, patching, access control, encryption and backups gives the strongest protection.

## 6. Exam tips

- Learn each malware type with a one-line "how it spreads" summary and a one-line "effect".
- When asked for "one way to protect", always name the method, say what it does and link it to the threat in the scenario.
- Do not repeat the same defence in different words; examiners look for different points.
- For social engineering, remember it targets people, so training and verification procedures are key defences.
- Practise 6-mark "discuss" answers with two developed threats, two developed defences and a short conclusion.
- Remember that ethical hacking and penetration testing require permission; without permission the same actions are a crime.
- Check whether the question asks for network security (4.2) or cyber security (5.3), and include the specific terms from that section.

## 7. Common mistakes

- **Confusing viruses and worms.** A virus needs a host file and usually a user action; a worm self-replicates across networks on its own.
- **Calling ransomware a virus that deletes files.** Ransomware encrypts files and demands payment for the key.
- **Thinking encryption stops malware.** Encryption protects confidentiality; it does not stop malicious software from running or stop phishing.
- **Saying backups protect against everything if they are always connected.** If ransomware can reach the backups, they may be encrypted too; keep offline or off-site copies and test restores.
- **Treating a firewall as anti-malware.** A firewall filters network traffic; it does not scan for viruses.
- **Forgetting that HTTPS protects data in transit only.** Data stored on a server still needs protection such as encryption and access control.
- **Describing social engineering as a software bug.** It exploits human trust through phishing, baiting, tailgating or impersonation.
- **Giving a one-sided answer to a discuss question.** Include trade-offs such as cost, user convenience and staff time.

## 8. Key terms

| Term | Simple definition |
| --- | --- |
| Malware | Malicious software designed to harm, disrupt or gain unauthorised access to a system. |
| Virus | Malware that attaches to a host file and spreads when the file is run. |
| Worm | Self-replicating malware that spreads across networks without a host file. |
| Trojan | Malware disguised as legitimate software that tricks a user into installing it. |
| Ransomware | Malware that encrypts files and demands payment for the decryption key. |
| Key logger | Software or hardware that secretly records keystrokes. |
| Social engineering | Manipulating people into giving away information or access. |
| Phishing | Fake messages or websites that trick users into revealing data or installing malware. |
| Vulnerability | A weakness that a threat can exploit. |
| Penetration testing | Authorised simulated attacks to find security weaknesses. |
| Ethical hacking | Authorised testing of systems to find and report vulnerabilities. |
| Encryption | Encoding data so it cannot be read without the correct key. |
| Firewall | Hardware or software that filters network traffic using rules. |
| Acceptable use policy | Rules that state how users must use an organisation's computer systems. |
| Audit trail | A log of activity that can be used to detect and investigate incidents. |

## 9. Specification links

- Topic 4 Section 4.2.1 network security: importance, identifying vulnerabilities (penetration testing, ethical hacking) and protection (access control, physical security, firewalls).
- Topic 5 Section 5.3.1: malware (viruses, worms, Trojans, ransomware, key loggers), technical vulnerabilities (unpatched software, out-of-date anti-malware) and social engineering.
- Topic 5 Section 5.3.2: protection methods (anti-malware, encryption, acceptable use policies, backup and recovery procedures).
- Topic 3 Section 3.2.3: robust software, audit trails and code reviews.
- Confirm with your teacher which named acts and examples your class covers; the Edexcel 1CP2 specification asks about data protection and cyber security principles, and named UK laws such as the Data Protection Act 2018 may be used as examples.
