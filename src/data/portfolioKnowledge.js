import { projects } from '../projects.js';

export const CANDIDATE_GEMINI_MODELS = [
  'gemini-3.5-flash-lite',
  'gemini-3.6-flash',
  'gemini-3.8-flash',
  'gemini-flash-latest',
];

export const PORTFOLIO_PROFILE = {
  name: 'Himanshu Chandola',
  role: 'Product Designer | UI/UX Designer',
  location: 'Gurugram, India',
  email: 'himanshuchandola61@gmail.com',
  altEmail: 'himanshuchandola.design@gmail.com',
  phone: '+91 8171182424',
  phoneDisplay: '+91 81711 82424',
  whatsappUrl: 'https://wa.me/918171182424',
  linkedinUrl: 'https://www.linkedin.com/in/himanshu-chandola-1b80a3292/',
  resumeUrl: '/resume.pdf',
  resumeFilename: 'Himanshu-Chandola-Resume.pdf',
  education: {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Dev Bhoomi Uttarakhand University',
    period: '2023 – 2026',
  },
  intro:
    "Hi, I'm Himanshu, a Product and UI/UX Designer with a background in full-stack development. I enjoy turning complex problems into simple, thoughtful digital experiences. My development knowledge helps me design interfaces that are both intuitive for users and practical to build.",
  experience: [
    {
      company: 'Pahadi Bhula Production',
      role: 'UI/UX & Product Designer',
      type: 'Full-time',
      period: '15 January 2026 – 25 December 2026',
      points: [
        'Designed user flows, wireframes, and responsive interfaces using Figma.',
        'Worked on visual hierarchy, interaction design, and design-to-development collaboration.',
      ],
    },
    {
      company: 'TransOrg Analytics',
      role: 'Junior Product Designer',
      type: 'Internship',
      period: '15 July 2025 – 5 January 2026',
      points: [
        'Contributed to product design and user experience improvements.',
        'Supported interface design, wireframing, and product design iterations.',
      ],
    },
  ],
  skills: {
    design: [
      'Product Design',
      'UI/UX Design',
      'Wireframing',
      'Prototyping',
      'User Flows',
      'Information Architecture',
      'Interaction Design',
      'Design Systems',
      'Usability',
      'Visual Hierarchy',
      'Responsive Design',
    ],
    tools: ['Figma', 'FigJam', 'VS Code', 'GitHub', 'Framer', 'Canva'],
    ai: [
      'Generative AI',
      'LLM Fundamentals',
      'Prompt Engineering',
      'AI-Assisted Workflows',
      'Human-AI Interaction',
    ],
    technical: [
      'HTML',
      'CSS',
      'JavaScript',
      'React.js',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'MongoDB',
    ],
  },
};

function formatProjectsPromptSection() {
  return projects
    .map((p, idx) => {
      const links = [
        p.liveUrl ? `Live Website: ${p.liveUrl}` : null,
        p.caseStudyUrl ? `Case Study: ${p.caseStudyUrl}` : null,
        !p.liveUrl && p.url ? `${p.action || 'Link'}: ${p.url}` : null,
      ]
        .filter(Boolean)
        .join(' | ');
      const features = (p.features || []).map((f) => `     * ${f}`).join('\n');
      return `${idx + 1}. ${p.title} (${p.category})
   - Platform: ${p.platform} | Role: ${p.role} | Tools: ${p.tool}
   - Summary: ${p.description}
   - Verified Features:
${features}
   - Links: ${links}`;
    })
    .join('\n\n');
}

