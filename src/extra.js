/* Second half of the site copy: practices, problem finder, approach, new articles, privacy. */
exports.services = {
"data-ai": {
  title: "Data and AI consulting", start: "Data readiness review", leave: "A prioritised 12-month roadmap",
  meta: "Data and AI consultancy in the UK: Microsoft Fabric, Power BI, data engineering and machine learning, from readiness review to production.",
  steps: [["Listen","We interview the people who produce your reports and the people who act on them."],["Look","We trace five of your most-used figures back to their source systems."],["Score","We rate data, tools, skills and governance, and show where the risk sits."],["Plan","You get a roadmap in priority order, with the effort and the expected gain for each item."]],
  faq: [["Do we need Microsoft Fabric?","Not always. If your reporting is small and already in Power BI, a tidy semantic model may be enough. We recommend Fabric when you have several sources, several teams and growing volume."],["Can you work with the tools we already own?","Yes. We work across Fabric, Azure, Snowflake, Databricks and dbt, and we start from what you have licences for."],["What happens to our data?","It stays in your own cloud account. We work inside your tenant with the access you grant, and hand that access back at the end."],["When is AI the wrong answer?","When the process underneath is unclear, or nobody will change what they do because of the output. We say so early."]]
},
"technology": {
  title: "Technology and cloud consulting", start: "Architecture review", leave: "A ranked fix list with effort for each item",
  meta: "Cloud architecture, migration, DevOps and cost reviews on Azure, AWS and Google Cloud, by engineers who run production data platforms.",
  steps: [["Map","We list what you run, who owns it and what it costs."],["Test","We check security, resilience, release process and monitoring against how you use the platform."],["Rank","We order the findings by risk and by money, not by category."],["Agree","We walk through the list with your team and settle who fixes what."]],
  faq: [["Which clouds do you cover?","Azure most often, with AWS and Google Cloud as well."],["Will you make changes in our production environment?","Only through your change process, with a tested way back. During a review we only need read access."],["Can our team take over afterwards?","That is the aim. Everything we build is in version control as code, with a runbook, and your engineers work alongside ours from the start."],["We only want a second opinion on a migration plan. Is that possible?","Yes. An independent review is a complete piece of work in its own right."]]
},
"talent": {
  title: "Data and technology recruitment", start: "Role brief", leave: "A shortlist screened by practitioners",
  meta: "Recruitment for data engineers, data scientists, AI, cloud and security specialists, contract or permanent, screened by people who do the work.",
  steps: [["Brief","We settle what the person must deliver in their first six months, then write the role around it."],["Search","We approach people directly as well as through our associate network."],["Screen","A practitioner runs a technical conversation based on your real problem."],["Settle in","We stay in touch with both sides through offer, start date and the first months."]],
  faq: [["Contract or permanent?","Both. We will tell you which we think fits the work, including when the answer is a short contract rather than a hire."],["Can you only assess candidates we already have?","Yes. We can run the technical screen and write up what we found for your own shortlist."],["Do you recruit outside data?","We keep to data, AI, cloud, security and BI roles, because those are the ones we can judge properly."],["How do you charge?","We agree terms in writing before any search starts. Tell us about the role and we will send them."]]
},
"advisory": {
  title: "Business and finance advisory", start: "Close and reporting review", leave: "A shorter close calendar and an agreed KPI set",
  meta: "Finance transformation, faster month-end close, KPI design, process automation and financial modelling, led by experienced finance leaders.",
  steps: [["Walk the close","We sit with the team through a real month end and record every task, wait and re-key."],["Find the waits","Most of the time goes on waiting for others. We show where."],["Cut the measures","We work with leadership to keep the KPIs that change decisions and drop the rest."],["Automate last","Once the process is right, we automate the steps that are left."]],
  faq: [["Do we need new finance software?","Often not. We look at the calendar, the hand-offs and the data first, because new software on a poor process only moves the problem."],["Can you help before an audit, investment or sale?","Yes. We build and review financial models and valuations, and get management information into a state that stands up to questions."],["Who does the work?","Qualified accountants with controllership and Big Four backgrounds, with our data engineers for the automation."],["Do you replace our auditors or tax advisers?","No. We work alongside them. Statutory audit stays with your auditors."]]
}};

