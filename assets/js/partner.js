/* Tool Choice Partner. Runs entirely in the reader's browser: nothing is saved or sent.
   decide(answers) holds the rules; the rest draws the page. Tools and shortlists are in partner-data.js. */
(function () {
  "use strict";
  var P = window.PARTNER, T = P.tools;

  /* ---------- Virtual tools ---------- */
  T.second = { name: "A second assistant, for cross-checks", cost: { s: 0, f: 0, n: 0, p: 0 }, level: "L", why: "Ask a different assistant the same question when the answer matters. If they disagree, you know where to look." };

  /* ---------- Rules ---------- */
  var OWNED = {
    chatgpt: ["chatgpt", "chatgptDR", "codex"],
    claude: ["claude", "claudeResearch", "artifacts"],
    gemini: ["gemini", "notebook", "geminiDR", "canvas", "banana"],
    copilot: ["copilotWork", "m365", "powerbi"]
  };

  function isDrexel(a) { return a.who === "s" || a.who === "f"; }
  function has(a, id) { return (a.have || []).indexOf(id) >= 0; }
  function task(a) { return P.tasks.find(function (t) { return t.id === a.task; }); }
  function detail(a) { var t = task(a); return t && t.details ? t.details.find(function (d) { return d.id === a.detail; }) : null; }

  function resolve(token, a) {
    var drexel = isDrexel(a), conf = a.data === "conf";
    var mine = ["chatgpt", "claude", "gemini"].filter(function (id) { return has(a, id); });
    if (token === "GA") {
      if (drexel) return conf ? "copilotDrexel" : "chatgptEdu";
      if (conf) return "copilotWork";
      return mine[0] || (has(a, "copilot") ? "copilotWork" : "anyAssistant");
    }
    if (token === "GA2") {
      if (drexel) return "copilotDrexel";
      if (conf) return null;
      return mine[1] || (mine[0] && has(a, "copilot") ? "copilotWork" : "second");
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

  function costOf(id, a) { var c = T[id].cost[a.who]; return c === undefined ? "x" : c; }
  function dataOK(id, a) {
    if (a.data !== "conf") return true;
    return isDrexel(a) ? /^[HM]$/.test(T[id].level || "") : !!T[id].work;
  }
  function budgetOK(id, a) { var c = costOf(id, a); return c === "?" ? a.budget > 0 : c <= a.budget; }

  function original(a) {
    var t = task(a), d = detail(a), src = d || t, noGA = t.noGA || src.noGA;
    var tokens = src.list.concat(noGA ? [] : ["GA", "GA2"]);
    var ids = [];
    tokens.forEach(function (k) {
      var id = resolve(k, a);
      if (id && ids.indexOf(id) < 0 && costOf(id, a) !== "x") ids.push(id);
    });
    if (isDrexel(a) && a.task === "build") ids = ids.filter(function (id) { return id !== "chatgptEdu"; });
    return ids;
  }

  function shortlist(a) {
    var t = task(a), src = detail(a) || t, ids = original(a);
    function lift(test) { ids = ids.filter(test).concat(ids.filter(function (id) { return !test(id); })); }
    if (isDrexel(a)) {
      if (!t.engineering) lift(function (id) { return T[id].provided === true; });
    } else if (!t.engineering && src.id !== "papers") {
      var mine = [];
      Object.keys(OWNED).forEach(function (k) { if (has(a, k)) mine = mine.concat(OWNED[k]); });
      lift(function (id) { return mine.indexOf(id) >= 0; });
    }
    return ids;
  }

  function decide(a) {
    if (a.allowed === "no") return { type: "none", code: "allowed", head: "Skip AI for this one", why: "The rules for this work don't allow it. Using it anyway puts your work and your standing at risk." };
    if (a.allowed === "ask") return { type: "none", code: "ask", head: "Ask first, then come back", why: "Drexel's policy says that when an instructor's guidance is unclear or missing, AI tools aren't permitted, apart from a few exceptions. Ask your instructor before you start." };
    if (a.learn === "yes") return { type: "none", code: "learn", head: "Do this one yourself", why: "Learning the skill is the point, and AI would do the part you need to practise. Afterward, an assistant can quiz you or critique your finished work, if your rules allow it." };
    if (a.check === "slow") return { type: "none", code: "slow", head: "Skip AI for this one", why: "If checking takes as long as doing the work, AI saves you nothing and adds a chance of error." };
    if (a.check === "cannot") return { type: "none", code: "cannot", head: "Not until someone can check it", why: "AI makes confident mistakes. If nobody can tell whether the answer is right, you can't safely use it. Find a person who can check it first." };
    if (a.data === "blocked") return { type: "none", code: "data", head: "Keep this information out of AI", why: "It's confidential or personal, and you don't have clear permission to share it. That holds for any AI tool." };
    var t = task(a), d = detail(a), all = shortlist(a);
    var src = d || t, GENERAL = ["copilotDrexel", "copilotWork"];
    var safe = t.engineering && a.data === "conf" ? [] : all.filter(function (id) { return dataOK(id, a) && !(a.data === "conf" && src.special && GENERAL.indexOf(id) >= 0); });
    if (!safe.length) return { type: "none", code: "fit", head: "No AI tool here fits this information", why: "None of the tools we list for this job is cleared for confidential information. Keep the confidential version out of AI." };
    var fit = safe.filter(function (id) { return budgetOK(id, a); });
    if (!fit.length) return { type: "none", code: "budget", head: "Nothing we list fits that budget", why: "The closest match is " + T[safe[0]].name + ", which costs more than you chose or has no price we could confirm. Doing it without a new AI tool may be the better value." };
    /* The pick follows the reader's own accounts and Drexel's tools; the runner-up follows the plain order, so a specialist still shows. */
    var rest = original(a).filter(function (id) { return id !== fit[0] && fit.indexOf(id) >= 0; });
    return { type: "pick", pick: fit[0], second: rest[0] || null, also: rest.slice(1, 4), gap: d && d.gap };
  }

  function costLabel(id, a) {
    var c = costOf(id, a), p = T[id].provided;
    if (c === 0 && isDrexel(a) && (p === true || (p === "f" && a.who === "f"))) return "Free through Drexel";
    return c === 0 ? "Free option" : c === 1 ? "Up to about $20 a month" : c === 2 ? "More than $20 a month" : "Price not confirmed";
  }

  function dataLabel(id, a) {
    if (!isDrexel(a)) return a.data === "conf" ? "Use a work account your organization has approved" : "";
    return { H: "Drexel data: allowed when you're signed in with your Drexel account", M: "Drexel data: allowed, except High Risk", U: "Drexel data: no level stated, so nothing confidential",
      L: "Drexel data: Low Risk only", S: "Drexel data: keep it out of the AI feature", N: "Drexel data: not approved, keep it out" }[T[id].level] || "";
  }

  function cautions(a, r) {
    var out = [], t = task(a), id = r.pick, lv = T[id].level;
    if (T[id].care) out.push(T[id].care);
    if (r.gap) out.push(r.gap);
    if (isDrexel(a)) {
      if (lv === "N") out.push("Drexel hasn't approved this tool. Keep personal and Drexel information out of it.");
      if (lv === "L") out.push("Drexel limits this tool to Low Risk information. Leave out anything personal, confidential or proprietary.");
      if (lv === "S") out.push("Drexel hasn't reviewed this software's AI feature. Keep personal, sponsor and client information out of the assistant.");
      if (lv === "U") out.push("Drexel hasn't stated a data level for this tool. Keep sponsor, client and personal information out of it.");
    } else if (a.data === "conf") out.push("Permission covers the tool as well as the task. Confirm that your organization has approved this one, and ask your privacy lead before using health, donor or student records.");
    else out.push("Leave out names, client details and anything confidential.");
    if (a.allowed === "unsure") out.push("Ask whoever is responsible for this work whether AI is allowed, before you start.");
    if (a.learn === "both") out.push("Try it yourself first, then compare. You'll learn more, and you'll spot mistakes.");
    if (a.check === "other") out.push("Agree now who will check the result, and give them time to do it.");
    if (t.engineering && ["chatgptEdu", "anyAssistant", "chatgpt", "claude", "gemini", "copilotWork"].indexOf(id) >= 0) out.push("Use a general assistant to explain or question the method. Don't take the final number from it.");
    if (t.engineering || t.checkMath) out.push("Check every number by hand, by an order-of-magnitude estimate or by a second method. Responsible charge stays with a person.");
    if (a.who === "s") out.push("Write down which tool you used, what for, and who checked it. You'll need that for your report.");
    return out;
  }

  /* ---------- Questions ---------- */
  function questions(a) {
    var student = a.who === "s", t = task(a), q = [];
    q.push({ id: "who", text: "Which describes you best?", options: [["s", "Drexel student"], ["f", "Drexel faculty or staff"], ["n", "Small nonprofit"], ["p", "Another professional"]] });
    q.push({ id: "allowed", text: student ? "Does your course allow AI for this work?" : "Are you allowed to use AI for this work?",
      hint: student ? "Your syllabus or instructor decides." : "Think of your employer, client and funder.",
      options: student ? [["yes", "Yes"], ["ask", "I'm not sure"], ["no", "No"]] : [["yes", "Yes, or it's my call"], ["unsure", "I'm not sure"], ["no", "No"]] });
    q.push({ id: "task", text: "What do you want to do?", grid: true, options: P.tasks.filter(function (x) { return !x.only || x.only.indexOf(a.who) >= 0; }).map(function (x) { return [x.id, x.label]; }) });
    if (t && t.details) q.push({ id: "detail", text: t.ask, grid: t.details.length > 4, options: t.details.map(function (d) { return [d.id, d.label]; }) });
    q.push({ id: "learn", text: "Is learning to do this yourself part of the point?", options: [["no", "No, I need the result"], ["both", "Some of each"], ["yes", "Yes, learning is the point"]] });
    q.push({ id: "check", text: "Could you tell if the answer was wrong?", options: [["fast", "Yes, and checking is quicker than doing it"], ["other", "Someone I know could check it"], ["slow", "Yes, but checking takes as long as doing it"], ["cannot", "No"]] });
    q.push({ id: "data", text: "What information would you give it?", options: [["pub", "Public information only"], ["own", "My own ordinary work, nothing confidential"], ["conf", "Confidential, and I have permission to use it with an approved tool"], ["blocked", "Confidential or personal, without clear permission"]] });
    q.push({ id: "budget", text: "What could you spend on a tool?", options: [[0, "Nothing: free only"], [1, "Up to about $20 a month per person"], [2, "More, if it's worth it"]] });
    q.push({ id: "have", text: "Which of these do you already use?", hint: "Choose any that apply. A tool you know often beats a new one.", multi: true,
      options: [["chatgpt", "ChatGPT"], ["claude", "Claude"], ["gemini", "Gemini or Google Workspace"], ["copilot", "Copilot or Microsoft 365"]] });
    return q;
  }
  var SHORT = { who: "You", allowed: "AI allowed", task: "Task", detail: "Detail", learn: "Learning is the point", check: "Can check the result", data: "Information", budget: "Budget", have: "Already use" };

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
    L.push("- The task in my own words: [add a sentence or two here, with no names or confidential details]", "", "WHAT THE PARTNER SUGGESTED");
    if (r.type === "pick") {
      L.push("- First choice: " + T[r.pick].name + " (" + costLabel(r.pick, a).toLowerCase() + "). " + T[r.pick].why);
      if (r.second) L.push("- Runner-up: " + T[r.second].name + " (" + costLabel(r.second, a).toLowerCase() + "). " + T[r.second].why);
      if (r.also.length) L.push("- Also possible: " + r.also.map(function (id) { return T[id].name; }).join("; "));
      L.push("- Cautions: " + cautions(a, r).join(" "));
    } else L.push("- " + r.head + ". " + r.why, "- Without AI: " + task(a).instead);
    L.push("", "WHAT I WANT FROM YOU",
      "1. Interview me first: one round of up to five short questions about anything above that's unclear. Don't ask for names or confidential details.",
      "2. Challenge the suggestion. Say where it's weak for my situation.",
      "3. Compare two or three options in a table. Include tools that aren't listed here, and include using no AI.",
      "4. Give a date and a source link for every price, plan and feature. If you can't confirm something, say so.",
      "5. Recommend one, tell me what would change your mind, and give me a small first test.");
    if (isDrexel(a)) L.push("6. Put Drexel-provided tools first. Keep personal and Drexel proprietary information out of any other tool.");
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
  function show(nodes, focus) {
    root.replaceChildren.apply(root, nodes);
    if (focus) {
      var h = root.querySelector("h2"); h.focus({ preventScroll: true });
      if (root.getBoundingClientRect().top < 0) root.scrollIntoView();
    }
  }

  function stopNow() { var r = {}; ["allowed", "learn", "check", "data"].forEach(function (k) { if (a[k] !== undefined) r[k] = a[k]; });
    return r.allowed === "no" || r.allowed === "ask" || r.learn === "yes" || r.check === "slow" || r.check === "cannot" || r.data === "blocked"; }

  function next() {
    var qs = questions(a);
    var open = qs.find(function (q) { return a[q.id] === undefined; });
    if (stopNow() && a.task !== undefined || a.allowed === "no" || a.allowed === "ask" || !open) return result(true);
    current = open.id; ask(true);
  }

  function choose(q, value) {
    if (q.id === "who" && a.who !== value) { var keep = a; a = { who: value }; ["learn", "check", "data", "budget", "have"].forEach(function (k) { if (keep[k] !== undefined) a[k] = keep[k]; }); }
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

  function toolCard(id, label, main) {
    var t = T[id];
    return el("section", { class: "tcp-card" + (main ? " tcp-main" : "") }, [
      el("p", { class: "tcp-label", text: label }), el("h3", { text: t.name }), el("p", { text: t.why }),
      el("p", { class: "tcp-cost", text: costLabel(id, a) }),
      dataLabel(id, a) ? el("p", { class: "tcp-data", text: dataLabel(id, a) }) : null,
      t.url ? link(t.url, "About " + (t.name.length > 34 ? "this tool" : t.name.replace(/ \(.*/, ""))) : null
    ]);
  }

  function result(focus) {
    var r = decide(a), t = task(a), nodes = [];
    if (r.type === "pick") {
      nodes.push(el("p", { class: "tcp-step", text: "Our suggestion" }), el("h2", { tabindex: "-1", text: r.pick === "anyAssistant" ? "Start with one free assistant" : "Start with " + T[r.pick].name }));
      nodes.push(el("div", { class: "tcp-cards" }, [toolCard(r.pick, "First choice", true), r.second ? toolCard(r.second, "Runner-up") : null]));
      if (r.also.length) nodes.push(el("p", { class: "tcp-also", text: "Also possible: " + r.also.map(function (id) { return T[id].name; }).join("; ") + "." }));
      nodes.push(el("h3", { text: "Before you start" }), el("ul", { class: "tcp-list" }, cautions(a, r).map(function (c) { return el("li", { text: c }); })));
      nodes.push(el("p", {}, [el("strong", { text: "First step: " }), "run it on something you've already finished, so you can judge the answer."]));
    } else {
      nodes.push(el("p", { class: "tcp-step", text: "Our suggestion" }), el("h2", { tabindex: "-1", text: r.head }), el("p", { class: "tcp-why", text: r.why }));
      if (r.code === "ask" || r.code === "allowed") {
        if (a.who === "s") nodes.push(el("p", {}, [link("https://drexel.edu/provost/policies-calendars/policies/academic_integrity_artificial_intelligence", "Read Drexel's policy on academic integrity and AI")]));
      } else nodes.push(el("section", { class: "tcp-card tcp-main" }, [el("p", { class: "tcp-label", text: "What to do instead" }), el("p", { text: t.instead })]));
      if (r.code === "data" || r.code === "fit") nodes.push(el("p", { text: "If you can take the confidential parts out, you can choose a tool for that version." }), el("div", { class: "tcp-nav" }, [el("button", { type: "button", class: "btn btn-primary", text: "Choose for a version without them", onclick: function () { a.data = "own"; next(); } })]));
    }

    var rows = answered(a).map(function (q) {
      return el("li", {}, [el("span", { class: "tcp-k", text: SHORT[q.id] }), el("span", { text: answerText(q, a) }),
        el("button", { type: "button", class: "tcp-link", "aria-label": "Change: " + SHORT[q.id], text: "Change", onclick: function () { current = q.id; ask(true); } })]);
    });
    var answersBlock = [el("h3", { text: "Your answers" }), el("ul", { class: "tcp-answers" }, rows)];

    if (r.code !== "allowed" && r.code !== "ask") {
      var box = el("textarea", { id: "tcp-brief", readonly: true, rows: "12", spellcheck: "false" }); box.value = brief(a, r, urls);
      var status = el("span", { role: "status", class: "tcp-status" });
      nodes.push(el("section", { class: "tcp-deeper" }, [
        el("h3", { text: "Take this further in your own AI tool" }),
        el("p", { text: "This brief sums up your answers and asks an AI assistant to interview you, question our suggestion and look at options we don't list. Copy it, paste it into the assistant you use, and add a sentence about your task." }),
        el("label", { for: "tcp-brief", class: "tcp-label", text: "Your brief" }), box,
        el("div", { class: "tcp-nav" }, [el("button", { type: "button", class: "btn btn-primary", text: "Copy the brief", onclick: function () {
          function manual() { box.focus(); box.select(); status.textContent = "Selected. Press Ctrl+C, or Cmd+C on a Mac."; }
          if (!navigator.clipboard) return manual();
          navigator.clipboard.writeText(box.value).then(function () { status.textContent = "Copied."; }, manual);
        } }), status])
      ]));
    }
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
