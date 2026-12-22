/* Tool Choice Partner: tools, questions and shortlists.
   Tool facts are copied from the AI Tools and Use tool sheet. Recheck at each quarterly refresh and change VERIFIED.
   Exact prices stay in the sheet; this file holds cost bands only.

   cost bands, by reader (s student, f Drexel faculty or staff, n small nonprofit, p other professional; a personal project uses p):
     0 has a free option; 1 up to about $20 a person a month; 2 more than that; "?" price not verified; "x" not offered
   provided: true when Drexel provides the tool to students and employees ("f" = faculty and staff only)
   level: most sensitive data Drexel allows: "H" High, "M" Moderate, "U" Drexel-provided but level not stated,
          "L" Low (public) only, "S" licensed software whose AI feature Drexel has not reviewed, "N" not approved
   costNote replaces "Free option" when the cost depends on a plan the reader's organization has. needs: what the reader must have or buy first.
   work: true when a work or organization sign-in keeps prompts out of model training (non-Drexel confidential data) */
window.PARTNER = {
  VERIFIED: "December 2026",
  CHECKED: "2026-12-22", // date of the last quarterly review. After 120 days the page warns readers.

  tools: {
    chatgptEdu: { name: "ChatGPT Edu (Drexel)", cost: { s: 0, f: 0 }, provided: true, level: "U", url: "https://drexel.edu/provost/ai/tools", why: "Drexel's main general assistant. Your work stays inside Drexel's agreement instead of a personal account." },
    copilotDrexel: { name: "Microsoft Copilot Chat (Drexel sign-in)", cost: { s: 0, f: 0 }, provided: true, level: "H", url: "https://drexel.edu/provost/ai/tools", why: "Signed in with your Drexel account, it keeps prompts inside Drexel's agreement and out of model training.", care: "Check that you're signed in with your Drexel account. Signed out, it's for public information only." },
    copilotWork: { name: "Microsoft Copilot Chat (work sign-in)", cost: { n: 0, p: 0 }, work: true, costNote: "No extra cost with an eligible Microsoft 365 plan", needs: "it takes an eligible Microsoft 365 plan", url: "https://www.microsoft.com/en-us/microsoft-365-copilot/pricing", why: "A general assistant with enterprise data protection, at no extra cost with eligible Microsoft 365 business plans.", care: "Sign in with your work account, not a personal one." },
    geminiWork: { name: "Gemini (Workspace sign-in)", cost: { n: 0, p: 0 }, work: true, costNote: "Included with Google Workspace; free to eligible nonprofits", needs: "it takes a Google Workspace account", url: "https://knowledge.workspace.google.com/admin/generative-ai/generative-ai-in-google-workspace-privacy-hub?hl=en", why: "A general assistant. With a qualifying Workspace account, Google doesn't train on your chats and files without permission.", care: "Sign in with your Workspace account, not a personal Gmail one." },
    claudeTeam: { name: "Claude Team", cost: { n: 1, p: 1 }, work: true, needs: "you have to buy at least two seats", url: "https://claude.com/pricing", why: "Claude for a small group, with training on your content off by default. Eligible nonprofits pay less.", care: "Use the Team workspace. A personal Claude plan, even a paid one, has different data terms." },
    chatgptBiz: { name: "ChatGPT Business", cost: { n: 1, p: 1 }, work: true, needs: "you have to buy at least two seats", url: "https://openai.com/enterprise-privacy/", why: "ChatGPT for a small group, with training on your content off by default. Eligible nonprofits pay less.", care: "Use the Business workspace. A personal ChatGPT plan, even a paid one, has different data terms." },
    teamPlan: { name: "A team plan: Claude Team or ChatGPT Business", cost: { n: 1, p: 1 }, work: true, needs: "you have to buy at least two seats", url: "https://aengineerdu.github.io/AI-Tools-Survey/tools/#general", why: "Both turn off training on your content by default, and eligible nonprofits pay less. Compare them on a sample of your own work.", care: "Use the team workspace. Personal plans, even paid ones, have different data terms." },
    anyAssistant: { name: "One general assistant: ChatGPT, Claude or Gemini", cost: { n: 0, p: 0 }, url: "https://aengineerdu.github.io/AI-Tools-Survey/tools/#general", why: "All three have free versions that handle everyday work. Pick one and learn it well." },
    chatgpt: { name: "ChatGPT", cost: { s: 0, f: 0, n: 0, p: 0 }, level: "L", url: "https://chatgpt.com/pricing", why: "A general assistant for writing, analysis and questions.", care: "Personal accounts use your chats for training unless you turn that off in settings." },
    claude: { name: "Claude", cost: { s: 0, f: 0, n: 0, p: 0 }, level: "L", url: "https://claude.com/pricing", why: "A general assistant, strong on long documents and careful writing.", care: "Check the training setting in your account before you start." },
    gemini: { name: "Gemini", cost: { s: 0, f: 0, n: 0, p: 0 }, level: "L", url: "https://one.google.com/about/google-ai-plans", why: "A general assistant built into Gmail, Docs, Sheets and Drive. Free for nonprofits on Google Workspace for Nonprofits.", care: "Check the activity and privacy settings in your account before you start." },
    perplexity: { name: "Perplexity", cost: { s: 0, f: 0, n: 0, p: 0 }, level: "L", url: "https://www.perplexity.ai/", why: "Searches the web and cites its sources, so claims are quicker to check." },
    superhuman: { name: "Superhuman (includes Grammarly)", cost: { s: 1, f: 1, n: 1, p: 1 }, level: "N", url: "https://help.superhuman.com/hc/en-us/articles/46210187758477-Discounts-for-students-teachers-nonprofits-and-startups", why: "Checks grammar, clarity and tone wherever you type." },
    goblin: { name: "Goblin Tools", cost: { s: 0, f: 0, n: 0, p: 0 }, level: "L", url: "https://goblin.tools/About", why: "Breaks a vague task into steps and estimates the time. Free on the web." },
    acrobat: { name: "Adobe Acrobat AI Assistant", cost: { s: 0, f: 0, n: "?", p: "?" }, provided: true, level: "M", url: "https://drexel.edu/provost/ai/tools", why: "Answers questions about long PDFs and links each answer to the page.", care: "Drexel allows Moderate Risk data here, but not High Risk data such as health information." },
    notebook: { name: "Gemini Notebook", cost: { s: 0, f: 0, n: 0, p: 0 }, level: "L", work: true, url: "https://support.google.com/gemininotebook/answer/16164461?hl=en", why: "Answers only from the documents you upload and cites the passage.", care: "For anything confidential, use a Google Workspace account, not a personal one." },
    geminiDR: { name: "Gemini Deep Research", cost: { s: 0, f: 0, n: 0, p: 0 }, level: "L", url: "https://support.google.com/gemini/answer/16275805?hl=en", why: "Searches many web sources and writes a structured report. There's a free allowance.", care: "Open every source before you rely on the report." },
    chatgptDR: { name: "ChatGPT deep research", cost: { s: 0, f: 0, n: 0, p: 0 }, level: "L", url: "https://chatgpt.com/pricing", why: "Runs a multi-step web search and writes a report with sources.", care: "Open every source before you rely on the report." },
    eduDR: { name: "Deep research in ChatGPT Edu (Drexel)", cost: { s: 0, f: 0 }, provided: true, level: "U", url: "https://drexel.edu/provost/ai/tools", why: "Runs a multi-step web search and writes a report. Drexel allows up to 5 a day.", care: "Open every source before you rely on the report." },
    claudeResearch: { name: "Claude Research", cost: { s: 1, f: 1, n: 1, p: 1 }, level: "L", url: "https://support.claude.com/en/articles/11088861-use-research-on-claude", why: "Runs searches that build on each other. Paid plans only.", care: "Open every source before you rely on the answer." },
    consensus: { name: "Consensus", cost: { s: 0, f: 0, n: 0, p: 0 }, level: "L", url: "https://consensus.app/pricing", why: "Searches academic papers and shows how strongly they support a claim." },
    elicit: { name: "Elicit", cost: { s: 0, f: 0, n: 0, p: 0 }, level: "N", url: "https://elicit.com/pricing", why: "Finds papers and pulls their details into a table." },
    scite: { name: "Scite", cost: { s: 1, f: 1, n: 1, p: 1 }, level: "N", url: "https://scite.ai/pricing", why: "Shows whether later papers support or dispute a citation." },
    gamma: { name: "Gamma", cost: { s: 0, f: 0, n: 0, p: 0 }, level: "N", url: "https://gamma.app/pricing", why: "Turns an outline into a designed deck you can export to PowerPoint or Google Slides." },
    canva: { name: "Canva", cost: { s: 0, f: 0, n: 0, p: 0 }, level: "N", url: "https://www.canva.com/canva-for-nonprofits/", why: "Templates plus AI for slides, flyers and social posts. Eligible nonprofits get the Pro version free." },
    canvas: { name: "Gemini Canvas", cost: { s: 0, f: 0, n: 0, p: 0 }, level: "L", url: "https://support.google.com/gemini/answer/16047321?hl=en&co=GENIE.Platform%3DDesktop", why: "Drafts slides, documents or a small app beside the chat, inside Gemini." },
    artifacts: { name: "Claude Artifacts", cost: { s: 0, f: 0, n: 0, p: 0 }, level: "L", url: "https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them", why: "Makes documents, slides and small interactive tools inside Claude, on every plan." },
    napkin: { name: "Napkin AI", cost: { s: 0, f: 0, n: 0, p: 0 }, level: "N", url: "https://www.napkin.ai/", why: "Turns a paragraph into a diagram: flows, comparisons and cycles." },
    miro: { name: "Miro", cost: { s: 0, f: 0, n: 0, p: 0 }, level: "N", url: "https://miro.com/pricing", why: "A shared whiteboard that groups ideas and drafts diagrams." },
    adobe: { name: "Adobe Firefly (through Drexel)", cost: { s: 0, f: 0, n: "?", p: "?" }, provided: true, level: "M", url: "https://drexel.edu/provost/ai/tools", why: "Makes images from a description or a sketch you upload. Students reach it through Adobe Express Premium; faculty and professional staff also have Creative Cloud.", care: "Label AI images, and don't present them as site photos or design evidence." },
    banana: { name: "Nano Banana 3 (in Gemini)", cost: { s: 0, f: 0, n: 0, p: 0 }, level: "L", url: "https://blog.google/innovation-and-ai/products/gemini-app/nano-banana-3-gemini-app/", why: "Creates an image or changes one part of an image you upload.", care: "Label AI images, and don't present them as site photos or design evidence." },
    midjourney: { name: "Midjourney", cost: { s: 1, f: 1, n: 1, p: 1 }, level: "L", url: "https://docs.midjourney.com/docs/plans", why: "Strong for concept imagery and mood boards.", care: "Images are public unless you pay for a plan with private mode." },
    vizcom: { name: "Vizcom", cost: { s: 0, f: 0, n: 0, p: 0 }, level: "N", url: "https://www.vizcom.com/pricing", why: "Turns a rough sketch into a rendering that follows your lines.", care: "On Vizcom's free plans, your images may be used to improve its service. Label renderings as AI-generated." },
    veras: { name: "Chaos Veras", cost: { s: "?", f: "?", n: "?", p: "?" }, level: "N", url: "https://www.chaos.com/veras", why: "Renders options from your Revit or SketchUp model while keeping its geometry.", care: "Label renderings as AI-generated." },
    flow: { name: "Google Flow", cost: { s: 1, f: 1, n: 1, p: 1 }, level: "N", url: "https://labs.google/fx/tools/flow", why: "Turns text, images or clips into short videos.", care: "Label AI-generated video when you share it." },
    descript: { name: "Descript", cost: { s: 0, f: 0, n: 0, p: 0 }, level: "N", url: "https://www.descript.com/pricing", why: "Edits video and audio you recorded by editing the transcript, and adds captions." },
    elevenlabs: { name: "ElevenLabs", cost: { s: 0, f: 0, n: 0, p: 0 }, level: "N", url: "https://elevenlabs.io/pricing", why: "Turns a script into natural narration.", care: "Say when a voice is synthetic, and clone a voice only with written consent. The free plan lists no commercial licence." },
    julius: { name: "Julius AI", cost: { s: 0, f: 0, n: 0, p: 0 }, level: "N", url: "https://www.julius.ai/", why: "Answers questions about a spreadsheet, draws charts and shows the code it used.", care: "Check the code, not just the chart." },
    m365: { name: "Microsoft 365 Copilot", cost: { s: "x", f: 0, n: 1, p: 1 }, provided: "f", level: "H", work: true, url: "https://www.microsoft.com/en-us/microsoft-365-copilot/pricing", why: "Works inside Word, Excel, PowerPoint, Outlook and Teams, using your own files.", needs: "it's an add-on to a Microsoft 365 plan" },
    powerbi: { name: "Microsoft Power BI Pro (Copilot)", cost: { s: "x", f: "?", n: "?", p: "?" }, level: "H", url: "https://drexel.edu/provost/ai/tools", why: "Builds dashboards people can question in plain English." },
    arcgis: { name: "ArcGIS AI Assistants", cost: { s: 0, f: 0, n: "?", p: "?" }, provided: true, level: "L", url: "https://drexel.edu/provost/ai/tools", why: "Makes maps and runs analyses from plain-English requests inside ArcGIS." },
    skyciv: { name: "SkyCiv", cost: { s: "?", f: "?", p: "?" }, level: "N", url: "https://skyciv.com/pricing/student-account/", why: "Browser-based beam, truss, frame and 3D analysis with an AI model assistant." },
    ansys: { name: "Ansys Engineering Copilot", cost: { s: 0, f: 0, p: "?" }, level: "S", url: "https://ansys.synopsys.com/blog/work-faster-smarter-with-ansys-engineering-copilot", why: "Answers how-to questions inside Ansys. The solver does the analysis, not the AI." },
    infowater: { name: "Autodesk InfoWater Pro", cost: { s: 0, f: 0, p: "?" }, level: "S", url: "https://www.autodesk.com/solutions/autodesk-ai/autodesk-assistant", why: "Models water networks, with an AI assistant. It needs ArcGIS Pro, which Drexel provides." },
    civil3d: { name: "Autodesk Civil 3D", cost: { s: 0, f: 0, p: 2 }, level: "S", url: "https://www.autodesk.com/solutions/autodesk-ai/autodesk-assistant", why: "Site, road and drainage design, with an AI assistant for questions and model queries." },
    visum: { name: "PTV Visum and Model2Go", cost: { s: "?", f: "?", p: "?" }, level: "S", url: "https://www.ptvgroup.com/en/application-areas/ai-in-transportation", why: "Transportation planning models with machine-learning demand estimates." },
    cove: { name: "cove.tool", cost: { s: "?", f: "?", p: 2 }, level: "N", url: "https://www.cove.tools/buy-cove-tool", why: "Energy modeling, load calculations and HVAC design with optimization." },
    etap: { name: "ETAP Electric AI Copilot", cost: { s: "?", f: "?", p: "?" }, level: "N", url: "https://etap.com/product/etap-copilot", why: "Runs load-flow, short-circuit and harmonic studies from plain-English commands.", care: "It uses your own OpenAI key, so project data goes to OpenAI." },
    wolfram: { name: "Wolfram Mathematica", cost: { s: "?", f: "?", p: "?" }, level: "S", url: "https://www.wolfram.com/mathematica/pricing/students/", why: "Does exact symbolic math, which makes it a good independent check on AI arithmetic. It's on Drexel's engineering software list." },
    matlab: { name: "MATLAB Copilot", cost: { s: "?", f: "?", p: "?" }, level: "S", url: "https://www.mathworks.com/products/matlab-copilot/faq.html", why: "Writes, explains and fixes MATLAB code. Whether Drexel's licence includes it isn't confirmed." },
    revit: { name: "Autodesk Revit with Autodesk Assistant", cost: { s: 0, f: 0, p: 2 }, level: "S", url: "https://www.autodesk.com/blogs/aec/2026/04/22/autodesk-assistant-in-revit-tech-preview/", why: "Answers questions about the building model, makes changes and checks it against standards.", care: "Verify every change it makes. Free education access is for coursework, not paid work." },
    autocad: { name: "AutoCAD with Autodesk Assistant", cost: { s: 0, f: 0, p: 2 }, level: "S", url: "https://www.autodesk.com/blogs/autocad/autocad-2027-1/", why: "2D and 3D drafting with AI help for commands and drawing tasks.", care: "Check automated edits before you issue a drawing. Free education access is for coursework, not paid work." },
    openroads: { name: "Bentley OpenRoads Designer", cost: { s: 0, f: 0, p: 2 }, level: "S", url: "https://www.bentley.com/en/news/bentley-systems-advances-infrastructure-ai-with-new-applications-and-industry-collaboration/", why: "Road design with AI that labels drawings." },
    bluebeam: { name: "Bluebeam Max", cost: { s: "?", f: "?", p: 2 }, level: "S", url: "https://www.bluebeam.com/bluebeam-max", why: "Finds changes between drawing sets and flags discrepancies and scope gaps." },
    forma: { name: "Autodesk Forma", cost: { s: 0, f: 0, p: 0 }, level: "S", url: "https://www.autodesk.com/education/edu-software/forma", why: "Tests early massing against wind, noise, daylight and embodied carbon." },
    testfit: { name: "TestFit", cost: { s: "?", f: "?", p: 2 }, level: "N", url: "https://testfit.io/pricing", why: "Generates building and parking layouts for a site in seconds." },
    synchro: { name: "Bentley SYNCHRO+", cost: { s: 0, f: 0, p: 2 }, level: "S", url: "https://www.bentley.com/en/news/bentley-systems-advances-infrastructure-ai-with-new-applications-and-industry-collaboration/", why: "Links the schedule to the 3D model to plan the construction sequence." },
    eduBuild: { name: "ChatGPT Edu (Drexel), in the chat box", cost: { s: 0, f: 0 }, provided: true, level: "U", url: "https://drexel.edu/provost/ai/tools", why: "Describe the calculator or simulation in plain English and it builds one, with its equations.", care: "Check the method and numbers independently." },
    aistudio: { name: "Google AI Studio", cost: { s: 0, f: 0, n: 0, p: 0 }, level: "N", url: "https://aistudio.google.com/learn/ai-app-builder", why: "The easiest free start: describe a small app and try it in the browser.", care: "Check the method and numbers independently." },
    antigravity: { name: "Google Antigravity", cost: { s: 0, f: 0, n: 0, p: 0 }, level: "N", url: "https://antigravity.google/", why: "Builds larger apps and simulations from a plain-English description.", care: "Google may review individual users' data unless you change the setting." },
    codex: { name: "Codex", cost: { s: 0, f: 0, n: 0, p: 0 }, level: "N", url: "https://openai.com/index/codex-for-knowledge-work/", why: "Builds tools, reports and spreadsheets from a description, with your ChatGPT account.", care: "Check the method and numbers independently." },
    zoom: { name: "Zoom AI Companion", cost: { s: 0, f: 0, n: 1, p: 1 }, provided: true, level: "H", url: "https://drexel.edu/provost/ai/tools", why: "Summarizes Zoom meetings and lists the action items.", care: "Get everyone's agreement first. At Drexel, a recorded or transcribed meeting is limited to public information." },
    granola: { name: "Granola", cost: { s: 0, f: 0, n: 0, p: 0 }, level: "N", url: "https://www.granola.ai/", why: "Fills out your rough notes after the meeting. No bot joins the call.", care: "Tell everyone you're transcribing and get their agreement first." },
    otter: { name: "Otter.ai", cost: { s: 0, f: 0, n: 0, p: 0 }, level: "N", url: "https://otter.ai/pricing", why: "Transcribes meetings live and writes a summary.", care: "Get everyone's agreement before you record." },
    notion: { name: "Notion AI", cost: { s: 0, f: 0, n: 1, p: 1 }, level: "N", url: "https://www.notion.com/pricing", why: "Keeps notes, tasks and a team wiki in one place. Full AI needs a paid plan." },
    asana: { name: "Asana", cost: { s: 0, f: 0, n: 0, p: 0 }, level: "N", url: "https://asana.com/pricing", why: "Tracks tasks and projects, with AI that summarizes status." },
    zapier: { name: "Zapier", cost: { s: 0, f: 0, n: 0, p: 0 }, level: "N", url: "https://zapier.com/pricing", why: "Connects your apps so routine steps run on their own, set up in plain English.", care: "Map where personal data goes before you automate." },
    make: { name: "Make", cost: { s: "x", f: "x", n: 0, p: 0 }, level: "N", url: "https://www.make.com/ngo-program", why: "Draws automations as flowcharts. Eligible nonprofits get a year of Pro free.", care: "Map where personal data goes before you automate." },
    studio: { name: "Microsoft Copilot Studio", cost: { s: "?", f: "?", n: "?", p: "?" }, level: "H", url: "https://drexel.edu/provost/ai/tools", why: "Builds a custom assistant without much code. Usage fees can apply." },
    candid: { name: "Candid Search", cost: { n: 0 }, url: "https://candid.org/pricing", why: "Database of foundations and grants. Many partner libraries offer free access." },
    instrumentl: { name: "Instrumentl", cost: { n: 2 }, url: "https://instrumentl.com/pricing", why: "Matches your nonprofit to grants and tracks the deadlines." },
    grantable: { name: "Grantable", cost: { n: 0 }, url: "https://grantable.co/", why: "Drafts grant sections from your earlier proposals. Free to start." },
    buffer: { name: "Buffer", cost: { s: 0, f: 0, n: 0, p: 0 }, level: "N", url: "https://buffer.com/pricing", why: "Drafts and schedules posts across social networks, free for three channels." }
  },


  /* Finishes "Choose it instead if ..." for tools ranked second or third. */
  instead: {
    chatgptEdu: "you'd rather stay in one general assistant",
    copilotDrexel: "you want to cross-check an answer, or the work is more sensitive",
    copilotWork: "your files already live in Microsoft 365",
    geminiWork: "your files already live in Google Drive",
    claudeTeam: "two or more of you will use it often", chatgptBiz: "two or more of you will use it often", teamPlan: "two or more of you will use it often",
    anyAssistant: "you'd rather not learn a specialized tool",
    chatgpt: "you'd rather stay in the assistant you know", claude: "you'd rather stay in the assistant you know", gemini: "you'd rather stay in the assistant you know",
    perplexity: "you want sources beside every answer",
    superhuman: "you want grammar and tone checked in every app you type in",
    acrobat: "you work mostly in PDFs",
    notebook: "you want answers drawn only from documents you upload",
    geminiDR: "you want a full report from the open web", chatgptDR: "you want a full report from the open web", eduDR: "you want a full report from the open web", claudeResearch: "you want a full report from the open web",
    consensus: "you want a quick read on what published studies conclude",
    elicit: "you need details from many papers in one table",
    scite: "you need to know whether later papers dispute a source",
    gamma: "you want a finished-looking deck fast", canva: "you want templates and a consistent look",
    canvas: "you want to work inside Gemini", artifacts: "you want to work inside Claude",
    napkin: "you have a paragraph and need a diagram of it", miro: "several people will work on it together",
    adobe: "you also need to edit the image", banana: "you want to change one part of an image by describing it", midjourney: "mood matters more than accuracy",
    vizcom: "you're starting from a hand sketch", veras: "you already have a Revit or SketchUp model",
    flow: "you need new footage rather than edits to your own", descript: "you've already recorded the video or audio", elevenlabs: "you need narration rather than pictures",
    julius: "you want charts and the code behind them", m365: "you want AI inside Excel itself", powerbi: "other people need a live dashboard",
    arcgis: "your data belongs on a map",
    skyciv: "you want to work in a browser", ansys: "you need detailed finite-element analysis",
    infowater: "you're modeling a pressurized network", civil3d: "you're also designing the site or drainage",
    visum: "you need a full demand model", cove: "you need loads and system comparisons", etap: "you already have ETAP",
    wolfram: "you want exact math to check another answer", matlab: "you already work in MATLAB",
    revit: "you already have a Revit model", autocad: "you work in 2D", openroads: "your team or client uses Bentley software",
    bluebeam: "you compare drawing sets often", forma: "you're still testing the overall form", testfit: "parking or unit counts drive the layout", synchro: "you have a 3D model and a schedule to link",
    eduBuild: "you want to stay inside Drexel's agreement", aistudio: "you want to try it in the browser at once", antigravity: "the project has grown beyond one screen", codex: "you want to use your ChatGPT account",
    zoom: "your meetings are on Zoom", granola: "you like to take your own notes", otter: "you want a full live transcript",
    asana: "you mainly need to track tasks", notion: "you want notes and tasks together", goblin: "you just need a big task broken into steps",
    zapier: "you use many different apps", make: "you'd like to see the steps as a flowchart", studio: "you want an assistant your team can question",
    candid: "you want to look up a foundation", instrumentl: "you apply for many grants a year", grantable: "you have past proposals to draw on", buffer: "you post to several networks"
  },

  /* Why a tool sits below another when cost, access and Drexel approval don't decide it. Completes "It's lower because ..." */
  lower: {
    copilotDrexel: "ChatGPT Edu is the one this site suggests you master first",
    perplexity: "it's stronger at finding sources than at working through ideas or long reports",
    consensus: "it shows what studies conclude, not whether a particular citation has been challenged",
    elicit: "it suits a formal literature review more than a quick question",
    geminiDR: "it searches the open web rather than a specialist database", chatgptDR: "it searches the open web rather than a specialist database",
    canva: "it's a broad design tool rather than one made just for this", gamma: "eligible nonprofits get more from Canva at no cost",
    miro: "it's a shared workspace first and a diagram or task tool second",
    banana: "it's a general image tool, so it may not hold to your design's geometry",
    elevenlabs: "it makes sound, not pictures",
    skyciv: "we haven't reviewed its AI features yet", wolfram: "it does the math but doesn't model a structure",
    civil3d: "water modeling is only part of what it does", arcgis: "it maps and analyzes locations but isn't a traffic model",
    forma: "it's for early design, not detailed work", matlab: "it helps most if you already write MATLAB code",
    openroads: "it's focused on roads rather than whole sites", revit: "it's built around a 3D model, which is more than this job needs",
    antigravity: "it's more than a small first project needs",
    otter: "it joins and records the meeting, which not everyone welcomes",
    notion: "it's a whole workspace to set up", goblin: "it breaks down tasks but doesn't track a team's progress",
    m365: "it's worth the cost mainly if you use Excel every day", julius: "it does one job, so it's another tool to learn",
    zapier: "eligible nonprofits get a free year of Make", make: "it takes more setting up", grantable: "it's most useful once you have past proposals to load"
  },

  /* Order matters: it is the ranking, before the reader's own accounts and Drexel's tools move up.
     GA = the reader's general assistant. GA2 = Drexel's second one; other readers get only one, because two would tie. DR = the deep research tool that fits. BUILD = the builder that fits.
     specialist: a purpose-made tool stays above ones the reader already uses. special: Copilot Chat is not suggested for confidential work here, because the job needs a specialist tool. DECK = slides in an assistant they have. */
  tasks: [
    { id: "ask", label: "Get answers or brainstorm", list: ["GA", "GA2", "perplexity"], instead: "Talk it through with a colleague, or go straight to a source you trust." },
    { id: "write", label: "Write or edit something", list: ["GA", "GA2", "superhuman"], instead: "Write a rough draft yourself, then ask a colleague to read it." },
    { id: "docs", label: "Get answers from documents I have", list: ["acrobat?drexel", "notebook", "GA", "GA2"], instead: "Search the documents for key terms, and read the table of contents and those sections. For exact words, names and dates, this can be more reliable than AI.",
      caution: "Open every citation. An answer can cite the right document and still miss something.",
      test: "use a few documents and ask three questions you can already answer, plus one they don't answer. A good tool gets the three right and admits it can't answer the fourth." },
    { id: "research", label: "Research a topic", ask: "What kind of research?", instead: "Ask a librarian. University and public libraries help with exactly this.", details: [
      { id: "web", label: "A broad look across the web", list: ["DR", "perplexity", "GA"] },
      { id: "papers", label: "Academic papers", specialist: true, list: ["consensus", "elicit", "DR"] },
      { id: "cites", label: "Whether a citation still holds up", list: ["scite", "consensus"], noGA: true } ] },
    { id: "slides", label: "Make slides or a diagram", ask: "Which one?", instead: "Sketch it on paper first. A plain template and one clear message per slide go a long way.", details: [
      { id: "deck", label: "A slide deck", list: ["DECK", "canva?nonprofit", "gamma", "canva", "GA"] },
      { id: "diagram", label: "A diagram or infographic", special: true, list: ["napkin", "miro", "canva"] } ] },
    { id: "image", label: "Make an image or video", ask: "What do you need?", instead: "Use your own photos or sketches, or a licensed stock image.", noGA: true, details: [
      { id: "picture", label: "A picture or illustration", list: ["adobe?drexel", "banana", "midjourney"] },
      { id: "render", label: "A rendering of a design", instead: "Render your sketch by hand with tone and color, or draw over a photo of the site.", specialist: true, list: ["adobe?drexel", "vizcom", "veras", "banana", "midjourney"] },
      { id: "video", label: "A video or narration", instead: "Film and narrate it on a phone, then trim it in the phone's own editor.", list: ["descript", "flow", "elevenlabs"] } ] },
    { id: "data", label: "Analyze data", ask: "What kind of data?", instead: "Use formulas, a pivot table or a chart in your spreadsheet. You can trace every number.", details: [
      { id: "sheet", label: "A spreadsheet or table", list: ["GA", "julius", "m365"] },
      { id: "map", label: "Maps and site data", instead: "Work in mapping software with its AI features off, and check a few points against a published map.", special: true, list: ["arcgis", "GA"] },
      { id: "dash", label: "Numbers for a dashboard", special: true, list: ["powerbi", "julius", "GA"] } ] },
    { id: "calc", label: "Do an engineering calculation", only: ["s", "f", "p", "h"], ask: "Which discipline?", engineering: true, instead: "Calculate by hand or in established software with its AI features off, then check it by a second method.", details: [
      { id: "struct", label: "Structural", list: ["ansys", "skyciv", "wolfram", "GA"] },
      { id: "water", label: "Water", list: ["infowater", "civil3d", "GA"] },
      { id: "traffic", label: "Traffic", list: ["visum", "arcgis", "GA"] },
      { id: "hvac", label: "Energy and HVAC", list: ["cove", "forma", "GA"] },
      { id: "elec", label: "Electrical power", list: ["etap", "GA"] },
      { id: "math", label: "General math or code", list: ["GA", "wolfram", "matlab"] },
      { id: "gap", label: "Geotechnical or air quality", list: ["GA", "wolfram"], gap: "The tool sheet doesn't list a geotechnical or air-quality tool with a confirmed AI feature yet, so this is a general suggestion." } ] },
    { id: "draw", label: "Draw, model or review a design", only: ["s", "f", "p", "h"], ask: "What are you working on?", engineering: true, noGA: true, instead: "Use your CAD or BIM software with its AI features off, and have a teammate review the drawings.", details: [
      { id: "bim", label: "A building model", list: ["revit", "forma"] },
      { id: "civil", label: "Site or road design", list: ["civil3d", "openroads"] },
      { id: "cad", label: "2D drawings", list: ["autocad", "revit"] },
      { id: "review", label: "Checking a drawing set", list: ["bluebeam", "revit"] },
      { id: "layout", label: "Early site and massing options", list: ["forma", "testfit"] },
      { id: "seq", label: "Construction sequence", list: ["synchro"] } ] },
    { id: "build", label: "Build a small app, calculator or simulation", list: ["BUILD", "aistudio", "antigravity"], checkMath: true, special: true, instead: "A well-labelled spreadsheet does many of these jobs, and anyone can check its formulas." },
    { id: "team", label: "Run meetings or organize work", ask: "Which one?", noGA: true, instead: "Rotate a note-taker, and keep one shared list of actions with owners and dates.", details: [
      { id: "notes", label: "Meeting notes", list: ["zoom?drexel", "granola", "otter", "zoom"] },
      { id: "plan", label: "Tasks and schedules", list: ["asana", "notion", "goblin", "miro"] } ] },
    { id: "auto", label: "Automate a routine", list: ["make?nonprofit", "zapier", "make", "studio"], noGA: true, instead: "Try the rules, filters and templates already in your email and spreadsheet." },
    { id: "grants", label: "Find or write grants", only: ["n"], ask: "Which one?", instead: "Many public libraries offer free funder databases and help using them.", details: [
      { id: "find", label: "Find funders", list: ["candid", "instrumentl", "DR"] },
      { id: "write", label: "Write an application", list: ["GA", "grantable"] } ] },
    { id: "social", label: "Social media and newsletters", list: ["buffer", "canva", "GA"], instead: "Plan a month of posts in one sitting and reuse what worked before." }
  ]
};
