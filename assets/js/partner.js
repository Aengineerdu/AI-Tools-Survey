/* Tool Choice Partner. Runs entirely in the reader's browser: nothing is saved or sent.
   decide(answers) holds the rules; the rest draws the page. Tools and shortlists are in partner-data.js. */
(function () {
  "use strict";
  var P = window.PARTNER, T = P.tools;

  /* ---------- Rules ---------- */
  var OWNED = {
    chatgpt: ["chatgpt", "chatgptDR", "codex"],
    claude: ["claude", "claudeResearch", "artifacts"],
    gemini: ["gemini", "geminiWork", "notebook", "geminiDR", "canvas", "banana"],
    copilot: ["copilotWork", "m365", "powerbi"]
  };

  /* The same product under another name: once one is ranked, its general assistant adds nothing. */
  var FAMILY = { eduDR: "chatgptEdu", eduBuild: "chatgptEdu", chatgptDR: "chatgpt", codex: "chatgpt", claudeResearch: "claude", artifacts: "claude", geminiDR: "gemini", canvas: "gemini", banana: "gemini" };
  var GENERAL = ["chatgptEdu", "copilotDrexel", "copilotWork", "geminiWork", "claudeTeam", "chatgptBiz", "teamPlan", "anyAssistant", "chatgpt", "claude", "gemini", "eduBuild"];
  var UPGRADE = { claudeTeam: "claude", chatgptBiz: "chatgpt" }; // a paid plan of an assistant the reader knows; never moved up, because it costs more
  var RANKS = 3;

  function isDrexel(a) { return a.who === "s" || a.who === "f"; }
  function has(a, id) { return (a.have || []).indexOf(id) >= 0; }
  function task(a) { return P.tasks.find(function (t) { return t.id === a.task; }); }
  function detail(a) { var t = task(a); return t && t.details ? t.details.find(function (d) { return d.id === a.detail; }) : null; }

  /* A drawing task counts as engineering work unless the detail says it doesn't (a vector graphic). */
  function engineering(a) { var d = detail(a); return d && d.engineering !== undefined ? d.engineering : !!task(a).engineering; }

  /* The reader's own general assistants, best first. ChatGPT Free takes only a few uploads a day, so it goes last for documents.
     Claude goes first for vector graphics: its help pages confirm that it draws in SVG. */
  function assistants(a) {
    var order = a.task === "docs" && a.budget === 0 ? ["claude", "gemini", "chatgpt"] : (detail(a) || {}).vector ? ["claude", "chatgpt", "gemini"] : ["chatgpt", "claude", "gemini"];
    return order.filter(function (id) { return has(a, id); });
  }
  /* General assistants for confidential work outside Drexel: only plans whose terms keep content out of training.
     The reader's own platform comes first, and the other platform is left out. Team plans need two seats, so not for a personal project. */
  function workAssistants(a) {
    var out = [];
    if (has(a, "copilot")) out.push("copilotWork");
    if (has(a, "gemini")) out.push("geminiWork");
    if (!out.length) out = a.who === "n" ? ["geminiWork", "copilotWork"] : ["copilotWork", "geminiWork"];
    if (a.who !== "h") {
      var c = has(a, "claude"), g = has(a, "chatgpt");
      out.push(c === g ? "teamPlan" : c ? "claudeTeam" : "chatgptBiz");
    }
    return out;
  }
  function noAI(a) { return (detail(a) || {}).instead || task(a).instead; }
  function firstTest(a) {
    return task(a).test || "run your first choice on something you've already finished, so you can judge the answer.";
  }

  function resolve(token, a) {
    var drexel = isDrexel(a), conf = a.data === "conf";
    var mine = assistants(a);
    if (token === "GA") {
      if (drexel) return conf ? "copilotDrexel" : "chatgptEdu";
      return mine[0] || (has(a, "copilot") ? "copilotWork" : "anyAssistant");
    }
    if (token === "GA2") {
      if (drexel) return "copilotDrexel";
      return null; // two assistants the reader already uses would be a tie, so reason() mentions the other instead
    }
    if (token === "DR") {
      if (drexel) return "eduDR";
      if (has(a, "chatgpt")) return "chatgptDR";
      if (has(a, "claude") && a.budget > 0) return "claudeResearch";
      return "geminiDR";
    }
    if (token === "DECK") return drexel ? null : has(a, "claude") ? "artifacts" : has(a, "gemini") ? "canvas" : null;
    if (token === "BUILD") return drexel ? "eduBuild" : has(a, "chatgpt") ? "codex" : has(a, "claude") ? "artifacts" : "aistudio";
    var parts = token.split("?");
    if (parts[1] === "drexel" && !drexel) return null;
    if (parts[1] === "nonprofit" && a.who !== "n") return null;
    return parts[0];
  }

  function costOf(id, a) { var c = T[id].cost[a.who === "h" ? "p" : a.who]; return c === undefined ? "x" : c; }
  function dataOK(id, a) {
    if (a.data !== "conf") return true;
    return isDrexel(a) ? /^[HM]$/.test(T[id].level || "") : !!T[id].work;
  }
  function budgetOK(id, a) { var c = costOf(id, a); return c === "?" ? a.budget > 0 : c <= a.budget; }

  function candidates(a) {
    var t = task(a), d = detail(a), src = d || t, noGA = t.noGA || src.noGA;
    var tokens = src.list.concat(noGA ? [] : ["GA"]);
    var ids = [];
    var conf = a.data === "conf" && !isDrexel(a);
    tokens.reduce(function (all, k) { return all.concat(k === "GA" && conf ? workAssistants(a) : resolve(k, a)); }, []).forEach(function (id) {
      if (id && ids.indexOf(id) < 0 && costOf(id, a) !== "x") ids.push(id);
    });
    return ids.filter(function (id) {
      return !ids.some(function (x) { return x !== id && (FAMILY[x] === id || (id === "anyAssistant" && FAMILY[x] === "gemini")); });
    });
  }

  function shortlist(a) {
    var t = task(a), src = detail(a) || t, ids = candidates(a);
    if (!isDrexel(a) && has(a, "gemini") && !has(a, "copilot")) ids = ids.filter(function (id) { return id !== "m365"; }); // an add-on to a rival platform
    function lift(test) { ids = ids.filter(test).concat(ids.filter(function (id) { return !test(id); })); }
    if (isDrexel(a)) {
      if (!engineering(a)) lift(function (id) { return T[id].provided === true; });
    } else if (!engineering(a) && !src.specialist) {
      var mine = [];
      Object.keys(OWNED).forEach(function (k) { if (has(a, k)) mine = mine.concat(OWNED[k]); });
      lift(function (id) { return mine.indexOf(id) >= 0; });
    }
    return ids;
  }

  function decide(a) {
    if (a.allowed === "no") return { type: "none", code: "allowed", head: "Skip AI for this one", why: "The rules for this work don't allow it. Using it anyway puts your work and your standing at risk." };
    if (a.allowed === "ask") return { type: "none", code: "ask", head: "Ask first, then come back", why: "Drexel's policy says that when an instructor's guidance is unclear or missing, AI tools aren't permitted, apart from a few exceptions. Ask your instructor before you start." };
    if (a.learn === "yes" && a.who === "s") return { type: "none", code: "learn", head: "Do this one yourself", why: "Learning the skill is the point, and AI would do the part you need to practice. Afterward, an assistant can quiz you or critique your finished work, if your rules allow it." };
    if (a.check === "slow") return { type: "none", code: "slow", head: "Skip AI for this one", why: "If checking takes as long as doing the work, AI saves you nothing and adds a chance of error." };
    if (a.check === "cannot") return { type: "none", code: "cannot", head: "Not until someone can check it", why: "AI makes confident mistakes. If nobody can tell whether the answer is right, you can't safely use it. Find a person who can check it first." };
    if (a.data === "blocked") return { type: "none", code: "data", head: "Keep this information out of AI", why: "It's confidential or personal, and you don't have clear permission to share it. That holds for any AI tool." };
    var t = task(a), d = detail(a), all = shortlist(a);
    var src = d || t;
    var safe = engineering(a) && a.data === "conf" ? [] : all.filter(function (id) { return dataOK(id, a) && !(a.data === "conf" && src.special && GENERAL.indexOf(id) >= 0); });
    if (!safe.length) return { type: "none", code: "fit", head: "No AI tool here fits this information", why: "None of the tools we list for this job is cleared for confidential information. Keep the confidential version out of AI." };
    var fit = safe.filter(function (id) { return budgetOK(id, a); });
    if (!fit.length) {
      var closest = T[safe[0]].name + (costOf(safe[0], a) === "?" ? ", but we couldn't confirm its price." : ", which costs more than you chose.");
      if (d && d.free) return { type: "none", code: "budget", head: "Use a free program instead of AI", why: d.free + " The closest AI match on our list is " + closest };
      return { type: "none", code: "budget", head: "Nothing we list fits that budget", why: "The closest match is " + closest + " Doing it without a new AI tool may be the better value." };
    }
    var picks = fit.slice(0, RANKS);
    return { type: "pick", picks: picks, why: picks.map(function (id, i) { return reason(picks, i, a) + also(id, a); }), gap: d && d.gap };
  }

  /* ---------- Why each tool sits where it does ---------- */
  var ORDINAL = ["first", "second", "third"];
  function owned(id, a) { return !isDrexel(a) && Object.keys(OWNED).some(function (k) { return has(a, k) && OWNED[k].indexOf(id) >= 0; }); }
  function given(id, a) { var p = T[id].provided; return isDrexel(a) && (p === true || (p === "f" && a.who === "f")); }
  function general(id) { return GENERAL.indexOf(id) >= 0; }
  function join(x) { return x.length < 2 ? x.join("") : x.slice(0, -1).join(", ") + " and " + x[x.length - 1]; }
  function sentence(x) { return x.charAt(0).toUpperCase() + x.slice(1) + "."; }

  function reason(picks, i, a) {
    var id = picks[i], out = [], c = costOf(id, a);
    if (i === 0) {
      if (given(id, a)) out.push("Drexel provides it"); else if (owned(id, a)) out.push("you already use it");
      out.push(general(id) ? "it can do this without a separate tool" : "it's made for this kind of job");
      if (c === 0 && !given(id, a)) out.push(id === "geminiWork" && a.who === "n" ? "it's free to eligible nonprofits" : T[id].costNote ? "it may cost you nothing extra" : "it has a free option");
      if (T[id].needs && !owned(id, a)) return sentence(join(out)) + " But " + T[id].needs + ".";
      return sentence(join(out) + (c === "?" ? ", but we couldn't confirm its price" : ""));
    }
    var up = picks[i - 1], u = costOf(up, a);
    if (given(up, a) && !given(id, a)) out.push("Drexel doesn't provide it");
    if (owned(up, a) && !owned(id, a) && !has(a, UPGRADE[id])) out.push("it would be new to you");
    if (!general(up) && general(id)) out.push("it's a general assistant rather than a specialist");
    if (c === "?" && u !== "?") out.push("we couldn't confirm its price");
    if (c !== "?" && u !== "?" && c > u) out.push("it costs more");
    if (T[id].needs && !isDrexel(a)) out.push(T[id].needs);
    if (a.data === "conf" && T[up].level === "H" && T[id].level === "M") out.push("Drexel allows less sensitive data in it");
    if (id === "geminiWork" && up === "copilotWork" && owned(up, a) === owned(id, a)) out = ["the two are equal for this, so go with the one your organization already has"];
    var edge = P.instead[id];
    if (!out.length) out.push(P.lower[id]);
    return sentence(join(out) + (owned(id, a) && !owned(up, a) ? ", though you already use it" : has(a, UPGRADE[id]) ? ", though you already know the assistant" : "")) + " Choose it instead if " + edge + ".";
  }

  /* Names the assistants we left out because nothing separates them from the one we ranked. */
  function also(id, a) {
    var mine = assistants(a);
    if (isDrexel(a) || a.data === "conf" || mine.indexOf(id) < 0) return "";
    var rest = mine.filter(function (x) { return x !== id && !(a.task === "docs" && a.budget === 0 && x === "chatgpt"); }).map(function (x) { return T[x].name; });
    if (has(a, "copilot")) rest.push("Copilot");
    return rest.length ? " You also use " + join(rest) + ", which would probably do as well." : "";
  }

  function costLabel(id, a) {
    var c = costOf(id, a), p = T[id].provided;
    if (c === 0 && isDrexel(a) && (p === true || (p === "f" && a.who === "f"))) return "Free through Drexel";
    if (c === 0 && T[id].costNote) return T[id].costNote;
    return c === 0 ? "Free option" : c === 1 ? "Up to about $20 a month per person" : c === 2 ? "More than $20 a month per person" : "Price not confirmed";
  }

  function dataLabel(id, a) {
    if (!isDrexel(a)) return a.data === "conf" ? "Use a work account your organization has approved" : "";
    return { H: "Drexel data: allowed when you're signed in with your Drexel account", M: "Drexel data: allowed, except High Risk", U: "Drexel data: no level stated, so nothing confidential",
      L: "Drexel data: Low Risk only", S: "Drexel data: keep it out of the AI feature", N: "Drexel data: not approved, keep it out" }[T[id].level] || "";
  }

  function cautions(a, r) {
    var out = [], t = task(a), id = r.picks[0], lv = T[id].level;
    if (a.learn === "yes") out.push("Do a first version yourself, then use the tool. Compare the two, and redo yours where the tool's is better.");
    r.picks.forEach(function (x, i) { if (T[x].care) out.push(r.picks.length > 1 ? T[x].name.replace(/ \(.*/, "") + ": " + T[x].care : T[x].care); });
    if (r.gap) out.push(r.gap);
    if (t.caution) out.push(t.caution);
    if (a.detail === "sheet" && (r.picks.indexOf("copilotWork") >= 0 || r.picks.indexOf("copilotDrexel") >= 0)) out.push("Copilot Chat's basic version doesn't work inside Excel. Upload the file or paste the table, then check a few totals yourself.");
    if (t.id === "docs" && r.picks.indexOf("notebook") >= 0) {
      out.push("Gemini Notebook's free plan takes up to 50 documents in one notebook.");
      if (a.who === "n") out.push("Google Workspace for Nonprofits is free to eligible nonprofits, includes Gemini Notebook and adds stronger data protection.");
    }
    if (isDrexel(a)) {
      if (lv === "N") out.push("Drexel hasn't approved the first choice. Keep personal and Drexel information out of it.");
      if (lv === "L") out.push("Drexel limits the first choice to Low Risk information. Leave out anything personal, confidential or proprietary.");
      if (lv === "S") out.push("Drexel hasn't reviewed the AI feature in the first choice. Keep personal, sponsor and client information out of the assistant.");
      if (lv === "U") out.push("Drexel hasn't stated a data level for the first choice. Keep sponsor, client and personal information out of it.");
    } else if (a.data === "conf") out.push("Permission covers the tool as well as the task. Confirm that your organization has approved this one, and ask your privacy lead before using health, donor or student records.");
    else out.push(a.who === "h" ? "Leave out names, addresses and anything private." : "Leave out names, client details and anything confidential.");
    if (a.who === "h") out.push("If a tool comes from your employer or school, check that personal use is allowed.");
    if (a.allowed === "unsure") out.push("Ask whoever is responsible for this work whether AI is allowed, before you start.");
    if (a.learn === "both") out.push("Try it yourself first, then compare. You'll learn more, and you'll spot mistakes.");
    if (a.check === "other") out.push("Agree now who will check the result, and give them time to do it.");
    if (engineering(a) && general(id)) out.push("Use a general assistant to explain or question the method. Don't take the final number from it.");
    if (engineering(a) || t.checkMath) out.push("Check every number by hand, by an order-of-magnitude estimate or by a second method. Responsible charge stays with a person.");
    if (a.who === "h" && engineering(a)) out.push("Before you build, have the structure and any permit checked by someone qualified.");
    if (a.who === "s") out.push("Write down which tool you used, what for, and who checked it. You'll need that for your report.");
    return out;
  }

  /* ---------- Questions ---------- */
  function questions(a) {
    var student = a.who === "s", t = task(a), q = [];
    q.push({ id: "who", text: "Which describes you best?", hint: "For a home or hobby project, choose personal, even if you work or study at Drexel.",
      options: [["s", "Drexel student"], ["f", "Drexel faculty or staff"], ["n", "Small nonprofit"], ["p", "Another professional"], ["h", "Working on a personal project"]] });
    if (a.who !== "h") q.push({ id: "allowed", text: student ? "Does your course allow AI for this work?" : "Are you allowed to use AI for this work?",
      hint: student ? "Your syllabus or instructor decides." : "Think of your employer, client and funder.",
      options: student ? [["yes", "Yes"], ["ask", "I'm not sure"], ["no", "No"]] : [["yes", "Yes, or it's my call"], ["unsure", "I'm not sure"], ["no", "No"]] });
    q.push({ id: "task", text: "What do you want to do?", grid: true, options: P.tasks.filter(function (x) { return !x.only || x.only.indexOf(a.who) >= 0; }).map(function (x) { return [x.id, x.label]; }) });
    if (t && t.details) q.push({ id: "detail", text: t.ask, grid: t.details.length > 4, options: t.details.map(function (d) { return [d.id, d.label]; }) });
    q.push({ id: "learn", text: "Is learning to do this yourself part of the point?", hint: student ? "If your course is teaching this skill, choose the last one." : null,
      options: [["no", "No, I need the result"], ["both", "Some of each"], ["yes", student ? "Yes, it's the skill I'm being taught" : "Yes, I mostly want to learn it"]] });
    q.push({ id: "check", text: "Could you tell if the answer was wrong?", options: [["fast", "Yes, and checking is quicker than doing it"], ["other", "Someone I know could check it"], ["slow", "Yes, but checking takes as long as doing it"], ["cannot", "No"]] });
    q.push({ id: "data", text: "What information would you give it?", options: [["pub", "Public information only"], ["own", "My own ordinary work, nothing confidential"], ["conf", "Confidential, and I have permission to use it with an approved tool"], ["blocked", "Confidential or personal, without clear permission"]] });
    q.push({ id: "budget", text: "What could you spend on a tool?", options: [[0, "Nothing: free only"], [1, "Up to about $20 a month per person"], [2, "More, if it's worth it"]] });
    q.push({ id: "have", text: "Which of these do you already use?", hint: "Choose any that apply. A tool you know often beats a new one.", multi: true,
      options: [["chatgpt", "ChatGPT"], ["claude", "Claude"], ["gemini", "Gemini or Google Workspace"], ["copilot", "Copilot or Microsoft 365"]] });
    return q;
  }
  var SHORT = { who: "You", allowed: "AI allowed", task: "Task", detail: "Detail", learn: "Learning to do it myself", check: "Can check the result", data: "Information", budget: "Budget", have: "Already use" };

  function answerText(q, a) {
    if (q.multi) { var h = a.have || []; return h.length ? q.options.filter(function (o) { return h.indexOf(o[0]) >= 0; }).map(function (o) { return o[1]; }).join(", ") : "None of these"; }
    var o = q.options.find(function (x) { return x[0] === a[q.id]; });
    return o ? o[1] : "";
  }
  function answered(a) { return questions(a).filter(function (q) { return a[q.id] !== undefined; }); }

  /* ---------- The brief ---------- */
  function brief(a, r, urls) {
    var L = ["TOOL CHOICE BRIEF", "From the Tool Choice Partner, AI Tools and Use (" + urls.site + "). Tool facts last verified " + P.VERIFIED + ".", "", "MY SITUATION"];
    answered(a).forEach(function (q) { L.push("- " + SHORT[q.id] + ": " + answerText(q, a)); });
    L.push("- The task in my own words: [say what you're starting from and what you need at the end, with no names or confidential details]", "", "WHAT THE PARTNER SUGGESTED");
    if (r.type === "pick") {
      if (r.picks.length === 1) L.push("(Only one tool on the Partner's list fits my answers.)");
      r.picks.forEach(function (id, i) { L.push((i + 1) + ". " + T[id].name + " (" + costLabel(id, a).toLowerCase() + "). " + T[id].why + " Why " + ORDINAL[i] + ": " + r.why[i]); });
      L.push("- Without AI: " + noAI(a), "- Cautions: " + cautions(a, r).join(" "), "- First test: " + firstTest(a));
    } else L.push("- " + r.head + ". " + r.why, "- Without AI: " + noAI(a));
    L.push("", "WHAT I WANT FROM YOU",
      "1. Interview me first: one round of up to five short questions about anything above that's unclear. Don't ask for names or confidential details. If I left the task line blank, ask about that first.",
      "2. Challenge the suggestion. Say where it's weak for my situation.",
      "3. Compare the best options in a table. Look first at the assistants I already use and at free programs. Include tools that aren't listed here, and include using no AI.",
      "4. For each tool, check the vendor's own page for the price, the limits of the free plan, and whether my inputs or results can be used to improve or train the service. Put the full web address of the page beside each fact, with the date you opened it. If you didn't open a page, write \"not checked\" instead of a date. Don't say a tool can do my task unless its own page says so or you mark it as untested.",
      "5. If my answers to you change or contradict anything in this brief, point that out and say how it changes the ranking. Don't treat it as a mistake in the brief; I may have changed my mind.",
      "6. Rank up to three, and say why each one is placed where it is. Give each place to one named product, not a group such as \"ChatGPT / Claude / Gemini\", and don't offer a tie. Tell me what would change the order, and give me a small first test.",
      "7. After the interview, keep your answer under 400 words, including the table but not the web addresses, with the ranking first. Offer more detail, but give it only if I ask.");
    if (isDrexel(a)) L.push("8. Put Drexel-provided tools first. Keep personal and Drexel proprietary information out of any other tool.");
    L.push("", "MORE INFORMATION", "- Tool list and advice: " + urls.site, "- Gemini Notebook that answers from the same sources: " + urls.notebook);
    return L.join("\n");
  }

  window.PARTNER.decide = decide; window.PARTNER.questions = questions; window.PARTNER.brief = brief; window.PARTNER.cautions = cautions;

  /* ---------- Page ---------- */
  var root = document.getElementById("partner");
  if (!root) return;
  var urls = { site: root.dataset.site, notebook: root.dataset.notebook, tools: root.dataset.tools, advice: root.dataset.advice, ethics: root.dataset.ethics };
  var a = {}, current = "who";

  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "text") n.textContent = attrs[k];
      else if (k.slice(0, 2) === "on") n.addEventListener(k.slice(2), attrs[k]);
      else if (attrs[k] !== false && attrs[k] != null) n.setAttribute(k, attrs[k] === true ? "" : attrs[k]);
    });
    (kids || []).forEach(function (k) { if (k) n.appendChild(typeof k === "string" ? document.createTextNode(k) : k); });
    return n;
  }
  function link(href, text) { return el("a", { href: href, target: "_blank", rel: "noopener", text: text }); }
  /* A fail-safe: if nobody has reviewed the tool facts for 120 days, say so on every screen. */
  function stale(now) { return now - new Date(P.CHECKED + "T12:00:00") > 120 * 864e5; }
  function show(nodes, focus) {
    if (stale(new Date())) nodes = [el("p", { class: "tcp-stale", role: "note", text: "These tool facts were last checked in " + P.VERIFIED + " and may be out of date. Confirm prices, plans and privacy terms with the vendor before you choose." })].concat(nodes);
    root.replaceChildren.apply(root, nodes);
    if (focus) {
      var h = root.querySelector("h2"); h.focus({ preventScroll: true });
      if (root.getBoundingClientRect().top < 0) root.scrollIntoView();
    }
  }

  function next() {
    var qs = questions(a);
    var open = qs.find(function (q) { return a[q.id] === undefined; });
    if (a.allowed === "no" || a.allowed === "ask" || !open) return result(true);
    current = open.id; ask(true);
  }

  function choose(q, value) {
    if (q.id === "who" && a.who !== value) { var keep = a; a = { who: value }; ["check", "data", "budget", "have"].forEach(function (k) { if (keep[k] !== undefined) a[k] = keep[k]; }); }
    if (q.id === "task" && a.task !== value) delete a.detail;
    a[q.id] = value; next();
  }

  function ask(focus) {
    var qs = questions(a), i = qs.findIndex(function (q) { return q.id === current; }), q = qs[i];
    var total = qs.length, picked = q.multi ? (a.have || []).slice() : null;
    var opts = el("div", { class: "tcp-options" + (q.grid ? " tcp-grid" : ""), role: "group", "aria-labelledby": "tcp-q" });
    q.options.forEach(function (o) {
      if (q.multi) {
        var box = el("input", { type: "checkbox", id: "have-" + o[0], onchange: function () { picked = picked.filter(function (x) { return x !== o[0]; }); if (box.checked) picked.push(o[0]); go.textContent = picked.length ? "Show my result" : "None of these: show my result"; } });
        box.checked = picked.indexOf(o[0]) >= 0;
        opts.appendChild(el("label", { class: "tcp-option", for: "have-" + o[0] }, [box, el("span", { text: o[1] })]));
      } else opts.appendChild(el("button", { type: "button", class: "tcp-option", "aria-pressed": a[q.id] === o[0] ? "true" : null, text: o[1], onclick: function () { choose(q, o[0]); } }));
    });
    var go = q.multi && el("button", { type: "button", class: "btn btn-primary", text: picked.length ? "Show my result" : "None of these: show my result", onclick: function () { choose(q, picked); } });
    var back = i > 0 && el("button", { type: "button", class: "tcp-link", text: "Back", onclick: function () { current = qs[i - 1].id; ask(true); } });
    show([
      el("div", { class: "tcp-bar", "aria-hidden": "true" }, [el("span", { style: "width:" + Math.round((i + 1) / total * 100) + "%" })]),
      el("p", { class: "tcp-step", text: "Question " + (i + 1) + " of " + total }),
      el("h2", { id: "tcp-q", tabindex: "-1", text: q.text }),
      q.hint && el("p", { class: "tcp-hint", text: q.hint }),
      opts, el("div", { class: "tcp-nav" }, [go || null, back || null])
    ].filter(Boolean), focus);
  }

  function toolCard(id, i, r) {
    var t = T[id];
    return el("li", { class: "tcp-card" + (i ? "" : " tcp-main") }, [
      el("h3", { text: (r.picks.length > 1 ? i + 1 + ". " : "") + t.name }), el("p", { text: t.why }),
      el("p", {}, [el("strong", { text: r.picks.length > 1 ? "Why it's " + ORDINAL[i] + ": " : "Why this one: " }), r.why[i]]),
      el("p", { class: "tcp-cost", text: costLabel(id, a) }),
      dataLabel(id, a) ? el("p", { class: "tcp-data", text: dataLabel(id, a) }) : null,
      t.url ? link(t.url, "About " + (t.name.length > 34 ? "this tool" : t.name.replace(/ \(.*/, ""))) : null
    ]);
  }

  /* The step we most want people to take: a second view from an AI, ideally not the one we ranked first. */
  function secondOpinion(r) {
    var box = el("textarea", { id: "tcp-brief", readonly: true, rows: "8", spellcheck: "false" }); box.value = brief(a, r, urls);
    var status = el("span", { role: "status", class: "tcp-status" });
    function manual() { box.focus(); box.select(); status.textContent = "Selected. Press Ctrl+C, or Cmd+C on a Mac."; }
    return el("section", { class: "tcp-deeper" }, [
      el("h3", { text: "Next: get a second opinion from an AI" }),
      el("p", { text: r.type === "pick" ? "Our list is limited, and an AI assistant may see your situation differently or know other options. Copy this brief and paste it into one. A different assistant from our first choice gives you a more independent view." : "Our rules are simple, and an AI assistant may see your situation differently. Copy this brief and paste it into one to test our advice." }),
      el("div", { class: "tcp-nav" }, [el("button", { type: "button", class: "btn btn-primary", text: "Copy the brief", onclick: function () {
        if (!navigator.clipboard) return manual();
        navigator.clipboard.writeText(box.value).then(function () { status.textContent = "Copied. Now paste it into an AI assistant."; }, manual);
      } }), status]),
      el("label", { for: "tcp-brief", class: "tcp-label", text: "What the brief says" }), box,
      el("p", { class: "tcp-hint", text: "It holds only the answers you chose here. Leave out names and confidential details when you add to it." })
    ]);
  }

  function result(focus) {
    var r = decide(a), t = task(a), nodes = [];
    if (r.type === "pick") {
      nodes.push(el("p", { class: "tcp-step", text: r.picks.length > 1 ? "Our ranking" : "Our suggestion" }), el("h2", { tabindex: "-1", text: r.picks[0] === "anyAssistant" ? "Start with one free assistant" : "Start with " + T[r.picks[0]].name }));
      if (r.picks.length === 1) nodes.push(el("p", { class: "tcp-why", text: "It's the only tool on our list that fits your answers." }));
      nodes.push(el("ol", { class: "tcp-cards" }, r.picks.map(function (id, i) { return toolCard(id, i, r); })));
      nodes.push(el("section", { class: "tcp-card tcp-noai" }, [el("h3", { text: "The no-AI way" }), el("p", { text: noAI(a) })]));
      nodes.push(secondOpinion(r));
      nodes.push(el("h3", { text: "Before you start" }), el("ul", { class: "tcp-list" }, cautions(a, r).map(function (c) { return el("li", { text: c }); })));
      nodes.push(el("p", {}, [el("strong", { text: "First step: " }), firstTest(a)]));
    } else {
      nodes.push(el("p", { class: "tcp-step", text: "Our suggestion" }), el("h2", { tabindex: "-1", text: r.head }), el("p", { class: "tcp-why", text: r.why }));
      if (r.code === "ask" || r.code === "allowed") {
        if (a.who === "s") nodes.push(el("p", {}, [link("https://drexel.edu/provost/policies-calendars/policies/academic_integrity_artificial_intelligence", "Read Drexel's policy on academic integrity and AI")]));
      } else nodes.push(el("section", { class: "tcp-card tcp-main" }, [el("p", { class: "tcp-label", text: "What to do instead" }), el("p", { text: noAI(a) })]));
      if (r.code === "data" || r.code === "fit") nodes.push(el("p", { text: "If you can take the confidential parts out, you can choose a tool for that version." }), el("div", { class: "tcp-nav" }, [el("button", { type: "button", class: "btn btn-primary", text: "Choose for a version without them", onclick: function () { a.data = "own"; next(); } })]));
    }

    if (r.type === "none" && r.code !== "allowed" && r.code !== "ask") nodes.push(secondOpinion(r));

    var rows = answered(a).map(function (q) {
      return el("li", {}, [el("span", { class: "tcp-k", text: SHORT[q.id] }), el("span", { text: answerText(q, a) }),
        el("button", { type: "button", class: "tcp-link", "aria-label": "Change: " + SHORT[q.id], text: "Change", onclick: function () { current = q.id; ask(true); } })]);
    });
    var answersBlock = [el("h3", { text: "Your answers" }), el("ul", { class: "tcp-answers" }, rows)];

    nodes.push(el("section", {}, [el("h3", { text: "Learn more on this site" }), el("ul", { class: "tcp-list" }, [
      el("li", {}, [link(urls.notebook, "Ask the Gemini Notebook"), ": it answers from our tool list and advice, and shows its sources. Free, with a Google account."]),
      el("li", {}, [link(urls.tools, "Browse all the tools"), ": prices, data rules and the date each was checked."]),
      el("li", {}, [link(urls.advice, "Using AI well"), ": eight habits that can matter as much as the tool."])
    ])]));
    nodes = nodes.concat(answersBlock);
    nodes.push(el("div", { class: "tcp-nav" }, [el("button", { type: "button", class: "btn btn-secondary", text: "Start over", onclick: function () { a = {}; current = "who"; ask(true); } })]));
    show(nodes, focus);
  }

  ask(false);
})();
