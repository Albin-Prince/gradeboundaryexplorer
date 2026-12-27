**Specification:** OCR GCSE (9–1) Computer Science J277 · **Topic:** Legal, Ethical, Cultural and Environmental Impacts

Digital technology affects people, organisations, society and the environment. In Paper 1 you must discuss ethical, legal, cultural, environmental and privacy issues, and know three key Acts plus open-source and proprietary software licences. This topic often appears in extended response questions.

## 1. At a glance

| Item | Detail |
| --- | --- |
| Where assessed | J277/01 Computer systems: 1.6 Ethical, legal, cultural and environmental impacts of digital technology |
| Paper | J277/01: 1 hour 30 minutes, 80 marks, 50% of the GCSE |
| Calculator | Not allowed |
| Key sub-topics | 1.6.1 Ethical, legal, cultural and environmental impacts. Impacts covered: ethical, legal, cultural, environmental and privacy issues. Legislation: Data Protection Act 2018, Computer Misuse Act 1990, Copyright Designs and Patents Act 1988, software licences (open source and proprietary) |
| Question styles | Short definitions, scenario explanation, and an 8-mark extended response that discusses or evaluates an issue |

## 2. What you need to know

### The five types of impact
- **Ethical issues:** what is morally right or fair. Something can be legal but still unethical, such as tracking employees' every keystroke without telling them.
- **Legal issues:** what the law requires or forbids. Breaking a law can lead to prosecution, fines or compensation.
- **Cultural issues:** how technology affects shared values, customs, communication and access to opportunities. This includes the digital divide, changes in how people work and socialise, and whether technology reflects different cultures fairly.
- **Environmental issues:** how making, using and disposing of technology affects the natural world, including energy use, raw materials, emissions and waste.
- **Privacy issues:** how personal information is collected, stored, shared and protected, and whether people have control over it.

### Examples of each impact
**Ethical:** AI systems can be biased if they are trained on unrepresentative data; companies may monitor employees' messages or location; targeted advertising can influence behaviour; not everyone can access digital services; autonomous systems may make decisions about people without clear accountability.

**Legal:** organisations must protect personal data under the Data Protection Act 2018; hacking, malware and denial of service are offences under the Computer Misuse Act 1990; copying software, music, films or images without permission can infringe copyright under the Copyright Designs and Patents Act 1988; software must be used according to its licence.

**Cultural:** the digital divide means some people have less access to devices, fast internet or digital skills because of income, location, age or disability. Technology can connect people across the world and give access to education, but it can also spread misinformation, reduce face-to-face contact or weaken local languages and traditions.

**Environmental:** devices and data centres use electricity; manufacturing chips and screens needs minerals, water and energy; discarded devices become e-waste, which can release harmful substances if not recycled safely; streaming and cloud services need energy-hungry data centres. Positive impacts include less paper, fewer printed books and fewer business journeys. Responses include recycling schemes, energy-efficient hardware, renewable electricity for data centres, repairing and extending device life, and designing products that last longer.

**Privacy:** websites and apps collect personal data through accounts, cookies and sensors; location tracking, biometrics (such as fingerprints or facial recognition) and data breaches can expose people. Good practice includes collecting only necessary data, asking for clear consent, securing data and deleting it when no longer needed.

### Data Protection Act 2018
The **Data Protection Act 2018** controls how organisations collect, store and use **personal data**. Personal data is information about a living person who can be identified from it, such as a name, address, email, photograph or exam record. The Act works alongside the UK GDPR.

Key principles of data protection:
- personal data must be processed lawfully, fairly and transparently;
- it must be collected for specified, legitimate purposes and not reused for unrelated reasons;
- organisations must collect only the data they need and keep it accurate and up to date;
- data must not be kept longer than necessary;
- data must be kept secure, using appropriate technical and organisational measures;
- the organisation must be accountable and able to show that it complies.

Individuals have rights, including the right to access their data, have inaccurate data corrected, ask for data to be erased in some circumstances, and object to certain processing. Organisations must keep personal data secure and report serious data breaches to the Information Commissioner's Office (ICO).

### Computer Misuse Act 1990
The **Computer Misuse Act 1990** makes several computer-related acts criminal offences:
1. **Unauthorised access to computer material.** For example, guessing or using another person's password to log in to a system without permission.
2. **Unauthorised access with intent to commit or facilitate further offences.** For example, accessing an account in order to steal money or commit fraud.
3. **Unauthorised acts that impair the operation of a computer.** For example, spreading malware, launching a denial of service attack, or deleting or damaging data without permission.