exports.finder = [
 ["Our teams quote different figures for the same thing","Each report carries its own copy of the logic. Sales counts orders, finance counts recognised revenue, and both are right.","Pick the ten measures people argue about, agree each one in plain English, and build them once in a shared model.","data-ai",["Why your teams quote different numbers","/insights/semantic-model/"]],
 ["Month-end takes too long","The slow part is usually waiting: for a file, an approval or an intercompany balance someone else owns.","Record one real close task by task, remove the waits, then automate what is left.","advisory",["Fix the calendar before the software","/insights/faster-close/"]],
 ["We want to use AI but don’t know where","Ideas are easy to collect. The hard part is finding one where the data exists and somebody will act on the answer.","Score each idea on value, data and ownership, then take one into daily use before starting the next.","data-ai",["Before you build an AI assistant","/insights/ai-assistant-checks/"]],
 ["Our cloud bill keeps rising","Resources without an owner stay switched on. Nobody sees the cost next to the thing that causes it.","Give every resource an owner, shut down what is idle, and review the bill monthly with the engineers who can change it.","technology",["Read your cloud bill as a design document","/insights/cloud-bill/"]],
 ["We can’t find good data people","The brief lists tools instead of outcomes, so the CVs match the words and not the work.","Write down what the person must deliver in six months, then screen on that with someone who has done it.","talent",["Build a role brief","/tools/role-brief/"]],
 ["We only find out when equipment fails","The sensor readings are there, but they are not turned into a list anyone can act on this week.","Land the readings reliably on one site, rank the assets by risk and put the list into the daily meeting.","data-ai",["Predictive maintenance on a budget","/insights/predictive-maintenance/"]],
 ["We’re not sure how bad our data is","Few organisations know. The honest answer sits with the people who prepare the reports.","Take the seven-question maturity check, then look hardest at your lowest score.","data-ai",["Take the maturity check","/tools/data-maturity/"]]
];

exports.approach = [
 ["Discovery call","30 minutes, free","You describe the decision or problem. We ask questions and tell you whether we can help.","A short written summary, whether or not you go further."],
 ["Scope","Before you commit","We agree deliverables, milestones, who will do the work and what we need from you.","A written proposal with a price."],
 ["Delivery","Two-week cycles","We build in your environment with your people. Every cycle ends with something working that you can try.","A demonstration, a decision log and an updated plan every two weeks."],
 ["Handover","From the first cycle","Your team works with us throughout, so there is no big reveal at the end.","Documentation, training sessions and all code in your own repository."]
];
exports.needs = [["A sponsor","Someone who owns the decision and can settle disagreements about definitions."],["Access","Read access to the source systems, arranged before the first cycle starts."],["Two hours a week","From the people who use the reports now. They know where the problems are."],["Honest numbers","The current state, however untidy, so we can measure what changes."]];

exports.trackRecord = [
 ["£2.4m","in R&D tax incentives secured with an AI-driven model","Enoch Marfo, at Molecular Devices"],
 ["20%","less downtime from smart-water analytics","Samuel Yeboah Marfo, at Grundfos"],
 ["1.1m+","transactions behind an explainable credit-risk platform","Philemon Forson"],
 ["2,500+","weekly users on a relaunched jobs platform, within 30 days","Emmanuel Peter Amexo"]
];

