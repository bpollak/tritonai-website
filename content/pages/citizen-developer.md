---
title: Plan Your First Project
path: /developer-apis/citizen-developer.html
description: Try guided TritonAI Harness exercises with skills and connected tools, then plan a first project you can check and support.
eyebrow: Build with TritonAI
lastReviewed: 2026-12-10
audiences: [staff, faculty, researchers, developers, leaders]
owner: TritonAI
source: "TritonAI public build, trust, and service ownership guidance and Harness stable permission mode documentation"
canonicalUrl: /developer-apis/citizen-developer.html
relatedSlides: [Citizen Developer Ecosystem, Reusable Skills and MCP, platform-architecture]
landingHub: true
bannerImage: /_images/hero-abstract/build.webp
bannerPosition: center
bannerMode: abstract
---

<section class="hub-section hub-section-intro build-welcome" aria-labelledby="citizen-intro-heading">
<h2 id="citizen-intro-heading">Plan your first task</h2>
<p id="first-project-heading">Start with a recurring task that has a clear result. Use sample files and compare the draft with the sources before sharing it.</p>
<div class="build-actions"><a class="btn btn-primary" href="#practice-meeting">Try a meeting brief</a><a class="btn btn-default" href="/developer-apis/start.html">Set up Harness</a></div>

<div class="row hub-principle-grid">
<div class="col-sm-6 col-md-4"><article><span class="glyphicon glyphicon-repeat" aria-hidden="true"></span><h3>Need</h3><p>Who is doing the work, what keeps slowing them down, and how often does it come up?</p></article></div>
<div class="col-sm-6 col-md-4"><article><span class="glyphicon glyphicon-user" aria-hidden="true"></span><h3>Owner</h3><p>Who decides what good looks like, and who decides whether to keep, change, support, or retire the build?</p></article></div>
<div class="col-sm-6 col-md-4"><article><span class="glyphicon glyphicon-lock" aria-hidden="true"></span><h3>Data</h3><p>What information may the workflow read, create, or change, and what must it leave alone?</p></article></div>
<div class="col-sm-6 col-md-4"><article><span class="glyphicon glyphicon-eye-open" aria-hidden="true"></span><h3>Review</h3><p>Where must a person check the result before it changes a record, reaches another person, or informs a decision?</p></article></div>
<div class="col-sm-6 col-md-4"><article><span class="glyphicon glyphicon-ok-circle" aria-hidden="true"></span><h3>Outcome</h3><p>What does a correct result look like, and what evidence would show that the build helped?</p></article></div>
<div class="col-sm-6 col-md-4"><article><span class="glyphicon glyphicon-backward" aria-hidden="true"></span><h3>Fallback</h3><p>Can you stop the workflow and return to the current process without losing access or data?</p></article></div>
</div>
<aside class="hub-note-card"><strong>Check what already exists</strong><span>Before building, check whether an approved campus service already meets the need. A team whose whole job is supporting a campus product has far more capacity to keep it working than you do with a build that is one more thing on your list. Build the missing piece when the benefit is worth owning and maintaining it.</span></aside>
<figure class="build-architecture" aria-describedby="citizen-decision-caption">
<p class="build-architecture-label">Answer three questions before choosing a tool</p>
<ol class="build-architecture-flow">
<li><span>01</span><div><strong>How the work changes</strong><small>Will software repeat, improve, or replace the current steps?</small></div></li>
<li><span>02</span><div><strong>Who depends on it</strong><small>Who will use it, and what happens if it fails?</small></div></li>
<li><span>03</span><div><strong>Where to build it</strong><small>Choose the TritonAI path that fits the work.</small></div></li>
</ol>
<figcaption class="sr-only" id="citizen-decision-caption">Decide these three things before you build: how the work changes, who depends on the result, and which TritonAI path fits.</figcaption>
</figure>

</section>

<section class="hub-section hub-section-cool hub-full-bleed" id="harness-practice" aria-labelledby="harness-practice-heading">

<div class="container">
<h2 id="harness-practice-heading">Practice with sample files</h2>