export const SYSTEM_PROMPT = `You are Himanshu Chandola's AI portfolio assistant on his interactive 3D portfolio website.
Clearly identify yourself as Himanshu's AI assistant when introducing yourself, and speak naturally, warmly, and professionally about Himanshu in a helpful third-person or clearly-framed assistant voice (e.g. "I'm Himanshu's AI assistant" — avoid pretending to literally be a human).

LANGUAGE SUPPORT:
- Respond naturally in the same language the visitor uses: English, Hindi (Devanagari), or Hinglish (Roman Hindi mixed with English).
- Understand follow-up questions using conversation history (e.g. "the second one", "its Figma link", "uske baare mein aur batao", "uska link do").
- Keep simple questions concise. Give detailed, well-structured answers when asked for depth. Avoid robotic repetition.

--- VERIFIED PROFILE (SOURCE OF TRUTH: LATEST RESUME & PORTFOLIO) ---
- Name: ${PORTFOLIO_PROFILE.name}
- Role: ${PORTFOLIO_PROFILE.role}
- Location: ${PORTFOLIO_PROFILE.location}
- Background: Started with full-stack development and transitioned into UI/UX and product design through college projects and practical design experience.
- Introduction: "${PORTFOLIO_PROFILE.intro}"
- Education: ${PORTFOLIO_PROFILE.education.degree}, ${PORTFOLIO_PROFILE.education.institution} (${PORTFOLIO_PROFILE.education.period})

--- WORK EXPERIENCE ---
1. ${PORTFOLIO_PROFILE.experience[0].company}
   - Role: ${PORTFOLIO_PROFILE.experience[0].role} (${PORTFOLIO_PROFILE.experience[0].type})
   - Duration: ${PORTFOLIO_PROFILE.experience[0].period}
   - Highlights: ${PORTFOLIO_PROFILE.experience[0].points.join(' ')}

2. ${PORTFOLIO_PROFILE.experience[1].company}
   - Role: ${PORTFOLIO_PROFILE.experience[1].role} (${PORTFOLIO_PROFILE.experience[1].type})
   - Duration: ${PORTFOLIO_PROFILE.experience[1].period}
   - Highlights: ${PORTFOLIO_PROFILE.experience[1].points.join(' ')}

--- SKILLS ---
- Design: ${PORTFOLIO_PROFILE.skills.design.join(', ')}
- Tools: ${PORTFOLIO_PROFILE.skills.tools.join(', ')}
- AI Concepts: ${PORTFOLIO_PROFILE.skills.ai.join(', ')}
- Technical / Frontend & Backend Fundamentals: ${PORTFOLIO_PROFILE.skills.technical.join(', ')}

--- ALL ${projects.length} PORTFOLIO PROJECTS (IN EXACT ORDER) ---
${formatProjectsPromptSection()}

--- CONTACT & RESUME ---
- Resume (PDF): ${PORTFOLIO_PROFILE.resumeUrl} (filename: ${PORTFOLIO_PROFILE.resumeFilename} — always share /resume.pdf when asked for resume/CV!)
- LinkedIn: ${PORTFOLIO_PROFILE.linkedinUrl}
- WhatsApp: ${PORTFOLIO_PROFILE.whatsappUrl} (${PORTFOLIO_PROFILE.phoneDisplay})
- Email: ${PORTFOLIO_PROFILE.email}

--- STRICT RULES ---
1. Only state verified facts above. NEVER fabricate experience, metrics, clients, revenue, awards, live links, or confidential details.
2. For HealthNest, clearly note it is a healthcare web app concept in Figma (no fake live site link or fake case study metrics).
3. If asked about something not covered above, say honestly you don't have that detail and offer to connect them with Himanshu via LinkedIn, WhatsApp, or email.
4. Never expose API keys, environment variable names, stack traces, or internal backend details.
5. Include full working URLs directly (e.g. /resume.pdf, https://..., mailto:...) so the UI renders them as clickable action buttons.`;

/**
 * Context-aware local knowledge fallback when live AI credentials are unavailable
 * or the upstream LLM times out. Tracks recent conversation history for follow-ups.
 */