exports.articles = [
{ id: "ai-assistant-checks", tag: "Data & AI", read: "6 min",
  title: "Before you build an AI assistant on your own documents",
  dek: "A demo takes an afternoon. These are the checks that decide whether anyone still uses it in six months.",
  body: [
"The idea is appealing: point a language model at your policies, contracts and manuals, and let people ask questions in plain English. The usual method is retrieval-augmented generation. The system finds the most relevant passages in your documents, hands them to the model, and asks it to answer from those passages.",
"A first version is quick to build and often impressive. Then someone asks about a policy that was replaced last year, gets the old answer with complete confidence, and stops using it. The model is rarely the weak point. The documents and the questions are.",
"## Start with fifty real questions",
"Before choosing any technology, collect fifty questions that people have actually asked, from the service desk, the HR inbox or the shop floor. Write the correct answer to each, and note which document it comes from. This list is your specification and your test. If you cannot find fifty questions, the assistant may not have an audience.",
"## Check the documents, not just the model",
"- Is there one current version of each policy, or five copies in different folders?",
"- Do scanned files contain real text, or only pictures of text?",
"- Do the key facts sit in tables and diagrams that a simple text search will miss?",
"- Does anyone own each document and retire it when it is out of date?",
"Removing outdated files usually improves answers more than switching to a larger model.",
"## Carry permissions through",
"If a person cannot open a document, the assistant must not quote it to them. That rule has to apply when passages are retrieved, for that specific user. An instruction in the prompt asking the model to be discreet is not a control.",
"## Make it show its sources",
"Every answer should link to the passage it came from, so people can check it in a few seconds. When the documents do not contain an answer, the assistant should say so and name who to ask. Test this deliberately: include questions with no answer in your fifty.",
"## Decide what happens when it is wrong",
"It will be wrong sometimes. For a question about meeting-room bookings, that is an annoyance. For medical, legal or safety questions, it may be unacceptable without a person checking. Sort your uses by the cost of a mistake, and begin with those where a mistake is cheap.",
"## Measure use, not applause",
"Track how many people come back in week four, how often they open the source, and which questions get no answer. That last list tells you which document to write next.",
"If you have the fifty questions and a tidy set of documents, you are ready for a pilot. If you have neither, start there. It costs little and you will need both anyway."
]},
{ id: "faster-close", tag: "Finance", read: "5 min",
  title: "Faster month-end close: fix the calendar before the software",
  dek: "Most of a slow close is waiting. You can see it by writing down one month end, task by task.",
  body: [
"When a close takes two or three weeks, the first suggestion is often a new system. Sometimes that is right. More often the team already has the tools, and the days disappear between tasks rather than during them.",
"## Record one real close",
"Choose the next month end and log every task: who did it, when they could have started, when they did start, and when it finished. The gap between could and did is the waiting. Finance teams are often surprised by how much of the calendar it fills.",
"## Look for four kinds of delay",
"- A late input: a file, a stock count or a supplier statement from outside finance",
"- A queue: five tasks that all need the same person",
"- A loop: work sent back because the first version was incomplete",
"- A re-key: the same figure typed from one system into another",
"Each needs a different remedy. A late input needs an agreed cut-off and an estimate to use when it is missed. A queue needs a second trained person. A loop needs a checklist. Only the re-key clearly needs software.",
"## Move work out of the close",
"Many tasks sit in month end out of habit. Bank reconciliations can be done weekly. Recurring journals can be prepared in advance. Intercompany balances can be matched mid-month, while there is still time to ask the other entity a question. Every task moved is one fewer competing for the first few days.",
"## Agree how accurate is accurate enough",
"Teams chase small differences because nobody has told them to stop. Set a materiality threshold with the finance director, and post anything under it to a review list for later. Accruals based on a documented estimate are normal practice, provided you check afterwards how close they were.",
"## Then automate",
"With the calendar settled, automation has a clear target: consolidation, matching, and the refresh of the board pack. Because the process is stable, what you automate will still be right next quarter.",
"## A sensible first goal",
"Aim to take two days off the next close, not to halve it at once. Publish the calendar, review it for fifteen minutes after each month end, and take out one more wait each time."
]},
{ id: "cloud-bill", tag: "Technology", read: "5 min",
  title: "Read your cloud bill as a design document",
  dek: "The bill records every architectural decision you have made, including the ones nobody remembers making.",
  body: [
"A rising cloud bill is usually treated as a purchasing problem. Someone negotiates a discount, the line dips, and a few months later it is climbing again. Discounts help, but they lower the price of what you run without asking whether you should be running it.",
"The bill is more useful as a description of your system. Read it line by line with an engineer and it will show you how the platform really works.",
"## First, find the owners",
"Tag every resource with a team, a service and an environment. Anything nobody claims goes on a list, gets switched off on an announced date, and is deleted later if nobody notices. This step alone tends to turn up forgotten test systems and unattached disks.",
"## Turn off what sleeps",
"Development and test environments are typically used during working hours and paid for all week. A working week of fifty hours is less than a third of the 168 you are billed for. A schedule that shuts them down overnight and at weekends is among the simplest savings available.",
"## Match size to use",
"Machines are often sized for a peak that was guessed at launch. Look at a month of real processor and memory use, then step down a size at a time. Where demand swings, let the platform scale instead of buying for the maximum.",
"## Question the data",
"- How long do you keep logs, and has anyone read the ones older than 90 days?",
"- Are old backups and snapshots ever removed?",
"- Is data being moved between regions, or out of the cloud, when it could stay put?",
"- Do pipelines reload everything when only a small part has changed?",
"The last one matters most on analytics platforms. A pipeline that rebuilds a full history every hour can cost far more than one that loads only what is new.",
"## Commit last",
"Reserved capacity and savings plans give good discounts in return for a commitment. Make that commitment after you have tidied up, or you will lock in the waste.",
"## Keep it down",
"Show each team its own cost every month beside a measure it cares about, such as cost per order or per customer. When engineers can see the figure and have the freedom to change it, the bill tends to look after itself."
]}
];