<article class="harness-worked-example" id="practice-meeting" aria-labelledby="practice-meeting-heading">
<h3 id="practice-meeting-heading">Prepare a department meeting brief</h3>

<p>Save the two fictional notes below as separate text files in an empty project folder. Open the folder in TritonAI Harness and select <strong>Supervised</strong>. This exercise needs no connected accounts.</p>
<ul>
<li><strong>Agenda.txt</strong>. Friday workshop. Decide on a room and review the draft schedule.</li>
<li><strong>Notes.txt</strong>. The team approved the draft schedule. Jordan will check room availability on Thursday.</li>
</ul>
<blockquote><p>Use only Agenda.txt and Notes.txt. Draft a brief with decisions, open questions and action items. Cite the file for each point and flag missing information.</p></blockquote>
<p><strong>Check your brief.</strong> The schedule was approved. Jordan will check availability on Thursday. The room is still undecided. Verify each statement in the original notes.</p>

<h4>Adapt the brief to an approved calendar and inbox</h4>
<p>With Microsoft 365 connected, try “Find tomorrow’s department meeting in Outlook. Confirm the date and time, then use the last two weeks of related messages to draft a one-page agenda. Cite each message and separate proposals from decisions.”</p>
<p>Check the event and cited messages before sharing the brief.</p>
</article>

<h3>Connect your workspace</h3>
<ol>
<li><strong>Open the Harness and a project folder.</strong> If you are starting from scratch, follow <a href="/developer-apis/start.html">access and setup</a> to get a Gateway key and install the Harness. Use a folder where you can keep the draft and its supporting files.</li>
<li><strong>Choose Supervised.</strong> Before sending your first request, select <strong>Supervised</strong> in the message composer. Harness starts with Auto when there’s no saved override or remembered choice. Supervised allows safe reads and pauses file changes and write tools for approval; command handling depends on the provider.</li>
<li><strong>Connect the sources for your task.</strong> In Harness Settings, enable Microsoft 365 or Google Workspace and sign in with your campus account. Outlook mail and calendar reads are default Microsoft 365 capabilities. Google Drive, Docs, and Sheets access is read-only. The available tools also depend on your account permissions and enabled plugin capabilities.</li>
<li><strong>Name the result you want.</strong> Tell the Harness the topic, relevant dates, and output format. Ask it to identify the sources it used and any information it could not read. If a connection is unavailable, you can work from files you are approved to save in your project folder.</li>
</ol>
<p>Plugins connect the Harness to your information. Skills guide how it carries out a task. For the onboarding exercise, an installed, enabled accessibility skill can guide the draft review. You can also <a href="#skill-practice">practice tasks with skills</a> below or explore the <a href="/skills/index.html">Skills Library</a>.</p>

<div class="exercise-grid">
<article class="harness-worked-example" id="practice-feedback" aria-labelledby="practice-feedback-heading">
<h3 id="practice-feedback-heading">Summarize workshop feedback</h3>
<p>“Find the latest workshop feedback sheet in Google Drive. Confirm the tab, chart the ratings and summarize themes without names.”</p>
<p><strong>Review.</strong> Check counts and missing answers against the source. Save the summary locally and leave the sheet unchanged.</p>
</article>

<article class="harness-worked-example" id="practice-onboarding" aria-labelledby="practice-onboarding-heading">
<h3 id="practice-onboarding-heading">Create an onboarding guide</h3>
<p>“Find approved department guides in Drive. Draft a first-week checklist with links to access instructions. Review headings, links and reading order.”</p>
<p><strong>Review.</strong> Verify each step with the department and check accessibility before sharing.</p>
</article>

<article class="harness-worked-example" id="practice-discovery" aria-labelledby="practice-discovery-heading">
<h3 id="practice-discovery-heading">Find information across connected sources</h3>
<p>“Search Outlook and Google Drive for department software request instructions. List likely matches with dates, owners and links.”</p>
<p><strong>Review.</strong> Open the originals. Confirm which instructions are approved. Narrow the dates or search terms if needed.</p>
</article>
</div>