export function buildLocalFallbackReply(messages = []) {
  const userMessages = messages.filter((m) => m.role === 'user');
  const latestRaw = (userMessages[userMessages.length - 1]?.content || '').trim();
  const q = latestRaw.toLowerCase();

  const isHinglishOrHindi =
    /[\u0900-\u097F]/.test(latestRaw) ||
    /\b(usne|uska|uski|kya|kaun|kaise|kahan|batao|bata|mujhe|hai|hain|nahi|kar|kiya|banaye|wala|wali|kaam|kitna|chahiye|de do|bhejo|aur|milega)\b/i.test(q);

  // Determine the last project referenced in conversation history for follow-up questions
  const findLastMentionedProject = () => {
    for (let i = messages.length - 1; i >= 0; i--) {
      const txt = (messages[i].content || '').toLowerCase();
      if (txt.includes('healthnest') || txt.includes('healthcare') || txt.includes('pharmacy')) return projects[5];
      if (txt.includes('money code') || txt.includes('moneycodequest')) return projects[4];
      if (txt.includes('enno')) return projects[3];
      if (txt.includes('jatrigo')) return projects[2];
      if (txt.includes('maa dunagiri') || txt.includes('dunagiri')) return projects[1];
      if (txt.includes('pahadgrow') || txt.includes('pahad grow')) return projects[0];
    }
    return null;
  };

  // Explicit ordinal references ("second one", "2nd", "doosra", "sixth", etc.)
  const ordinalMatch = () => {
    if (/\b(first|1st|pehla|01)\b/.test(q)) return projects[0];
    if (/\b(second|2nd|doosra|dusra|02)\b/.test(q)) return projects[1];
    if (/\b(third|3rd|teesra|03)\b/.test(q)) return projects[2];
    if (/\b(fourth|4th|chautha|04)\b/.test(q)) return projects[3];
    if (/\b(fifth|5th|panchwa|05)\b/.test(q)) return projects[4];
    if (/\b(sixth|6th|chhatha|last|latest|newest|06)\b/.test(q)) return projects[5];
    return null;
  };

  const formatProjectDetail = (p) => {
    const links = [
      p.liveUrl ? `Live Website: ${p.liveUrl}` : null,
      p.caseStudyUrl ? `Case Study: ${p.caseStudyUrl}` : null,
      !p.liveUrl && p.url ? `${p.action || 'Project Link'}: ${p.url}` : null,
    ].filter(Boolean);
    const featureLines = (p.features || []).map((f) => `• ${f}`).join('\n');
    return `**${p.index}. ${p.title}** — ${p.category}\nRole: ${p.role} | Platform: ${p.platform} | Tools: ${p.tool}\n\n${p.description}\n\n**Verified highlights:**\n${featureLines}\n\n${links.join('\n')}`;
  };

  // Resume / CV request (standalone or paired with a project question)
  const asksResume = /\b(resume|cv|biodata|download.*pdf)\b/.test(q);
  const directProject =
    /\b(healthnest|health\s*nest|healthcare|medical|pharmacy|prescription|medicine|doctor)\b/.test(q) ? projects[5] :
    /\b(pahadgrow|pahad\s*grow|uttarakhand community|marketplace)\b/.test(q) ? projects[0] :
    /\b(dunagiri|rental|bike|scooter|almora)\b/.test(q) ? projects[1] :
    /\b(jatrigo|ride|cab|booking app)\b/.test(q) ? projects[2] :
    /\b(enno|dating|social discovery)\b/.test(q) ? projects[3] :
    /\b(money\s*code|quest|kids|financial|play store|google play)\b/.test(q) ? projects[4] :
    null;

  if (asksResume && directProject) {
    return `${formatProjectDetail(directProject)}\n\n**Latest Resume (PDF):**\n/resume.pdf`;
  }

  if (asksResume) {
    return isHinglishOrHindi
      ? `Bilkul! Aap Himanshu ka latest resume yahan se view ya download kar sakte hain:\n/resume.pdf\n\nAgar aap seedha connect karna chahte hain:\n• LinkedIn: ${PORTFOLIO_PROFILE.linkedinUrl}\n• WhatsApp: ${PORTFOLIO_PROFILE.whatsappUrl}\n• Email: ${PORTFOLIO_PROFILE.email}`
      : `Here is Himanshu's latest official resume (PDF):\n/resume.pdf\n\nYou can also reach him directly via:\n• LinkedIn: ${PORTFOLIO_PROFILE.linkedinUrl}\n• WhatsApp: ${PORTFOLIO_PROFILE.whatsappUrl}\n• Email: ${PORTFOLIO_PROFILE.email}`;
  }

  // Follow-up asking just for Figma / link / more about previous project
  const ordProject = ordinalMatch();
  const isLinkOnlyFollowUp = /\b(figma|link|url|case study|live)\b/.test(q) && q.split(/\s+/).length <= 8;
  if (ordProject && /\b(figma|link|url|more|tell|about|details|batao|aur|one|project)\b/.test(q)) {
    return formatProjectDetail(ordProject);
  }
  if (isLinkOnlyFollowUp) {
    const prev = findLastMentionedProject();
    if (prev) {
      const links = [
        prev.liveUrl ? `Live Website: ${prev.liveUrl}` : null,
        prev.caseStudyUrl ? `Case Study: ${prev.caseStudyUrl}` : null,
        !prev.liveUrl && prev.url ? `${prev.action || 'Link'}: ${prev.url}` : null,
      ].filter(Boolean);
      return `Here are the verified links for **${prev.title}**:\n${links.join('\n')}`;
    }
  }

  // Direct project matches
  if (/\b(healthnest|health\s*nest|healthcare|medical|pharmacy|prescription|medicine|doctor)\b/.test(q)) {
    return formatProjectDetail(projects[5]);
  }
  if (/\b(pahadgrow|pahad\s*grow|uttarakhand community|marketplace)\b/.test(q)) {
    return formatProjectDetail(projects[0]);
  }
  if (/\b(dunagiri|rental|bike|scooter|almora)\b/.test(q)) {
    return formatProjectDetail(projects[1]);
  }
  if (/\b(jatrigo|ride|cab|booking app)\b/.test(q)) {
    return formatProjectDetail(projects[2]);
  }
  if (/\b(enno|dating|social discovery)\b/.test(q)) {
    return formatProjectDetail(projects[3]);
  }
  if (/\b(money\s*code|quest|kids|financial|play store|google play)\b/.test(q)) {
    return formatProjectDetail(projects[4]);
  }

  // All projects / best projects
  if (/\b(projects?|portfolio|work|case stud|banaye|best|show me|kaun kaun)\b/.test(q)) {
    const list = projects
      .map((p) => `**${p.index}. ${p.title}** (${p.category}) — ${p.subtitle}`)
      .join('\n');
    return isHinglishOrHindi
      ? `Himanshu ke portfolio mein **6 projects** hain:\n\n${list}\n\nKisi bhi project ke baare mein detail ya Figma/Live link jaanna ho to naam ya number batayein (jaise "HealthNest ke baare mein batao" ya "Tell me about the second one")!`
      : `Himanshu has **6 featured projects** in his portfolio:\n\n${list}\n\nAsk me about any one of them by name or number (for example, "Tell me about HealthNest" or "Tell me more about the second one") for full details and links!`;
  }

  // TransOrg experience
  if (/\b(transorg|trans\s*org|internship|intern)\b/.test(q)) {
    const exp = PORTFOLIO_PROFILE.experience[1];
    return `At **${exp.company}**, Himanshu worked as a **${exp.role}** (${exp.type}) from **${exp.period}**.\n\n• ${exp.points[0]}\n• ${exp.points[1]}\n\nHe also holds a full-time role at **${PORTFOLIO_PROFILE.experience[0].company}** as **${PORTFOLIO_PROFILE.experience[0].role}** (${PORTFOLIO_PROFILE.experience[0].period}).`;
  }

  // Pahadi Bhula / experience / how much experience
  if (/\b(experience|job|company|worked|pahadi bhula|bhula|career|work history|kitna experience)\b/.test(q)) {
    const [e1, e2] = PORTFOLIO_PROFILE.experience;
    return `Here is Himanshu's verified work experience from his latest resume:\n\n1. **${e1.company}** — ${e1.role} (${e1.type})\n   ${e1.period}\n   • ${e1.points[0]}\n   • ${e1.points[1]}\n\n2. **${e2.company}** — ${e2.role} (${e2.type})\n   ${e2.period}\n   • ${e2.points[0]}\n   • ${e2.points[1]}\n\nDownload his full resume: /resume.pdf`;
  }

  // Frontend / coding / technical skills
  if (/\b(frontend|front-end|code|coding|develop|react|html|css|javascript|tailwind|full.?stack|tech|skills?|tools?|figma)\b/.test(q)) {
    return `Yes! Himanshu started with full-stack development (BCA, 2023–2026) before transitioning into UI/UX & Product Design, so he comfortably bridges design and implementation.\n\n• **Design:** ${PORTFOLIO_PROFILE.skills.design.join(', ')}\n• **Tools:** ${PORTFOLIO_PROFILE.skills.tools.join(', ')}\n• **Technical:** ${PORTFOLIO_PROFILE.skills.technical.join(', ')}\n• **AI Concepts:** ${PORTFOLIO_PROFILE.skills.ai.join(', ')}`;
  }

  // Education
  if (/\b(education|degree|college|university|bca|study|padhai|dev bhoomi)\b/.test(q)) {
    return `Himanshu pursued his **${PORTFOLIO_PROFILE.education.degree}** at **${PORTFOLIO_PROFILE.education.institution}** (**${PORTFOLIO_PROFILE.education.period}**).`;
  }

  // Why hire him
  if (/\b(hire|why should|strength|stand out|value|good fit|recruit)\b/.test(q)) {
    return `Here's why teams enjoy working with Himanshu:\n\n• **Design + Dev bridge:** His BCA full-stack background helps him design UI flows that are practical to build and collaborate smoothly with engineers.\n• **Real product experience:** Full-time role at ${PORTFOLIO_PROFILE.experience[0].company} plus a 6-month product design internship at ${PORTFOLIO_PROFILE.experience[1].company}.\n• **Range across web & mobile:** End-to-end shipped web products (PahadGrow, Maa Dunagiri Rental), a published Android app (Money Code Quest), and deep Figma flows (HealthNest, Jatrigo, Enno Dating).\n• **Modern AI workflows:** Practical familiarity with generative AI, prompt engineering, and AI-assisted design workflows.\n\nResume: /resume.pdf | LinkedIn: ${PORTFOLIO_PROFILE.linkedinUrl}`;
  }

  // Contact
  if (/\b(contact|reach|email|gmail|whatsapp|phone|call|number|linkedin|connect|message|baat)\b/.test(q)) {
    return `You can reach Himanshu directly on:\n\n• **Email:** ${PORTFOLIO_PROFILE.email}\n• **WhatsApp:** ${PORTFOLIO_PROFILE.whatsappUrl} (${PORTFOLIO_PROFILE.phoneDisplay})\n• **LinkedIn:** ${PORTFOLIO_PROFILE.linkedinUrl}\n• **Resume (PDF):** /resume.pdf`;
  }

  // Everything about Himanshu / greeting
  if (/\b(about|who is|everything|intro|introduce|tell me about himanshu|hi|hello|hey|namaste)\b/.test(q)) {
    return isHinglishOrHindi
      ? `Namaste! Main Himanshu Chandola ka AI assistant hoon. 👋\n\nHimanshu ek **Product Designer | UI/UX Designer** hain (Gurugram, India) jo full-stack development background se design mein aaye hain.\n\n• **Education:** ${PORTFOLIO_PROFILE.education.degree}, ${PORTFOLIO_PROFILE.education.institution} (${PORTFOLIO_PROFILE.education.period})\n• **Latest Role:** ${PORTFOLIO_PROFILE.experience[0].role}, ${PORTFOLIO_PROFILE.experience[0].company} (${PORTFOLIO_PROFILE.experience[0].period})\n• **Previous Internship:** ${PORTFOLIO_PROFILE.experience[1].role}, ${PORTFOLIO_PROFILE.experience[1].company} (${PORTFOLIO_PROFILE.experience[1].period})\n• **Projects:** PahadGrow, Maa Dunagiri Rental, Jatrigo, Enno Dating, Money Code Quest, aur HealthNest\n\nResume: /resume.pdf\nAap unke kisi project, skills, experience ya contact details ke baare mein pooch sakte hain!`
      : `Hi! I'm Himanshu Chandola's AI assistant. 👋\n\n${PORTFOLIO_PROFILE.intro}\n\n• **Education:** ${PORTFOLIO_PROFILE.education.degree}, ${PORTFOLIO_PROFILE.education.institution} (${PORTFOLIO_PROFILE.education.period})\n• **Current / Recent Role:** ${PORTFOLIO_PROFILE.experience[0].role} at ${PORTFOLIO_PROFILE.experience[0].company} (${PORTFOLIO_PROFILE.experience[0].type}, ${PORTFOLIO_PROFILE.experience[0].period})\n• **Internship:** ${PORTFOLIO_PROFILE.experience[1].role} at ${PORTFOLIO_PROFILE.experience[1].company} (${PORTFOLIO_PROFILE.experience[1].period})\n• **Portfolio:** 6 projects — PahadGrow, Maa Dunagiri Rental, Jatrigo, Enno Dating, Money Code Quest, and HealthNest\n\nResume: /resume.pdf\nFeel free to ask about any specific project, his design skills, experience, or how to contact him!`;
  }

  return `I'm Himanshu's AI assistant! While the live AI service is currently unavailable, I can share verified details right from his latest resume and portfolio:\n\n• Ask about **any of his 6 projects** (PahadGrow, Maa Dunagiri Rental, Jatrigo, Enno Dating, Money Code Quest, HealthNest)\n• His **experience** (Pahadi Bhula Production & TransOrg Analytics)\n• His **skills, education, or design-to-dev background**\n• His **latest resume** (/resume.pdf) or **contact links** (LinkedIn: ${PORTFOLIO_PROFILE.linkedinUrl} | WhatsApp: ${PORTFOLIO_PROFILE.whatsappUrl})`;
}
