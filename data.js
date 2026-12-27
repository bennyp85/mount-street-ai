/* ==========================================================================
   Mount Street Neighbourhood House — Everyday AI Data Store
   --------------------------------------------------------------------------
   HOW TO UPDATE THIS WEBSITE:
   All tips, prompt presets, AI tools, news stories, session recaps, and
   glossary terms live in this single file so you do not need to edit HTML.

   Tips for editing:
   - Keep text between quotes ("...") and use Australian English.
   - To add a new news story, copy one existing object inside `news: [ ... ]`,
     paste it at the top of the list (so the newest story appears first),
     change the `id`, `date`, `title`, `summary`, `details`, `lenses`, and
     `sources`, and make sure there is a comma after the closing `}` brace.
   - Save the file and refresh your browser (or commit on GitHub) to publish.
   ========================================================================== */

window.MSNH_DATA = {
  /* ------------------------------------------------------------------------
     1. PROMPT BUILDER PRESETS (Session 1 Reusable Prompt Pattern)
     "I want to [goal]. It is for [audience]. Please make it [style].
      Ask me if you need more information."
     ------------------------------------------------------------------------ */
  promptPresets: [
    {
      id: "family-visit",
      label: "Overseas family visit",
      goal: "write a warm message letting them know I am planning a trip to come and visit later this year, and asking which dates suit them best",
      audience: "my family member or close friend living overseas",
      style: "friendly, heartfelt, and easy to read (around 120 words)",
      followUp: "Practice 2 from Session 1: After you like the draft, reply with \"Please translate this message into [your native language] and keep the warm, natural tone.\""
    },
    {
      id: "council-notice",
      label: "Council notice summary",
      goal: "summarise a council notice I am about to paste, listing key dates, any actions I need to take, and phone numbers or deadlines",
      audience: "a homeowner who wants plain English without legal jargon",
      style: "clear bullet points with bold headings, short sentences, and a quick checklist at the bottom",
      followUp: "Tip: Remove your name, address, and reference numbers before pasting any real letter or notice."
    },
    {
      id: "insurance-compare",
      label: "Compare insurance policies",
      goal: "compare two insurance policies I am about to upload or paste, highlighting what is covered, what is excluded, excess amounts, and annual premiums",
      audience: "an older homeowner deciding which policy gives better value and peace of mind",
      style: "a simple side-by-side table plus three questions I should ask the insurer before renewing",
      followUp: "Always double-check dollar figures, waiting periods, and exclusions against the original Product Disclosure Statement (PDS)."
    },
    {
      id: "fantasy-story",
      label: "Children's story",
      goal: "turn a real afternoon I spent in the garden and local park into a gentle fantasy children's story where the birds and trees come to life",
      audience: "my grandchildren aged 5 to 8 for a bedtime read-aloud",
      style: "warm, imaginative, lightly humorous, and easy to read aloud in about 5 minutes",
      followUp: "Follow-up idea: Ask AI to add a few short illustration ideas you can draw together or turn into a printable booklet."
    },
    {
      id: "speech-poem",
      label: "Speech or birthday poem",
      goal: "write a light-hearted toast celebrating kindness, family stories, and a few fond memories from over the years",
      audience: "family and friends gathered at a milestone birthday or wedding",
      style: "warm, affectionate, gently funny, and no longer than 2 minutes when spoken aloud",
      followUp: "Tip: You can interrupt and guide it — try saying \"Make the third verse shorter\" or \"Add a mention of their love of gardening.\""
    },
    {
      id: "bank-spending",
      label: "Bank statement spending",
      goal: "group the transactions from a sample CSV bank statement (with account numbers removed) into clear categories and highlight missing, unusually high, or recurring spending",
      audience: "me reviewing my household budget, and to share simple money habits with my grandkids",
      style: "a clean table ready to copy into an Excel spreadsheet, with totals for each category",
      followUp: "Privacy reminder: Always remove your BSB, account number, and full name before uploading any financial file, or practise with a made-up sample first."
    }
  ],

  /* ------------------------------------------------------------------------
     2. EVERYDAY TIPS (Categorised for filtering)
     Categories: getting-started | documents | everyday-life | staying-safe
     ------------------------------------------------------------------------ */
  tips: [
    {
      id: "golden-rule",
      category: "getting-started",
      categoryLabel: "Getting Started",
      title: "The 4-Step Golden Rule: Ask → Check → Improve → Use",
      summary: "Treat AI like a helpful first-draft assistant rather than a final authority.",
      steps: [
        "Ask: Explain what you want, who it is for, and how you want it laid out.",
        "Check: Read the reply carefully. Does anything sound wrong, vague, or made up?",
        "Improve: Ask it to shorten, simplify, reformat as a table, or try again.",
        "Use: Keep the final decision yours — only send or act on what you trust."
      ],
      note: "Session 1 motto: \"AI helped me ___, but I was the one making the decision to ___.\""
    },
    {
      id: "before-during-after",
      category: "getting-started",
      categoryLabel: "Getting Started",
      title: "Three Moments to Pause: Before, During & After",
      summary: "A gentle habit from our Session 1 slides that keeps you in charge of every chat.",
      steps: [
        "Before: Where might this be useful, and what should we be careful about?",
        "During: Remember you can interrupt it, correct it, or ask it to try again.",
        "After: Ask yourself, \"What did the tool do, and what did I decide?\""
      ],
      note: "You will never break an AI app by asking a follow-up question or saying \"try again\"."
    },
    {
      id: "how-gen-ai-works",
      category: "getting-started",
      categoryLabel: "Getting Started",
      title: "How Generative AI Works in 3 Simple Steps",
      summary: "No computer science degree needed — generative AI largely comes down to three things.",
      steps: [
        "01 Prompt: You provide input — typed text, a photo, or an uploaded document.",
        "02 Inference: Powerful computers (GPUs) calculate and \"predict\" the most likely next word or pixel (token).",
        "03 Output: You receive text, an image, video, music, or an office document or spreadsheet."
      ],
      note: "Because AI predicts patterns rather than truly \"knowing\" facts, always verify important details."
    },
    {
      id: "legal-medical-summaries",
      category: "documents",
      categoryLabel: "Documents",
      title: "Legal & Medical Notes in Plain English",
      summary: "Turn dense paperwork into clear takeaways before your next appointment or phone call.",
      steps: [
        "What AI helps with: Translating complex jargon into plain language.",
        "Key dates: Pulling out deadlines, renewal dates, and required actions.",
        "Doctor questions: Suggesting calm, practical follow-up questions to bring along.",
        "Smart habits: Remove names and personal details first, verify against originals, and always ask real doctors or lawyers."
      ],
      note: "AI helps you prepare better questions — it never replaces professional medical or legal advice."
    },
    {
      id: "output-formats",
      category: "documents",
      categoryLabel: "Documents",
      title: "Choose the Output Format You Actually Want",
      summary: "You do not have to accept a wall of small text. Tell the AI how to present its answer.",
      steps: [
        "Bullet points: Great for a quick summary of a long email or council notice.",
        "Tables: Ideal for budgets, appointment lists, or bank statement breakdowns.",
        "Side-by-side comparisons: Helpful when weighing up two insurance policies or energy plans.",
        "Print-ready PDF: Ask for clean headings and spacing, then save or print from your browser."
      ],
      note: "Try saying: \"Put this in a large, simple table with three columns.\""
    },
    {
      id: "family-webpage",
      category: "everyday-life",
      categoryLabel: "Everyday Life",
      title: "Build a Simple Family Lunch or Memoir Webpage",
      summary: "From our Hands-On Workshop: share holiday photos, recipes, or life stories with one HTML file.",
      steps: [
        "1. Generate HTML: Ask AI to create a simple, warm family lunch or holiday webpage.",
        "2. One folder: Save the HTML file in a folder right beside your chosen family photos.",
        "3. Open in browser: Double-click the HTML file to preview it privately on your own computer.",
        "4. Share folder: Zip the folder and email or share it with friends and family."
      ],
      note: "You do not need to pay for web hosting or publish anything to the public internet."
    },
    {
      id: "playful-selfies",
      category: "everyday-life",
      categoryLabel: "Everyday Life",
      title: "Playful Selfies & Creative Portrait Habits",
      summary: "Experiment with fun AI portrait styles while building good digital citizenship habits.",
      steps: [
        "Snap a clear selfie: Soft, natural lighting gives the clearest and most recognisable result.",
        "Pick a fun theme: Try vintage oil painting, classic postcard, or astronaut styles.",
        "Only use your own photo: Never upload friends' or grandchildren's photos without consent.",
        "Label AI edits: Let people know when a picture has been created or edited with AI."
      ],
      note: "Trying a playful edit on yourself is also one of the best ways to spot convincing deepfakes!"
    },
    {
      id: "scam-shield",
      category: "staying-safe",
      categoryLabel: "Staying Safe",
      title: "The 3-Step Shield Against AI Scams & Deepfakes",
      summary: "Scammers use AI to sound urgent and convincing — human common sense stops them cold.",
      steps: [
        "1. Slow down: AI scams create fake urgency (\"act now or lose access\"). Pausing breaks the trap.",
        "2. Verify independently: Hang up or close the message, then look up the official bank or agency number yourself.",
        "3. Talk it over: Check unexpected requests for money or details with a trusted family member, friend, or carer."
      ],
      note: "Even people who feel very confident online can be fooled by modern voice cloning and deepfake videos."
    },
    {
      id: "protect-privacy",
      category: "staying-safe",
      categoryLabel: "Staying Safe",
      title: "What Not to Paste Into an AI Chat",
      summary: "Treat a public AI chat window a little like a postcard — helpful, but not a locked safe.",
      steps: [
        "Remove full names, home addresses, and phone numbers before asking for a summary.",
        "Never share Medicare numbers, Tax File Numbers, passport details, or bank passwords.",
        "Check connected app permissions: Know whether an assistant can only read or also send emails on your behalf.",
        "When practising finance tools, use an anonymised copy or a fictional sample."
      ],
      note: "You can always replace real names with labels like \"Person A\" or \"Neighbour\"."
    }
  ],

  /* ------------------------------------------------------------------------
     3. AI TOOLS DIRECTORY
     Categories: chat | assistants | creative | safety
     ------------------------------------------------------------------------ */
  tools: [
    {
      id: "gemini",
      name: "Google Gemini",
      category: "chat",
      categoryLabel: "Everyday Chat",
      cost: "Free tier · Optional paid Pro",
      url: "https://gemini.google.com",
      urlLabel: "Open Google Gemini",
      summary: "Google's friendly everyday AI assistant. Helpful for drafting messages, reading uploaded PDFs, exploring creative portrait ideas, and connecting with Gmail, Calendar, and Google Drive.",
      classUse: "Compared in Session 1 and used in Session 2 for connected app demos and Nano Banana image editing."
    },
    {
      id: "chatgpt",
      name: "ChatGPT",
      category: "chat",
      categoryLabel: "Everyday Chat",
      cost: "Free tier · Optional paid Plus",
      url: "https://chatgpt.com",
      urlLabel: "Open ChatGPT",
      summary: "One of the best-known chat AI tools for writing letters, translating messages, summarising council notices, turning tables into Excel files, and generating simple HTML webpages.",
      classUse: "One of the three core apps tested side by side in Session 1 and great for document and spreadsheet demos."
    },
    {
      id: "kimi",
      name: "Kimi",
      category: "chat",
      categoryLabel: "Everyday Chat",
      cost: "Free tier available",
      url: "https://www.kimi.com",
      urlLabel: "Open Kimi",
      summary: "A capable alternative chat AI known for handling long uploaded documents smoothly. Trying a second or third tool helps you see that AI apps are everyday products you can compare.",
      classUse: "Tested by Group 2 in Session 1 so members can compare tone, clarity, and features across different providers."
    },
    {
      id: "connected-apps",
      name: "Connected Apps (Gmail, Calendar & Drive)",
      category: "assistants",
      categoryLabel: "Connected Apps",
      cost: "Built into supported AI plans",
      url: "https://gemini.google.com",
      urlLabel: "Explore in Gemini",
      summary: "Modern AI does not just chat — with your permission, \"tool calling\" lets it check Gmail for bookings and draft replies, inspect Calendar for free times, and locate saved notes or recipes in Cloud Drive.",
      classUse: "Covered in Topic 02 & Session 2 Demo 06. Always check permissions before turning a connector on, and review any draft before sending."
    },
    {
      id: "suno",
      name: "Suno",
      category: "creative",
      categoryLabel: "Creative & Fun",
      cost: "Free daily credits · Optional paid plan",
      url: "https://suno.com",
      urlLabel: "Open Suno",
      summary: "An easy, joyful AI music studio that turns a short description or your own family poem into an original song with vocals and instruments in about a minute.",
      classUse: "Session 2 Demo 04 — ideal for creating a lighthearted birthday song or family memory tune to share with grandkids."
    },
    {
      id: "nano-banana",
      name: "Nano Banana (AI Image Studio)",
      category: "creative",
      categoryLabel: "Creative & Fun",
      cost: "Available inside Gemini",
      url: "https://gemini.google.com",
      urlLabel: "Try inside Gemini",
      summary: "Turn a clear selfie into a vintage oil painting, storybook illustration, or playful astronaut portrait — a fun, creative way to see how AI transforms photos.",
      classUse: "Deck 1 Topic 04 & Session 2 Demo 04. Remember: only use your own photo, respect consent, and always label AI-edited images."
    },
    {
      id: "be-connected",
      name: "Be Connected (eSafety Australia)",
      category: "safety",
      categoryLabel: "Safety & Learning",
      cost: "100% Free Australian Government service",
      url: "https://beconnected.esafety.gov.au",
      urlLabel: "Visit Be Connected",
      summary: "Australia's flagship free digital literacy hub for older Australians, with gentle step-by-step guides on spotting fake news, checking links, passkeys, and staying confident online.",
      classUse: "Recommended between-session reading for building confidence alongside our Mount Street meetups."
    },
    {
      id: "scamwatch",
      name: "Scamwatch (ACCC)",
      category: "safety",
      categoryLabel: "Safety & Learning",
      cost: "100% Free Australian Government service",
      url: "https://www.scamwatch.gov.au",
      urlLabel: "Visit Scamwatch",
      summary: "Official Australian alerts on current phone, email, SMS, investment, and AI deepfake scams — plus a simple portal to report suspicious messages and protect others.",
      classUse: "Essential bookmark for our Session 2 Deepfake & Scam Awareness discussion."
    }
  ],

  /* ------------------------------------------------------------------------
     4. CHAT APP COMPARISON TABLE (Session 1 Slide 8 & 12)
     ------------------------------------------------------------------------ */
  toolComparison: [
    {
      app: "Google Gemini",
      bestFor: "People who already use Gmail, Google Calendar, or Google Drive",
      freeVersion: "Yes — generous everyday free plan",
      connectedApps: "Strong built-in Google connectors",
      standout: "Easy image editing (Nano Banana) and smooth phone voice chat"
    },
    {
      app: "ChatGPT",
      bestFor: "Writing letters, comparing documents, and building tables or simple webpages",
      freeVersion: "Yes — daily access to core features",
      connectedApps: "Supports file uploads, web search, and selected app connectors",
      standout: "Very versatile for step-by-step spreadsheets and creative stories"
    },
    {
      app: "Kimi",
      bestFor: "Reading and summarising longer PDFs and trying an alternative AI style",
      freeVersion: "Yes — free web and app access",
      connectedApps: "Focused on chat and uploaded document analysis",
      standout: "Clean reading experience for comparing tone and answers against other tools"
    }
  ],

  homeworkQuestions: [
    "Would I actually pay for this tool, or is the free version plenty for me?",
    "How comfortable and clear is the user experience on my phone or computer?",
    "Do I prefer the \"personality\" and features of AI Tool 1 or AI Tool 2?"
  ],

  /* ------------------------------------------------------------------------
     5. AI NEWS & PLAIN-ENGLISH EXPLAINERS (2026 Australian Context)
     Categories: scam-alerts | data-centres | digital-literacy | everyday-ai
     ------------------------------------------------------------------------ */
  news: [
    {
      id: "data-centres-2026",
      date: "December 2026",
      category: "data-centres",
      categoryLabel: "Data Centres & Policy",
      title: "AI Data Centres in Australia: Power, Water & New 2026 Rules",
      summary: "Our group asked about data centres last time — here is a plain-English look at what they are, why they cost so much to run, and the new national and Victorian rules protecting households.",
      details: [
        "What & Purpose: Data centres are large, climate-controlled buildings packed with specialised computers (GPUs) that run cloud services and AI tools every time you send a prompt or stream a video.",
        "Electricity & Cost: Because demand on Australia's National Electricity Market is projected to rise sharply over the next decade, new guidelines require large operators to pay the full cost of connecting to the grid — so everyday households do not carry those upgrade bills. The Australian Energy Market Commission (AEMC) also updated grid standards in late 2026 so large sites stay stable during faults.",
        "New National & Victorian Rules: In August 2026, National Cabinet agreed on coordinated standards for large data centres (30 MW and above), followed by federal consultation on mandatory baseline rules for energy, water, and community benefits. Victoria's Sustainable Data Centre Action Plan restricts drinking water for cooling, sets a 150-metre residential buffer, and expects renewable energy matching.",
        "Ongoing Debate: Community groups and parliamentary inquiries continue to examine projects that were already approved before the new rules took effect, making clear reporting and local voices important."
      ],
      lenses: {
        me: "Helps explain why an \"invisible\" AI chat still uses real-world electricity and water — encouraging thoughtful use rather than wasteful endless prompts.",
        younger: "Creates new engineering, construction, and energy jobs while shaping the electricity bills and climate our grandchildren inherit.",
        society: "Asks fair questions about who pays for grid upgrades, how drinking water is protected in dry summers, and what rules large tech companies must follow."
      },
      sources: [
        { label: "Department of the Prime Minister and Cabinet", url: "https://www.pmc.gov.au" },
        { label: "Australian Energy Market Commission (AEMC)", url: "https://www.aemc.gov.au" }
      ]
    },
    {
      id: "deepfake-scams-2026",
      date: "November 2026",
      category: "scam-alerts",
      categoryLabel: "Scam Alerts",
      title: "Staying Alert to AI Deepfake Scams & Fake Endorsements",
      summary: "Australian regulators warn that scammers are using AI video and voice cloning to mimic public figures and news anchors — and why slowing down is still our strongest defence.",
      details: [
        "What is happening: The Australian Securities and Investments Commission (ASIC) and the National Anti-Scam Centre have flagged waves of AI-generated investment ads featuring fake videos of politicians, newsreaders, and financial commentators.",
        "Declining online trust: Australian Seniors research found that more than 80% of Australians aged 50 and over say it is harder to know what to trust online than it was a few years ago.",
        "The \"confidence gap\": Testing by major banks shows that while most people feel sure they can spot a scam, polished deepfakes can fool people of every age — which is why we rely on habits rather than eyesight alone.",
        "Simple protection: Slow down when a message feels urgent, verify any bank or agency claim using a phone number you look up independently, and talk unexpected financial requests over with someone you trust."
      ],
      lenses: {
        me: "Making a quick selfie transformation in class shows first-hand how easy fake imagery is to create — helping me stay sceptical of dramatic videos online.",
        younger: "Voice cloning and fake social media ads affect families of every age, making agreed family \"check-in\" habits useful across generations.",
        society: "Australia's Scams Prevention Framework is pushing banks, telcos, and online platforms to take greater shared responsibility for blocking scams early."
      },
      sources: [
        { label: "Scamwatch (ACCC)", url: "https://www.scamwatch.gov.au" },
        { label: "ASIC (Australian Securities & Investments Commission)", url: "https://www.asic.gov.au" }
      ]
    },
    {
      id: "be-connected-milestone",
      date: "October 2026",
      category: "digital-literacy",
      categoryLabel: "Digital Literacy",
      title: "Be Connected Reaches 3 Million Older Australian Learners",
      summary: "The free government digital literacy program passed a major milestone in 2026 with a reassuring message for seniors: stay \"alert, not alarmed\" when exploring new technology.",
      details: [
        "A community milestone: Delivered by the eSafety Commissioner and the Department of Social Services, Be Connected has now helped more than three million older Australians build practical confidence online.",
        "Alert, not alarmed: eSafety emphasises critical reasoning skills over fear — encouraging older Australians to enjoy useful tools while calmly checking suspicious links and emails.",
        "Helpful free topics: Updated modules cover spotting AI-written phishing emails, checking web addresses (URLs), recognising remote-access computer scams, and using simpler, safer sign-ins like passkeys."
      ],
      lenses: {
        me: "Gives me a trustworthy, ad-free place to revise skills between our Mount Street Neighbourhood House meetups at my own pace.",
        younger: "Builds shared digital confidence so conversations with children and grandchildren feel like a partnership, not a lecture.",
        society: "Shows why community centres and free public learning programs matter so nobody is left behind as everyday services move online."
      },
      sources: [
        { label: "Be Connected", url: "https://beconnected.esafety.gov.au" },
        { label: "eSafety Commissioner", url: "https://www.esafety.gov.au" }
      ]
    },
    {
      id: "tool-calling-explainer",
      date: "October 2026",
      category: "everyday-ai",
      categoryLabel: "Everyday AI",
      title: "From Chatbots to Assistants: Understanding AI Tool Calling",
      summary: "Modern AI apps are moving beyond simple question-and-answer chat — they can now check your calendar, search emails, or run scheduled tasks when you give permission.",
      details: [
        "Connectors: Linking an AI assistant to Gmail, Calendar, or Drive lets it find booking confirmations, check free afternoons, draft polite replies, or track down a saved recipe.",
        "Scheduled tasks: Some tools can run regular reminders or summaries for you automatically, such as checking a weekly agenda.",
        "PC control: Newer experimental features let an AI click and type on a computer screen. Treat these carefully — always watch what they do and pause anything involving banking or passwords.",
        "Best habit: Start with read-only tasks (like finding an old email), keep human approval switched on before anything is sent, and turn off connectors you do not use."
      ],
      lenses: {
        me: "Saves time hunting through hundreds of old emails or paper calendars, while letting me stay in charge of clicking \"Send\".",
        younger: "Gives insight into how workplace assistants are changing everyday admin for students and workers.",
        society: "Highlights why clear privacy settings and transparent permission prompts are essential for trustworthy software."
      },
      sources: [
        { label: "Google Gemini", url: "https://gemini.google.com" },
        { label: "ChatGPT", url: "https://chatgpt.com" }
      ]
    },
    {
      id: "paperwork-helper-guide",
      date: "September 2026",
      category: "everyday-ai",
      categoryLabel: "Everyday AI",
      title: "Using AI Safely for Health, Council & Insurance Paperwork",
      summary: "One of the most popular everyday uses at Mount Street is turning confusing letters and policy booklets into calm, readable summaries — with three simple safety checks.",
      details: [
        "Council notices: Paste a public notice (or remove your address first) and ask for a bullet-point list of dates, works planned, and any action needed.",
        "Insurance comparisons: Upload or paste two policies side by side and ask for a table showing premiums, excesses, waiting periods, and exclusions.",
        "Medical notes: Ask AI to explain unfamiliar words in plain English and suggest 3–5 questions to ask your GP or specialist.",
        "Three golden checks: Strip personal details first, compare every figure against the original paper document, and let real professionals give the final advice."
      ],
      lenses: {
        me: "Reduces stress when facing thick booklets or fine print, helping me feel prepared before making important phone calls.",
        younger: "A practical skill to share with adult children juggling busy schedules, leases, and family insurance.",
        society: "Reinforces the idea that AI works best as a plain-language translator — never as a replacement for doctors, lawyers, or public accountability."
      },
      sources: [
        { label: "Mount Street Neighbourhood House", url: "https://msnh.org.au" },
        { label: "Be Connected", url: "https://beconnected.esafety.gov.au" }
      ]
    }
  ],

  /* ------------------------------------------------------------------------
     6. SESSION RECAPS (All 3 slide decks combined & corrected)
     ------------------------------------------------------------------------ */
  sessions: {
    session1: {
      eyebrow: "Session 1 Recap · Everyday AI",
      title: "Getting Started with Everyday AI",
      intro: "A warm, welcoming introduction focused on building confidence, comparing everyday AI apps like any other product, and staying the decision-maker.",
      motto: "\"AI helped me _____, but I was the one making the decision to _____.\"",
      mottoPath: "Personal confidence → Intergenerational understanding → Informed citizen",
      schedule: [
        "Welcome and introductions — Who am I? Why are we here?",
        "Goals for the two sessions",
        "How I think we should use AI (Ask → Check → Improve → Use)",
        "Install an AI app or use a web app (Gemini, Kimi, or ChatGPT)",
        "Hands-on demonstrations and practice (messages, translation & council notice)",
        "Wrap up and discuss ideas for Session 2"
      ],
      lenses: [
        { label: "Me", text: "How does this tool affect my everyday life?" },
        { label: "Younger generations", text: "How does it affect students and workers?" },
        { label: "Society", text: "What rules, responsibilities, and protections do we need?" }
      ],
      highlights: [
        {
          title: "Write & Translate a Message",
          body: "We practised the reusable prompt pattern (try it in the Prompt Builder above!) by writing a message to family or friends overseas about visiting them, then translating it into a native language."
        },
        {
          title: "Understand an Everyday Document",
          body: "Using a fictional council notice, we practised summarising key dates and required actions, choosing bullet points, tables, or side-by-side comparisons."
        },
        {
          title: "Before Session 2 Homework",
          body: "Try an alternative chat app, compare features and premium prices, and ask yourself: Would I pay for it? How is the user experience? Which tool's \"personality\" do I prefer?"
        }
      ],
      wrapUp: "Key reflection question: \"Did AI help me make a decision, or did I follow it blindly?\""
    },
    session2: {
      eyebrow: "Session 2 Recap · Everyday AI",
      title: "Going Further & Group-Voted Demos",
      intro: "Building on Session 1 with a plain-English look under the bonnet (Prompt → Inference → Output), AI tool calling, data centres, and eight hands-on demo ideas.",
      pillars: [
        {
          num: "01",
          title: "Prompt → Inference → Output",
          text: "Input text, image, or document → GPUs predict the next token → output as text, image, video, music, or office documents."
        },
        {
          num: "02",
          title: "Modern AI Is Good at Tool Calling",
          text: "Connectors, scheduled tasks, and PC control: the AI doesn't just chat — with permission, it can act on your behalf."
        },
        {
          num: "03",
          title: "Back to Data Centres",
          text: "Answering the group's questions from Session 1: What are they? What do they cost? What is their purpose? And what are their impacts and policies?"
        }
      ],
      demos: [
        {
          num: "01",
          title: "Bank Statement → Excel Spreadsheet",
          text: "Find missing, high, and common spending, then output a tidy Excel spreadsheet. A lovely way for a confident senior to share finance tips with grandkids."
        },
        {
          num: "02",
          title: "Portfolio P&L",
          text: "Explore profit and loss calculations. Your broker or web app will likely do this already — but playing with computers is still fun for seniors and keeps the ageing brain active!"
        },
        {
          num: "03",
          title: "Create a Document",
          text: "Draft poems, a wedding speech, or a fantasy-style children's story inspired by a real day spent with family."
        },
        {
          num: "04",
          title: "Nano Banana or Suno?",
          text: "Generate playful visuals and short video clips, or turn a few heartfelt lines into an original song."
        },
        {
          num: "05",
          title: "Document Summary",
          text: "Upload a legal document, compare two insurance policies side by side, and format the output cleanly — ready to convert to a print-ready PDF."
        },
        {
          num: "06",
          title: "Simple Tool Calling",
          text: "Explore everyday connectors for Gmail, Google Drive, and Calendar."
        },
        {
          num: "07",
          title: "Create a Really Simple Website",
          text: "Put together a shareable page for photos from a holiday or a memoir of an interesting life."
        },
        {
          num: "08",
          title: "Scam Awareness: Deepfakes",
          text: "A big topic amongst the group: Why, How, and Prevention — plus a lighthearted live demo using an image of yourself."
        }
      ]
    },
    workshop: {
      eyebrow: "Hands-On Workshop · Four Practical Explorations",
      title: "Four Practical Explorations",
      intro: "Step-by-step practice cards from our hands-on exploration deck — open your laptop, take it at your own pace, and pause anytime to ask or share.",
      topics: [
        {
          num: "Topic 01",
          title: "Document Summaries (Clarity & Safety)",
          whatHelps: [
            "Plain Language: Translates complex legal or medical jargon clearly.",
            "Key Dates: Highlights deadlines and required actions.",
            "Doctor Questions: Suggests helpful follow-up questions."
          ],
          smartHabits: [
            "Remove Names: Strip personal details before pasting or uploading.",
            "Double-Check: Always verify figures and dates against originals.",
            "Human Experts: Ask real doctors or lawyers for advice."
          ]
        },
        {
          num: "Topic 02",
          title: "AI Tool Calling (Your Everyday Assistant)",
          whatHelps: [
            "Gmail: Finds bookings and drafts polite replies for you to review.",
            "Calendar: Checks free times and helps schedule events.",
            "Cloud Drive: Locates saved notes, documents, and family recipes."
          ],
          smartHabits: [
            "Start small: Test finding information before letting AI draft or edit.",
            "Review permissions: Know which apps are connected to your AI account.",
            "Stay in charge: Read every drafted email carefully before pressing Send."
          ]
        },
        {
          num: "Topic 03",
          title: "Build a Simple Family Lunch Webpage",
          whatHelps: [
            "1. Generate HTML: Ask AI for a warm family lunch webpage in one file.",
            "2. One Folder: Save the HTML file alongside your chosen family photos.",
            "3. Open in Browser: Double-click the file to preview it locally.",
            "4. Share Folder: Send the zipped folder to friends and family."
          ],
          smartHabits: [
            "No coding required: Ask AI to change colours, headings, or font sizes in plain English.",
            "Keep private photos private: Only send the zipped folder to people you choose."
          ]
        },
        {
          num: "Topic 04",
          title: "Fun Deepfake (Playful Selfies & Good Habits)",
          whatHelps: [
            "Snap a Clear Selfie: Good, even lighting gives the best portrait result.",
            "Pick a Fun Theme: Try vintage painting, classic studio, or astronaut styles."
          ],
          smartHabits: [
            "Only Use Your Photo: Respect everyone's consent before editing a picture.",
            "Label AI Edits: Always let family and friends know when an image is AI-generated."
          ]
        }
      ]
    }
  },

  /* ------------------------------------------------------------------------
     7. PLAIN-ENGLISH GLOSSARY
     ------------------------------------------------------------------------ */
  glossary: [
    {
      term: "Prompt",
      meaning: "The instruction, question, photo, or document you give to an AI tool. Clear, specific prompts usually produce much more helpful answers."
    },
    {
      term: "Token",
      meaning: "A tiny chunk of text (roughly a short word or part of a word) that an AI model reads and predicts one piece at a time."
    },
    {
      term: "Inference",
      meaning: "The moment the AI actually runs your prompt and generates an answer by calculating the most likely sequence of tokens."
    },
    {
      term: "GPU (Graphics Processing Unit)",
      meaning: "Specialised, high-powered computer chips housed inside data centres that perform the fast calculations behind AI tools."
    },
    {
      term: "Tool Calling / Connectors",
      meaning: "Permission-based links that let an AI assistant check or use other apps for you — such as Gmail, Calendar, or Drive — instead of only chatting."
    },
    {
      term: "Deepfake",
      meaning: "A realistic photo, video, or voice recording generated or altered by AI. Fun for playful self-portraits when labelled, but risky when scammers use them to deceive."
    },
    {
      term: "Hallucination",
      meaning: "When an AI sounds completely confident while inventing a wrong fact, date, quote, or link. That is why our golden rule includes Check!"
    },
    {
      term: "Generative AI",
      meaning: "AI tools that create brand-new text, images, music, videos, or summaries from patterns they learned — as opposed to software that only sorts or calculates."
    }
  ]
};
