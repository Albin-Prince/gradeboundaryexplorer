**Specification:** AQA GCSE Computer Science 8525 · **Topic:** Cyber Security

Cyber security is about protecting systems, networks, programs and data from attack, damage or unauthorised access. Paper 2 asks you to describe threats, explain how they work, choose suitable protection, and explain what penetration testing is used for. Use clear cause-and-effect answers linked to a scenario.

## 1. At a glance

| Item | Detail |
| --- | --- |
| Section | 3.6 Cyber security: 3.6.1 Fundamentals of cyber security, 3.6.2 Cyber security threats (including 3.6.2.1 Social engineering and 3.6.2.2 Malicious code), 3.6.3 Methods to detect and prevent cyber security threats |
| Exam | Paper 2: Computing Concepts (1 hour 45 minutes, 90 marks, 50%) |
| Typical questions | Define cyber security, describe a threat, explain how an attack works, select protection for a scenario, explain penetration testing, match security measures to risks |
| Assessment | Mostly AO1 recall and AO2 application, with some extended evaluation of the best protection |

## 2. What you need to know

### Fundamentals of cyber security

Cyber security consists of the processes, practices and technologies designed to protect networks, computers, programs and data from attack, damage or unauthorised access. Its main purposes are to keep data confidential, keep it accurate and available to the right people, and protect systems and people from financial, legal and personal harm.

### Cyber security threats

| Threat | How it works | Protection |
| --- | --- | --- |
| Social engineering | Manipulating people so they reveal confidential information or perform unsafe actions | Staff training, verifying identities, not sharing passwords or PINs, shielding keypads |
| Malicious code (malware) | Hostile or intrusive software such as viruses, trojans and spyware | Antivirus software, automatic updates, avoiding unknown attachments or downloads, firewalls |
| Pharming | Redirecting a website's traffic to a fake website, often by changing how a domain name is resolved or by malware on the device | Up-to-date antivirus, checking the web address and HTTPS indicator, security settings on routers and networks |
| Weak and default passwords | Passwords that are easy to guess or factory defaults that were never changed | Strong unique passwords, multi-factor authentication, changing default credentials immediately |
| Misconfigured access rights | Users or systems have more access than they need, for example all staff can edit payroll records | Give the minimum access needed, review permissions regularly, separate admin accounts from normal accounts |
| Removable media | Infected USB drives or external disks carry malware onto a system | Scan removable media with antivirus, restrict or disable removable media where not needed, do not connect unknown devices |
| Unpatched or outdated software | Known security holes remain open because updates have not been installed | Enable automatic updates, patch promptly, replace software that is no longer supported |

### Social engineering

Social engineering is the art of manipulating people so they give up confidential information. It targets human trust rather than a technical weakness.

- **Blagging (pretexting):** the attacker invents a believable scenario to trick the victim into giving information or doing something they would not normally do. For example, someone phones the office pretending to be IT support and asks for a password to "fix a problem".
- **Phishing:** the attacker fraudulently obtains private information, often by sending an email or SMS that looks genuine and asks the victim to click a link or enter login details on a fake website.
- **Shouldering (shoulder surfing):** the attacker observes private information over someone's shoulder, such as a PIN at a cash machine or a password on a screen.

Protection against social engineering relies on awareness and procedures: train staff to recognise suspicious requests, verify the caller's identity through a separate channel, never share passwords or PINs, and shield keypads or screens in public places.

### Malicious code (malware)

Malware is an umbrella term for hostile or intrusive software. Three forms are required:

- **Computer virus:** malicious code that attaches itself to a legitimate file or program and spreads when that file is opened or shared; it can corrupt data or slow a system.
- **Trojan:** malware disguised as legitimate software. When the user installs or runs it, it can give an attacker unauthorised access, for example by opening a back door.
- **Spyware:** software that secretly monitors activity and collects information, such as keystrokes, passwords or browsing habits, without the user's knowledge.

Protection includes antivirus software that scans for known malware, keeping software updated so known weaknesses are fixed, a firewall to restrict suspicious traffic, and caution when opening attachments or installing software from untrusted sources.

### Penetration testing

Penetration testing is the process of attempting to gain access to resources without knowledge of usernames, passwords and other normal means of access. It is used to find vulnerabilities before real attackers do, so the organisation can fix them and prioritise security spending.

There are two types described in the specification:

- **Known information / insider simulation:** the tester has knowledge of the system and possibly basic credentials, simulating an attack from inside the organisation by a malicious insider.
- **No credentials / external attack simulation:** the tester has no knowledge of credentials for the target system, simulating an attack from outside the organisation.

Penetration testing must be authorised in advance by the organisation.

### Methods to detect and prevent cyber security threats

| Method | How it helps | Limitation or extra point |
| --- | --- | --- |
| Biometric measures, especially on mobile devices | Uses a physical characteristic such as a fingerprint or face to prove identity; convenient and hard to guess | Can fail if the sensor is wet or dirty; a biometric can be copied or spoofed if not implemented securely |
| Password systems | Require something the user knows; strong rules make passwords harder to guess | Users reuse passwords or choose predictable ones; pair with multi-factor authentication |
| CAPTCHA or similar | Distinguishes humans from automated programs, reducing automated spam, fake sign-ups and password guessing | Can be annoying or difficult for some users; attackers can sometimes solve them |
| Email confirmation | Confirms that a user controls an email address, limiting fake accounts and helping secure password resets | Depends on the user's email account being secure |
| Automatic software updates | Install patches for known vulnerabilities quickly, closing security holes | Updates can occasionally introduce problems; unsupported software no longer receives patches |