It is also an offence to make, supply or obtain tools designed for computer misuse, such as malware or password-cracking tools. The Act targets the attacker, not the victim of an attack.

### Copyright, Designs and Patents Act 1988
The **Copyright, Designs and Patents Act 1988** protects original creative works, including software, books, music, films, photographs and designs. The creator or owner has the right to control copying, adapting, distributing and performing or displaying the work. Copying or sharing software, images, music or film without permission or a valid licence infringes copyright.

A **software licence** is the legal agreement that says how software may be used. You cannot legally copy or modify software simply because you own a copy of it; you must follow the licence.

| Open-source software | Proprietary software |
| --- | --- |
| Source code is available for anyone to inspect, modify and redistribute under the licence terms | Source code is kept closed; the licence restricts copying and modification |
| Often free to use, but it is still protected by copyright and its licence | Usually paid for, though some proprietary software is free of charge |
| Examples: Linux, Python, Firefox, LibreOffice | Examples: Microsoft Windows, Microsoft Office, Adobe Photoshop |
| Strengths: no licence fees, community support and collaboration, transparency, can be customised | Strengths: formal support, polished features, compatibility, training and documentation |
| Weaknesses: support may rely on forums, less formal warranties, staff may need training, licence conditions may require shared changes to stay open | Weaknesses: licence costs, vendor lock-in, no access to source code, relying on the vendor for fixes |

Open source is about access to the source code and the rights in the licence, not just the price. Proprietary software can be free of charge and open-source software can have paid support.

```python
# Data minimisation example for the Data Protection Act 2018:
# keep only the data the task needs and protect it from unnecessary collection.
def newsletter_signup(email):
    email = email.strip().lower()
    if "@" not in email:
        raise ValueError("Enter a valid email address")
    return {"email": email}

record = newsletter_signup("student@example.org")
print(record)
```

The function collects only an email address for a newsletter. It does not ask for a full address or date of birth, which would be unnecessary data for that purpose.

## 3. What the examiner wants

- **Correct use of key terms.** Use ethical, legal, cultural, environmental and privacy accurately. Do not treat them as synonyms.
- **Accurate law facts.** Name the correct Act, state what it covers and apply it to the scenario. For example, the Data Protection Act 2018 covers personal data, not every piece of data an organisation holds.
- **Real impacts on stakeholders.** Explain how an issue affects specific people or groups, such as students, employees, customers, the organisation or the environment.
- **Balanced discussion.** For discussion questions, give benefits and drawbacks or different viewpoints before reaching a judgement.
- **A supported conclusion.** The final judgement should follow from the points you have made and answer the question directly.
- **Specific examples.** Mention realistic technologies, formats or practices rather than general phrases such as "it affects society".

## 4. Mark scheme in plain words

Short questions use a **points-based mark scheme**: a correct definition, law name, purpose or example earns a mark. If asked to explain, add the effect or reason. For example, "The Data Protection Act 2018 protects personal data" earns a definition mark; adding "so a school must keep student records secure and only use them for legitimate purposes" earns an explanation mark.

For 8-mark extended response questions, OCR uses **levels of response**. A high-scoring answer:
- covers more than one type of impact or viewpoint;
- uses accurate technical and legal terms;
- applies each point to the scenario;
- explains consequences rather than just listing points;
- reaches a balanced, supported judgement.

A middle-scoring answer has some accurate points but may be one-sided, general or inconsistent. A low-scoring answer gives brief, unrelated points. A long list with no development stays in a low level. Aim for clear paragraphs: one point, an explanation, an example or consequence, then a link back to the question.

## 5. Worked example

**Question:** A school is considering replacing printed textbooks with tablet computers for every student. Discuss the ethical, legal and environmental issues raised by this change. (8 marks)

**Model answer:** Replacing textbooks with tablets could reduce paper use, printing and delivery journeys, which lowers the school's environmental impact. It also means students can access updated resources and interactive materials in one light device.

However, making and disposing of tablets has an environmental cost. Tablets contain metals and other materials that must be mined and processed, manufacturing uses energy and water, and devices eventually become e-waste. The school should plan for repairs, recycling and a long working life for each device so that these costs are reduced. Tablets also need charging and use cloud services, which consume electricity in data centres.