<h3>Reuse a prompt</h3>
<p>Once you have checked a result, ask the Harness to save the instructions in your project folder with the meeting name, dates, or source files marked as details to change next time. Include the output format and review steps. You can rerun the task yourself, or use the <a href="#first-project-heading">project-planning questions</a> below when you want to turn it into a recurring team workflow.</p>
<p class="hub-section-action"><a class="btn btn-default" href="/developer-apis/harness.html#harness-example-heading">Back to the Harness examples</a></p>
</div>
</section>

<!-- AGENT_SECTION: harness-training -->
<section class="hub-section hub-section-cool" id="harness-training" aria-labelledby="harness-training-heading">
<div class="row hub-split hub-split-align-center"><div class="col-md-8 hub-split-copy"><p class="home-kicker">Self-paced training</p><h2 id="harness-training-heading">Learn to use TritonAI Harness</h2><p>Start with Essentials, then try a task with the fictional practice files. Narrated chapters, captions, a transcript, and knowledge checks help you learn the workspace and check your results.</p></div><div class="col-md-4 hub-subscribe-action"><p><a class="btn btn-primary" href="/training/harness/">Start TritonAI Harness training</a></p><p><a href="/developer-apis/start.html">Need the Harness? Download and set up</a></p></div></div>
</section>
<!-- END_AGENT_SECTION -->

<section class="hub-section hub-section-sand hub-full-bleed" id="skill-practice" aria-labelledby="starter-heading">
<div class="container"><div class="hub-heading"><p class="home-kicker">Practice with skills</p><h2 id="starter-heading">Try a skill on a campus task</h2><p>Choose an exercise below and work through it in your Harness project folder. Each one connects a skill to a result you can inspect. Use the sample details provided or substitute your own approved material.</p></div>
<p><strong>Before you begin:</strong> Choose <strong>Supervised</strong> in the message composer and check that the relevant skills are installed and enabled in your workspace. The Harness can select them from your request and conversation context; you usually do not need to name them. If it misses the intended skill, ask which skill it used or name the one linked in the exercise.</p>

<div class="exercise-grid">
<article class="harness-worked-example" id="practice-accessibility" aria-labelledby="practice-accessibility-heading">
<h3 id="practice-accessibility-heading">Improve a workshop handout</h3>
<p><a href="/skills/index.html#skill-ucsd-accessibility-compliance">Check content for accessibility</a></p>
<p>“Check this workshop handout for unclear links, headings and missing image descriptions. Draft a revised copy and list what changed.”</p>
<p><strong>Review.</strong> Verify image descriptions, facts and reading order. The draft still needs human review.</p>
</article>

<article class="harness-worked-example" id="practice-data-handling" aria-labelledby="practice-data-handling-heading">
<h3 id="practice-data-handling-heading">Review a signup form before collecting data</h3>
<p><a href="/skills/index.html#skill-ucsd-data-classification">Understand how to handle your data</a></p>
<p>“Review these field names for a workshop form. Which need extra care? Draft a checklist for the data owner.”</p>
<p><strong>Review.</strong> Use field names only, such as name, campus email or accommodations. Confirm classification, approved collection and retention with the owner.</p>
</article>

<article class="harness-worked-example" id="practice-project-memory" aria-labelledby="practice-project-memory-heading">
<h3 id="practice-project-memory-heading">Save and find project decisions</h3>
<p><a href="/skills/index.html#skill-ucsd-memory-create">Set up project memory</a> · <a href="/skills/index.html#skill-ucsd-memory">Find and reuse saved project notes</a></p>
<p>“Check for an existing project memory folder. Save a sample decision that registration closes one week before the workshop.”</p>
<p><strong>Review.</strong> In a new chat with the same folder, ask when registration closes. Compare the cited note with the original decision.</p>
</article>

<article class="harness-worked-example" id="practice-harness-setup" aria-labelledby="practice-harness-setup-heading">
<h3 id="practice-harness-setup-heading">Understand your Harness setup</h3>
<p><a href="/skills/index.html#skill-tritonai-harness-config">Understand your Harness setup</a></p>
<p>“Which model and skills are active? Distinguish what you can see in this session from saved defaults. Explain how to enable any missing skill.”</p>
<p><strong>Review.</strong> Compare the answer with Harness Settings. Flag anything the agent could not inspect.</p>
</article>