Other protection from the networks topic includes authentication, encryption, firewalls and MAC address filtering. Using several layers together is stronger than relying on one measure.

## 3. What the examiner wants

Use the correct threat name and explain the mechanism, not just the effect. For example, "phishing is when a fake email tricks someone into entering login details on a fake website" explains the attack; "phishing is bad" does not. For prevention questions, name the measure, say how it stops or detects the threat, and link it to the scenario. For penetration testing, state its purpose and distinguish the two types by whether the tester has knowledge or credentials.

## 4. Mark scheme in plain words

- **Definitions:** one mark for a precise definition, such as "cyber security is the processes, practices and technologies that protect systems and data from attack, damage or unauthorised access".
- **Describe a threat:** one mark per correct point about how the threat works or what it targets.
- **Explain protection:** one mark for the measure and one for how it reduces the risk. Generic answers such as "use antivirus" without a reason may earn less than "antivirus scans files and removes known malware before it runs".
- **Penetration testing:** name the purpose (find weaknesses before attackers) and the two types (simulated insider with knowledge/credentials, simulated external attacker without them).
- **Extended response:** develop each threat and response, use scenario details, and finish with a judgement if the question asks for one.

## 5. Worked example

**Question (6 marks):** An online shop stores customer accounts and payment details. Explain three cyber security threats that could affect the shop and one method the shop could use to reduce each threat. [6 marks]

**Model answer:** First, the shop is at risk from phishing. A customer might receive a fake email that looks like it comes from the shop and enters their login details on a fake website. The shop can reduce this by telling customers that it will never ask for passwords by email and by using multi-factor authentication so a stolen password alone is not enough to log in. Second, weak or reused customer passwords could let attackers access accounts. The shop can require strong passwords and block common passwords. Third, unpatched or outdated software on the shop's web server could leave a known security hole. The shop can enable automatic software updates so patches are installed promptly, closing the weakness before attackers exploit it.

## 6. Exam tips

1. Learn the three social-engineering forms and the three malware forms with a short example for each.
2. When asked for protection, give a different method for each threat if possible; do not repeat "use antivirus" for everything.
3. Use scenarios: if the question is about a hospital, mention patient records; if it is about a school, mention pupil data.
4. For "explain how" questions, use because/so/therefore to link the threat to its effect and the protection to the risk.
5. Remember that penetration testing is authorised security testing, not the same as a real attack.
6. Separate the two penetration testing types clearly: one simulates an insider with knowledge or credentials; one simulates an external attacker without them.
7. For CAPTCHA and email confirmation, say what they actually prove: CAPTCHA separates humans from bots; email confirmation checks control of an email address.

## 7. Common mistakes

- **Confusing a virus with a trojan.** A virus attaches to a file and spreads when the file is shared; a trojan pretends to be useful software.
- **Confusing phishing with pharming.** Phishing tricks the user with a fake message; pharming redirects website traffic to a fake site without needing the user to click a link.
- **Describing shouldering as online.** Shouldering is watching someone type a PIN or password in person, such as at a cash machine.
- **Saying antivirus stops every threat.** Antivirus is most effective against known malware; it does not stop social engineering or bad permissions.
- **Giving only a threat or only a solution.** For questions asking for a threat and a method, you need both clearly linked.
- **Calling penetration testing "hacking".** It is authorised testing to find vulnerabilities; real attackers act without permission.
- **Forgetting automatic updates patch known vulnerabilities.** "Updates make the computer faster" is not the security reason.

## 8. Key terms

| Term | Simple definition |
| --- | --- |
| Cyber security | Processes, practices and technologies that protect networks, computers, programs and data from attack, damage or unauthorised access |
| Social engineering | Manipulating people to give up confidential information or perform unsafe actions |
| Blagging (pretexting) | Using an invented scenario to trick a victim into revealing information |
| Phishing | Fraudulently obtaining private information, often through fake emails or SMS messages |
| Shouldering | Observing someone's private information, such as a PIN, over their shoulder |
| Malware | Hostile or intrusive software, including viruses, trojans and spyware |
| Virus | Malicious code that attaches to files and spreads when they are opened or shared |
| Trojan | Malware disguised as legitimate software that can give unauthorised access |
| Spyware | Software that secretly monitors activity and collects information |
| Pharming | Redirecting a website's traffic to a fake website |
| Penetration testing | Authorised testing that attempts to gain access to a system to find vulnerabilities |
| Biometric measure | A security check using a physical characteristic such as a fingerprint or face |
| CAPTCHA | A test that helps distinguish human users from automated programs |
| Patch | A software update that fixes a security vulnerability or bug |

## 9. Specification links

- 3.6 Cyber security: 3.6.1 Fundamentals of cyber security, 3.6.2 Cyber security threats, 3.6.2.1 Social engineering, 3.6.2.2 Malicious code (malware), 3.6.3 Methods to detect and prevent cyber security threats.
- Assessed on Paper 2 (8525/2). Network security methods such as firewalls and encryption are also covered in 3.5 Fundamentals of computer networks.
- This note matches AQA GCSE Computer Science 8525 specification version 1.5 (November 2026) for exams from summer 2027. Confirm any specification updates with your teacher.