There are ethical concerns about fairness. Some families may not be able to pay for a tablet, a case or home internet, so a digital divide could grow unless the school provides devices and support for everyone. Students may also spend more time on screens or be distracted by notifications. The school has a duty to consider the wellbeing of all students, not just the convenience of carrying fewer books.

Legally, tablets store personal data such as student names, work and possibly browsing activity, so the school must follow the Data Protection Act 2018. It must keep the data secure, collect only what is needed and use a lawful basis for processing. Digital textbooks may also be protected by copyright under the Copyright Designs and Patents Act 1988, so the school must use valid licences and must not copy or share eBooks or resources illegally.

Overall, tablets can be beneficial if the school plans carefully. The benefits to learning and paper use outweigh the drawbacks only when the school provides equal access, protects personal data, uses valid software licences and has a clear plan for recycling and extending the life of the devices.

## 6. Exam tips

- Learn each Act with three details: what it covers, one example, and one consequence for an organisation or user.
- Separate ethical and legal points clearly; "legal" means required by law, while "ethical" means morally right or fair.
- For environmental questions, include both positive and negative effects, and mention manufacturing, use and disposal.
- For cultural questions, think about the digital divide, communication, education, accessibility and local cultures.
- For 8-mark questions, underline the key types of impact in the question and make sure each one appears in your answer.
- Use precise terms such as personal data, data minimisation, copyright, licence, e-waste and digital divide.
- Finish with a short judgement that starts "Overall..." or "Therefore..." and explains the condition that makes the change acceptable.

## 7. Common mistakes

- **Saying all open-source software is free.** Open source refers to access to source code and licence rights; support can cost money, and the software is still copyrighted.
- **Saying a proprietary licence means the software has no copyright.** Proprietary software is protected by copyright and a restrictive licence.
- **Confusing the Data Protection Act 2018 with the Computer Misuse Act 1990.** The DPA controls personal data; the CMA deals with unauthorised access and damage to systems.
- **Confusing the Computer Misuse Act 1990 with the Copyright, Designs and Patents Act 1988.** The CMA targets attacks on computer systems; copyright law protects creative works and software from unauthorised copying.
- **Saying the Data Protection Act applies to all data.** It applies to personal data about identifiable living people.
- **Listing laws without applying them to the scenario.**
- **Giving only one side in an 8-mark discussion.** Include benefits and drawbacks before judging.
- **Treating "ethical" and "legal" as the same.** An action can be legal but unethical, or against a policy but not illegal.
- **Forgetting environmental positives.** Technology can reduce paper, travel and energy use in some situations.

## 8. Key terms

| Term | Simple definition |
| --- | --- |
| Ethics | Principles about what is morally right or fair. |
| Legal issue | A matter controlled by laws and regulations. |
| Cultural issue | An effect on shared values, customs, communication or access to opportunities. |
| Environmental issue | An effect on the natural world, including energy, resources and waste. |
| Privacy | Control over personal information and who can access it. |
| Personal data | Information about an identifiable living person. |
| Data minimisation | Collecting only the personal data needed for a stated purpose. |
| Data Protection Act 2018 | The law controlling how organisations collect, store and use personal data. |
| Computer Misuse Act 1990 | The law that makes unauthorised access, related offences and damaging computer systems illegal. |
| Copyright Designs and Patents Act 1988 | The law protecting original creative works, including software, from unauthorised copying and use. |
| Software licence | The legal terms that set out how software may be used, copied or modified. |
| Open-source software | Software whose source code is available and may be modified and shared under its licence. |
| Proprietary software | Software with closed source code that is used under a restrictive licence. |
| Digital divide | The gap between people who have access to technology and skills and those who do not. |
| E-waste | Discarded electronic devices and components. |

## 9. Specification links

This note covers **J277/01 Computer systems**: 1.6.1 Ethical, legal, cultural and environmental impacts of digital technology, including ethical, legal, cultural, environmental and privacy issues, the Data Protection Act 2018, Computer Misuse Act 1990, Copyright Designs and Patents Act 1988, and open-source and proprietary software licences. OCR J277 has no optional units: both J277/01 and J277/02 are compulsory. Confirm your entry and any specification updates with your teacher.