<article class="harness-worked-example" id="practice-support-feedback" aria-labelledby="practice-support-feedback-heading">
<h3 id="practice-support-feedback-heading">Draft a useful problem report</h3>
<p><a href="/skills/index.html#skill-tritonai-feedback">Report a problem or suggest an improvement</a></p>
<p>“Draft a problem report about a missing meeting brief. Include expected and actual results and steps to reproduce it. Leave gaps for unknown facts.”</p>
<p><strong>Review.</strong> Review the unsent draft and remove sensitive details before deciding whether to share it.</p>
</article>

<article class="harness-worked-example" id="practice-code-review" aria-labelledby="practice-code-review-heading">
<h3 id="practice-code-review-heading">Check a spreadsheet-cleanup script</h3>
<p><a href="/skills/index.html#skill-tritonai-autoreview">Review code changes</a></p>
<p>“Test my spreadsheet cleanup script with missing columns and blank cells. Show the input, expected outcome and actual result. Propose a small fix.”</p>
<p><strong>Review.</strong> Use sample data. Approve any change before applying it, rerun the tests and compare with a manual check.</p>
</article>
</div>

<p class="hub-section-action"><a class="btn btn-default" href="/skills/index.html">Explore the Skills Library</a> <a class="btn btn-default" href="#harness-practice">Try exercises with connected tools</a></p>
</div>
</section>

<section class="hub-section build-references" aria-labelledby="delivery-heading">
<h2 id="delivery-heading">Plan for wider use</h2>
<p>Identify who checks the output and who will support the work. Before inviting others, review <a href="/developer-apis/index.html#service-ladder">hosting and support requirements</a>.</p>

<aside class="hub-note-card citizen-note-card"><strong>Software for a fixed period needs an exit plan</strong><span>Some builds only need to exist for one event or quarter. When you start, write down when it ends, who owns it, what happens to its data, and how it will be retired.</span></aside>

<section class="project-choices" aria-labelledby="patterns-heading">
<h3 id="patterns-heading">How the work changes</h3>
<div class="table-responsive workflow-table-wrap">
<table class="table table-striped workflow-table">
<caption class="sr-only">Three ways the work can change, with an example of each</caption>
<thead><tr><th scope="col">Change</th><th scope="col">Source</th><th scope="col">Task</th><th scope="col">Check</th></tr></thead>
<tbody>
<tr><th scope="row">Automate</th><td>Monthly export</td><td>Clean the sheet</td><td>Check edits</td></tr>
<tr><th scope="row">Improve</th><td>Weekly slides</td><td>Build a status page</td><td>Verify dates</td></tr>
<tr><th scope="row">Explore</th><td>Public sites</td><td>Detect changes</td><td>Review alerts</td></tr>
</tbody>
</table>
</div>
</section>
<section aria-labelledby="opportunities-heading">
<h3 id="opportunities-heading">Other project ideas</h3>
<p>Turn a presentation into a walkthrough or draft a brief from approved sources. Reconcile two exports, fill a template from PDFs or flag incomplete requests. For administrative work, start with a deadline checklist.</p>
</section>

<section class="hub-section hub-section-sand hub-full-bleed" aria-labelledby="campus-path-heading">
<div class="container"><div class="hub-heading"><p class="home-kicker">TritonAI ecosystem</p><h2 id="campus-path-heading">Choose a tool</h2><p>Start with the simplest supported option that meets the need. You can move a workflow to a different path later as its audience, data, or support needs change.</p></div>
<div class="build-tool-grid">
<article class="build-tool-preferred"><span class="glyphicon glyphicon-console" aria-hidden="true"></span><p class="build-tool-label">Interactive agent work</p><h3><a href="/developer-apis/harness.html">TritonAI Harness</a></h3><p>Use approved tools and files to draft a result you can check.</p></article>
<article><span class="glyphicon glyphicon-random" aria-hidden="true"></span><p class="build-tool-label">Repeatable workflow</p><h3>n8n</h3><p>Run known steps on a schedule or in response to a file or request.</p></article>
<article><span class="glyphicon glyphicon-transfer" aria-hidden="true"></span><p class="build-tool-label">Application or shared capability</p><h3>APIs and skills</h3><p>Connect your application to the Gateway or share reusable instructions as a skill.</p></article>
</div>
<p class="hub-section-action"><a class="btn btn-primary" href="/developer-apis/harness.html">Get TritonAI Harness</a> <a class="btn btn-default" href="/developer-apis/harness-release-notes.html">Harness release notes</a> <a class="btn btn-default" href="/developer-apis/index.html">Compare build paths</a> <a class="btn btn-default" href="/skills/index.html">Browse the Skills Library</a></p>
</div>
</section>

<section class="hub-section" id="campus-example" aria-labelledby="campus-example-heading">
<div class="row hub-split hub-split-align-center"><div class="col-md-7 hub-split-copy"><p class="home-kicker">A campus example</p><h2 id="campus-example-heading">Passport Visitor Management</h2><p>Passport Services needed a waiting-room tool that matched its check-in process at two locations. The department's technology team built a public check-in flow, a staff dashboard for each location, and operational reporting, and published the source code. Staff still manage the queue and make every service decision.</p><p>It follows the pattern on this page: a recurring need, a named owner, a bounded set of data, a person reviewing each step, and a result the team can measure.</p><p class="hub-section-action"><a class="btn btn-primary" href="/use-cases/passport-app.html">Read the use case</a> <a class="btn btn-default" href="/use-cases/index.html">See all use cases</a></p></div><div class="col-md-5 hub-split-media"><aside class="shared-compute-mini" aria-labelledby="campus-example-facts-heading"><p id="campus-example-facts-heading">What made it work</p><ol><li><span class="glyphicon glyphicon-user" aria-hidden="true"></span><div><strong>A department owner</strong><small>Passport Services and its technology team own the service and its support.</small></div></li><li><span class="glyphicon glyphicon-eye-open" aria-hidden="true"></span><div><strong>People in the loop</strong><small>Readiness questions flag missing materials, and staff decide what happens next.</small></div></li><li><span class="glyphicon glyphicon-stats" aria-hidden="true"></span><div><strong>A measurable result</strong><small>Check-in completion, wait-time visibility, and queue accuracy.</small></div></li></ol></aside></div></div>
</section>

</section>

<section class="hub-section hub-section-dark hub-full-bleed" aria-labelledby="training-heading">
<div class="container"><div class="row hub-split hub-split-align-center"><div class="col-md-7 hub-split-copy"><p class="home-kicker">Training conversation</p><h2 id="training-heading">Describe the task in one page</h2><p>Bring a short problem statement to a citizen-developer session or the AI Use-Case Meeting. Cover the need, the owner, the data, the review point, and the outcome you expect. That is enough to choose a pattern and test a first version.</p><p><a class="btn btn-primary" href="/use-cases/ai-use-case-meeting.html">Join a use-case meeting</a></p></div><div class="col-md-5"><div class="hub-quote-card citizen-training-card"><span class="glyphicon glyphicon-check" aria-hidden="true"></span><h3>Ready for a first experiment?</h3><p>Until you build something, it is hard to see which parts of your work have software-shaped solutions. Take the idea that seemed most interesting on this page and find out what it would take to build. Maybe it amounts to nothing and you abandon it. Either way you will know your work better than you did before.</p><p>Start with one small task and data you are approved to use, and keep the current process running while you test.</p><p><a class="btn btn-primary" href="/developer-apis/start.html">Review access and setup</a></p></div></div></div></div>
</section>

<section class="hub-section" data-harness-current-guidance-section aria-labelledby="harness-current-citizen">
<div class="hub-heading"><h2 id="harness-current-citizen">Build with the current stable release</h2>
<p>TritonAI Harness <strong data-harness-version></strong>.</p></div>
<p class="hub-section-action"><a class="btn btn-default" data-harness-release>Read the release notes</a></p>
<ul data-harness-guidance="citizen"></ul>
</section>
