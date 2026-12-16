---
title: Build with TritonAI
path: /developer-apis/index.html
description: Start with TritonAI Harness for everyday work on your computer, then connect an application or workflow through the TritonAI Gateway.
eyebrow: TritonAI Harness and Gateway
lastReviewed: 2026-12-16
audiences: [developers, researchers, staff, leaders, students]
source: TritonAI developer documentation, API access intake and funding guidance, UC Protection Level Classification, TritonAI strategy presentation, ITS-TritonAI n8n service documentation, TritonAI Harness stable documentation, the public Model Hub reviewed October 2, 2026, RAIN student Gateway intake confirmed November 19, 2026, and aggregate Harness activity from Plausible
canonicalUrl: /developer-apis/index.html
relatedSlides: [tritonai-developer-api-program, tritongpt-secure-scalable-ai-platform, campus-app-hosting-intake, cabinet-people-10-domain-expert, harness-memory-architecture]
landingHub: true
bannerImage: /_images/hero-abstract/build.webp
bannerPosition: center
bannerMode: abstract
---

<section class="hub-section hub-section-intro build-welcome illustrated-intro" aria-labelledby="build-intro-heading">
<div class="intro-copy">
<p class="home-kicker">Start here · No coding needed</p>
<h2 id="build-intro-heading">Start with TritonAI Harness</h2>
<p>TritonAI Harness is a desktop app for everyday work. Open a folder on your computer, describe the task in plain language, and Harness drafts the result with campus-approved AI models. You review each change before you keep it.</p>
<p>To use it, you need a Gateway key. The key is your personal access to the campus models.</p>
<div class="build-actions">
<a class="btn btn-primary" href="/developer-apis/start.html#request-access">Get a Gateway key</a>
<a class="btn btn-default" href="/developer-apis/start.html#harness">Install TritonAI Harness</a>
</div>
<p class="build-note">Harness is approved for UC information up to Protection Level 3 (P3) within approved campus setups. P4 data needs specific approval. <a href="/about/trust-architecture.html#protection-levels">Check data requirements</a>.</p>
<nav class="build-links" aria-label="Harness shortcuts">
<a href="#what-it-costs">Costs</a>
<a href="/training-resources/events.html">Live sessions</a>
<a href="/developer-apis/start.html#student-access">Student access through RAIN</a>
<a href="#api-gateway">Building an application?</a>
</nav>
</div>
<figure class="panel panel-primary process-panel" aria-labelledby="build-flow-title">
<figcaption class="panel-heading" id="build-flow-title">Get started in three steps</figcaption>
<ol class="list-group process-steps">
<li class="list-group-item"><span class="process-step-icon"><span class="glyphicon glyphicon-envelope" aria-hidden="true"></span></span><div class="process-step-copy"><strong>Request a Gateway key</strong><span>Fill out the access form. Requests that use UC-hosted models are approved automatically, and your key arrives by email.</span></div></li>
<li class="list-group-item"><span class="process-step-icon"><span class="glyphicon glyphicon-download-alt" aria-hidden="true"></span></span><div class="process-step-copy"><strong>Install Harness</strong><span>Run the installer on a Mac with Apple silicon or a Windows computer. Paste your key when it asks.</span></div></li>
<li class="list-group-item"><span class="process-step-icon"><span class="glyphicon glyphicon-ok" aria-hidden="true"></span></span><div class="process-step-copy"><strong>Try a first task</strong><span>Follow the Essentials lesson, about 8 minutes, with fictional practice files.</span></div></li>
</ol>
</figure>
</section>
<section class="hub-section hub-section-cool" id="builder-entry-points" aria-labelledby="builder-routes-heading">
<h2 id="builder-routes-heading">Choose a path</h2>
<p>Most people start in Harness. Developers and teams with a repeating process have two more paths.</p>
<div class="row build-paths">
<div class="col-md-4"><article class="panel panel-default build-path-card builder-track-card"><div class="panel-body"><span class="build-path-icon"><span class="glyphicon glyphicon-folder-open" aria-hidden="true"></span></span><h3>Work in Harness</h3><p>Try example tasks and see the plugins, skills and training.</p></div><div class="panel-footer"><a href="/developer-apis/harness.html">Explore TritonAI Harness<span class="glyphicon glyphicon-chevron-right" aria-hidden="true"></span></a></div></article></div>
<div class="col-md-4"><article class="panel panel-default build-path-card builder-track-card"><div class="panel-body"><span class="build-path-icon"><span class="glyphicon glyphicon-console" aria-hidden="true"></span></span><h3>Connect an application</h3><p>For developers. Call an approved model from your code or another client.</p></div><div class="panel-footer"><a href="/developer-apis/start.html#other-clients">See API setup<span class="glyphicon glyphicon-chevron-right" aria-hidden="true"></span></a></div></article></div>
<div class="col-md-4"><article class="panel panel-default build-path-card builder-track-card"><div class="panel-body"><span class="build-path-icon"><span class="glyphicon glyphicon-transfer" aria-hidden="true"></span></span><h3>Automate a process</h3><p>Schedule a report in n8n. Request separate access for the workflow.</p></div><div class="panel-footer"><a href="/developer-apis/start.html#n8n">Request n8n access<span class="glyphicon glyphicon-chevron-right" aria-hidden="true"></span></a></div></article></div>
</div>
<nav class="build-links" aria-label="Getting started">
<a href="/developer-apis/start.html">Setup guide</a>
<a href="/training/harness/">Harness training</a>
<a href="/developer-apis/harness-release-notes.html">Release notes</a>
<a href="/developer-apis/dsmlp-datahub.html">Course computing</a>
<a href="#built-on-tritonai">Campus examples</a>
<a href="#gateway-usage">Gateway usage</a>
<a href="#harness-usage">Harness usage</a>
<a href="#service-ladder">Hosting</a>
</nav>
</section>

<section class="hub-section" id="what-it-costs" aria-labelledby="what-it-costs-heading">

<h2 id="what-it-costs-heading">Costs and funding</h2>
<p>Recharge is the campus term for internal billing to a department chartstring. Your approval specifies the charges.</p>

<div class="row hub-number-grid hub-number-grid-light">
<div class="col-sm-6 col-md-3"><article><span>01</span><h3>Campus work</h3><p>UC-hosted models carry no recharge for campus administrative work. Monthly caps apply.</p></article></div>
<div class="col-sm-6 col-md-3"><article><span>02</span><h3>Cloud models</h3><p>Billed to a departmental chartstring from the first token at the rate published in the Model Hub. The request names a budget owner and a spend limit.</p></article></div>
<div class="col-sm-6 col-md-3"><article><span>03</span><h3>Grant research</h3><p>UC-hosted and cloud use are charged to the grant or approved project chartstring.</p></article></div>
<div class="col-sm-6 col-md-3"><article><span>04</span><h3>Other campuses</h3><p>Other UC campuses connect through an intercampus recharge agreement arranged with the TritonAI team.</p></article></div>
</div>

<p><a href="/developer-apis/faq.html#funding">Funding and eligibility questions</a></p>

<!-- AGENT_SECTION: student-gateway-access -->
<p><strong>Student projects:</strong> Request access to campus-hosted models through <a href="https://rain.ucsd.edu/">RAIN (Real World AI Network)</a>. Apply in its Raindrop portal; RAIN reviews your project and issues a Gateway key after approval. <a href="/developer-apis/start.html#student-access">Follow the student access process</a>.</p>
<!-- END_AGENT_SECTION -->

</section>

<section class="hub-section hub-section-sand hub-full-bleed api-gateway-section" id="api-gateway" aria-labelledby="api-gateway-heading">
<div class="container">

<p class="home-kicker">For developers and technical teams</p>
<h2 id="api-gateway-heading">TritonAI Gateway</h2>
<p>The Gateway is the service behind Harness. It routes each request to a model approved for your project. If you are building your own application, you connect to the Gateway directly. Use only data covered by your approval. Standard access excludes P4.</p>
<nav class="build-links" aria-label="Connect to the Gateway">
<a href="/developer-apis/start.html#other-clients">Connect with your key</a>
<a href="https://docs.tritonai.ucsd.edu/llm-api/api-reference">API reference</a>
<a href="#model-catalog">Models available through the Gateway</a>
</nav>

<figure class="build-architecture" aria-describedby="build-architecture-caption">
<p class="build-architecture-label">What your key covers</p>
<ol class="build-architecture-flow">
<li><span>01</span><div><strong>Agreements</strong><small>UC enterprise contracts cover cloud models. Your data stays out of model training.</small></div></li>
<li><span>02</span><div><strong>Hosting</strong><small>UC-hosted models are the default for most campus work.</small></div></li>
<li><span>03</span><div><strong>Data</strong><small>Standard access covers P1 through P3. Follow your project’s data restrictions.</small></div></li>
<li><span>04</span><div><strong>Usage</strong><small>Your approval sets usage limits, billing and available models.</small></div></li>
</ol>
<figcaption class="sr-only" id="build-architecture-caption">The key carries the access rules approved for your project.</figcaption>
</figure>
<figure class="api-gateway-workflow" aria-describedby="api-gateway-caption">
<div class="api-gateway-map">
<div class="api-gateway-source-cluster">
<section class="api-gateway-lane api-gateway-builders" aria-labelledby="api-gateway-builders-heading">

<h3 id="api-gateway-builders-heading">Campus builders</h3>
<ul class="api-gateway-node-list"><li><span class="glyphicon glyphicon-user" aria-hidden="true"></span>Department staff</li><li><span class="glyphicon glyphicon-education" aria-hidden="true"></span>Research labs</li><li><span class="glyphicon glyphicon-stats" aria-hidden="true"></span>Administrative analysts</li><li><span class="glyphicon glyphicon-blackboard" aria-hidden="true"></span>Faculty teams</li></ul>
</section>
<section class="api-gateway-lane api-gateway-workspaces" aria-labelledby="api-gateway-workspaces-heading">

<h3 id="api-gateway-workspaces-heading">API clients</h3>
<ul class="api-gateway-node-list"><li class="api-gateway-node-preferred"><span class="glyphicon glyphicon-star" aria-hidden="true"></span><span><strong>TritonAI Harness</strong><small>Primary supported client</small></span></li><li><span class="glyphicon glyphicon-console" aria-hidden="true"></span><span><strong>Supported alternatives</strong><small>Claude Code and Codex</small></span></li><li><span class="glyphicon glyphicon-modal-window" aria-hidden="true"></span><span><strong>Compatible clients</strong><small>Hermes, OpenCode, and others</small></span></li></ul>
</section>
</div>
<div class="api-gateway-connector api-gateway-connector-in" aria-hidden="true"><i></i></div>
<section class="api-gateway-core" aria-labelledby="api-gateway-core-heading"><div><span class="glyphicon glyphicon-transfer" aria-hidden="true"></span><p>Shared API endpoint</p><h3 id="api-gateway-core-heading">TritonAI<br>Gateway</h3></div></section>
<div class="api-gateway-connector api-gateway-connector-out" aria-hidden="true"><span>Access</span><i></i></div>
<div class="api-gateway-target-cluster">
<section class="api-gateway-lane api-gateway-routes" aria-labelledby="api-gateway-routes-heading">

<h3 id="api-gateway-routes-heading">Model routes</h3>
<ul class="api-gateway-node-list"><li><span class="glyphicon glyphicon-cloud" aria-hidden="true"></span><span><strong>Enterprise cloud</strong><small>AWS, Microsoft Azure, and Google Cloud Vertex AI</small></span></li><li><span class="glyphicon glyphicon-hdd" aria-hidden="true"></span><span><strong>UC-hosted</strong><small>Open models on UC San Diego infrastructure</small></span></li></ul>
</section>
<section class="api-gateway-capabilities" aria-labelledby="api-gateway-capabilities-heading"><h3 id="api-gateway-capabilities-heading">Capabilities by model</h3><ul><li>Chat</li><li>Reasoning</li><li>Vision</li><li>Image generation</li><li>OCR</li><li>Coding</li></ul></section>
</div>
</div>
<figcaption id="api-gateway-caption">The Gateway key controls model access and limits. The client or application remains responsible for data permissions, testing, accessibility, support, and human review.</figcaption>
</figure>

<p><a href="https://huggingface.co/PelaAI/KnowLine-35B-A3B-Gen1.5">KnowLine-35B-A3B-Gen1.5</a> is available through the Gateway for yes/no questions, category choices, and rubric scores. It returns a probability for each option. A workflow could use those outputs to classify an intake request before routing it for review. Check the <a href="https://docs.tritonai.ucsd.edu/llm-api/models">Gateway model details</a> for current routes and limits.</p>

</div>
</section>

<!-- AGENT_SECTION: model-catalog -->
<section class="hub-section" id="model-catalog" aria-labelledby="model-catalog-heading" data-model-catalog-endpoint="https://docs.tritonai.ucsd.edu/api/model-catalog">
<div class="hub-heading"><p class="home-kicker">Models and routes</p><h2 id="model-catalog-heading">Models available through the Gateway</h2><p>Use the request ID under each model name. Rates show input and output costs per million tokens. See the <a href="https://docs.tritonai.ucsd.edu/llm-api/models">full model list</a> for additional models and capabilities.</p></div>
<div data-model-catalog-list><section class="model-catalog-hosting" aria-label="UCSD-Hosted"><h3>UCSD-Hosted</h3><table class="table model-catalog-table"><caption class="sr-only">UCSD-Hosted model families. Request IDs, context limits and rates per million tokens.</caption><thead><tr><th scope="col">Model family</th><th scope="col">Context</th><th scope="col">Per 1M (in/out)</th></tr></thead><tbody><tr><td><div class="model-catalog-family" data-model-family="[&quot;UC-hosted&quot;,&quot;Chat and reasoning&quot;,&quot;GLM&quot;]"><div class="model-catalog-label"><img class="model-catalog-logo" src="https://docs.tritonai.ucsd.edu/images/model-logos/zai.webp" alt="Z.ai" width="32" height="32" loading="lazy" decoding="async"><span class="model-catalog-name"><strong>GLM 5.3 Flash</strong></span><span class="sr-only"> (request IDs, limits, and rates)</span></div><ul class="model-catalog-routes" aria-label="Request IDs for GLM 5.3 Flash"><li data-model-id="api-glm-5.3-flash"><code class="model-catalog-request-id">api-glm-5.3-flash</code></li></ul></div></td><td class="model-catalog-context">500K</td><td class="model-catalog-cost">$0.15 / $0.50</td></tr><tr><td><div class="model-catalog-family" data-model-family="[&quot;UC-hosted&quot;,&quot;Speech to text&quot;,&quot;Cohere Transcribe&quot;]"><div class="model-catalog-label"><img class="model-catalog-logo" src="https://docs.tritonai.ucsd.edu/images/model-logos/cohere.webp" alt="Cohere Labs" width="32" height="32" loading="lazy" decoding="async"><span class="model-catalog-name"><strong>Cohere Transcribe</strong><span>Speech to text</span></span><span class="sr-only"> (request IDs, limits, and rates)</span></div><ul class="model-catalog-routes" aria-label="Request IDs for Cohere Transcribe"><li data-model-id="api-cohere-transcribe"><code class="model-catalog-request-id">api-cohere-transcribe</code></li></ul></div></td><td class="model-catalog-context">512</td><td class="model-catalog-cost">See details</td></tr><tr><td><div class="model-catalog-family" data-model-family="[&quot;UC-hosted&quot;,&quot;Chat and reasoning&quot;,&quot;DeepSeek&quot;]"><div class="model-catalog-label"><img class="model-catalog-logo" src="https://docs.tritonai.ucsd.edu/images/model-logos/deepseek.webp" alt="DeepSeek" width="32" height="32" loading="lazy" decoding="async"><span class="model-catalog-name"><strong>DeepSeek 4.1 Flash</strong></span><span class="sr-only"> (request IDs, limits, and rates)</span></div><ul class="model-catalog-routes" aria-label="Request IDs for DeepSeek 4.1 Flash"><li data-model-id="api-deepseek-4.1-flash"><code class="model-catalog-request-id">api-deepseek-4.1-flash</code></li></ul></div></td><td class="model-catalog-context">524K</td><td class="model-catalog-cost">$0.25 / $0.75</td></tr><tr><td><div class="model-catalog-family" data-model-family="[&quot;UC-hosted&quot;,&quot;Chat and reasoning&quot;,&quot;Inkling 2 Mini&quot;]"><div class="model-catalog-label"><span class="model-catalog-name"><strong>Inkling 2 Mini</strong></span><span class="sr-only"> (request IDs, limits, and rates)</span></div><ul class="model-catalog-routes" aria-label="Request IDs for Inkling 2 Mini"><li data-model-id="api-inkling-2-mini"><code class="model-catalog-request-id">api-inkling-2-mini</code></li></ul></div></td><td class="model-catalog-context">262K</td><td class="model-catalog-cost">$0.10 / $0.30</td></tr><tr><td><div class="model-catalog-family" data-model-family="[&quot;UC-hosted&quot;,&quot;Chat and reasoning&quot;,&quot;Muse Glimmer 30B&quot;]"><div class="model-catalog-label"><img class="model-catalog-logo" src="https://docs.tritonai.ucsd.edu/images/model-logos/meta.webp" alt="Meta" width="32" height="32" loading="lazy" decoding="async"><span class="model-catalog-name"><strong>Muse Glimmer 30B</strong></span><span class="sr-only"> (request IDs, limits, and rates)</span></div><ul class="model-catalog-routes" aria-label="Request IDs for Muse Glimmer 30B"><li data-model-id="api-muse-glimmer-30b"><code class="model-catalog-request-id">api-muse-glimmer-30b</code></li></ul></div></td><td class="model-catalog-context">262K</td><td class="model-catalog-cost">$0.20 / $0.40</td></tr><tr><td><div class="model-catalog-family" data-model-family="[&quot;UC-hosted&quot;,&quot;Decision model&quot;,&quot;KnowLine 35B&quot;]"><div class="model-catalog-label"><img class="model-catalog-logo" src="/_images/model-logos/knowline.svg" alt="KnowLine" width="32" height="32" loading="lazy" decoding="async"><span class="model-catalog-name"><strong>KnowLine 35B</strong><span>Decision model</span></span><span class="sr-only"> (request IDs, limits, and rates)</span></div><ul class="model-catalog-routes" aria-label="Request IDs for KnowLine 35B"><li data-model-id="api-open-jev"><code class="model-catalog-request-id">api-open-jev</code></li></ul></div></td><td class="model-catalog-context">256K</td><td class="model-catalog-cost">$0.06 / $0.00</td></tr><tr><td><div class="model-catalog-family" data-model-family="[&quot;UC-hosted&quot;,&quot;Embeddings&quot;,&quot;Qwen3 Embedding 4B&quot;]"><div class="model-catalog-label"><img class="model-catalog-logo" src="https://docs.tritonai.ucsd.edu/images/model-logos/qwen.webp" alt="Qwen" width="32" height="32" loading="lazy" decoding="async"><span class="model-catalog-name"><strong>Qwen3 Embedding 4B</strong><span>Embeddings</span></span><span class="sr-only"> (request IDs, limits, and rates)</span></div><ul class="model-catalog-routes" aria-label="Request IDs for Qwen3 Embedding 4B"><li data-model-id="api-tgpt-embeddings"><code class="model-catalog-request-id">api-tgpt-embeddings</code></li></ul></div></td><td class="model-catalog-context">4K</td><td class="model-catalog-cost">$0.01 in</td></tr></tbody></table></section><section class="model-catalog-hosting" aria-label="Approved enterprise cloud"><h3>Approved enterprise cloud</h3><table class="table model-catalog-table"><caption class="sr-only">Approved enterprise cloud model families. Request IDs, context limits and rates per million tokens.</caption><thead><tr><th scope="col">Model family</th><th scope="col">Context</th><th scope="col">Per 1M (in/out)</th></tr></thead><tbody><tr><td><div class="model-catalog-family" data-model-family="[&quot;Approved enterprise cloud&quot;,&quot;Chat and reasoning&quot;,&quot;Claude&quot;]"><div class="model-catalog-label"><img class="model-catalog-logo" src="https://docs.tritonai.ucsd.edu/images/model-logos/anthropic.png" alt="Anthropic" width="32" height="32" loading="lazy" decoding="async"><span class="model-catalog-name"><strong>Claude 5.5</strong><span>Haiku · Opus · Sonnet</span></span><span class="sr-only"> (request IDs, limits, and rates)</span></div><ul class="model-catalog-routes" aria-label="Request IDs for Claude 5.5"><li data-model-id="claude-haiku-5-5"><code class="model-catalog-request-id">claude-haiku-5-5</code><span>1M tokens · $0.10 / $0.50 per 1M</span></li><li data-model-id="claude-opus-5-5"><code class="model-catalog-request-id">claude-opus-5-5</code><span>1M tokens · $4.00 / $20.00 per 1M</span></li><li data-model-id="claude-sonnet-5-5"><code class="model-catalog-request-id">claude-sonnet-5-5</code><span>1M tokens · $2.00 / $10.00 per 1M</span></li></ul></div></td><td class="model-catalog-context">1M</td><td class="model-catalog-cost">From $0.10 / $0.50</td></tr><tr><td><div class="model-catalog-family" data-model-family="[&quot;Approved enterprise cloud&quot;,&quot;Chat and reasoning&quot;,&quot;Gemini&quot;]"><div class="model-catalog-label"><img class="model-catalog-logo" src="https://docs.tritonai.ucsd.edu/images/model-logos/google.webp" alt="Google" width="32" height="32" loading="lazy" decoding="async"><span class="model-catalog-name"><strong>Gemini 4</strong><span>Argon · Carbon · Hydrogen · Neon</span></span><span class="sr-only"> (request IDs, limits, and rates)</span></div><ul class="model-catalog-routes" aria-label="Request IDs for Gemini 4"><li data-model-id="gemini-4-argon"><code class="model-catalog-request-id">gemini-4-argon</code><span>1M tokens · $4.00 / $20.00 per 1M</span></li><li data-model-id="gemini-4-carbon"><code class="model-catalog-request-id">gemini-4-carbon</code><span>1M tokens · $4.00 / $20.00 per 1M</span></li><li data-model-id="gemini-4-hydrogen"><code class="model-catalog-request-id">gemini-4-hydrogen</code><span>1M tokens · $1.50 / $7.50 per 1M</span></li><li data-model-id="gemini-4-neon"><code class="model-catalog-request-id">gemini-4-neon</code><span>1M tokens · $3.00 / $15.00 per 1M</span></li></ul></div></td><td class="model-catalog-context">1M</td><td class="model-catalog-cost">From $1.50 / $7.50</td></tr><tr><td><div class="model-catalog-family" data-model-family="[&quot;Approved enterprise cloud&quot;,&quot;Chat and reasoning&quot;,&quot;GPT&quot;]"><div class="model-catalog-label"><img class="model-catalog-logo" src="https://docs.tritonai.ucsd.edu/images/model-logos/openai.webp" alt="OpenAI" width="32" height="32" loading="lazy" decoding="async"><span class="model-catalog-name"><strong>GPT 6 series</strong><span>6.1 Sol · 6.1 Terra · 6 Astra · 6 Luna</span></span><span class="sr-only"> (request IDs, limits, and rates)</span></div><ul class="model-catalog-routes" aria-label="Request IDs for GPT 6 series"><li data-model-id="gpt-6.1-sol"><code class="model-catalog-request-id">gpt-6.1-sol</code><span>922K tokens · $2.00 / $10.00 per 1M</span></li><li data-model-id="gpt-6.1-terra"><code class="model-catalog-request-id">gpt-6.1-terra</code><span>922K tokens · $1.00 / $5.00 per 1M</span></li><li data-model-id="gpt-6-astra"><code class="model-catalog-request-id">gpt-6-astra</code><span>922K tokens · $10.00 / $50.00 per 1M</span></li><li data-model-id="gpt-6-luna"><code class="model-catalog-request-id">gpt-6-luna</code><span>922K tokens · $0.10 / $0.50 per 1M</span></li></ul></div></td><td class="model-catalog-context">922K</td><td class="model-catalog-cost">From $0.10 / $0.50</td></tr><tr><td><div class="model-catalog-family" data-model-family="[&quot;Approved enterprise cloud&quot;,&quot;Chat and reasoning&quot;,&quot;Kimi&quot;]"><div class="model-catalog-label"><img class="model-catalog-logo" src="https://docs.tritonai.ucsd.edu/images/model-logos/moonshot.webp" alt="Moonshot AI" width="32" height="32" loading="lazy" decoding="async"><span class="model-catalog-name"><strong>Kimi K2.6</strong></span><span class="sr-only"> (request IDs, limits, and rates)</span></div><ul class="model-catalog-routes" aria-label="Request IDs for Kimi K2.6"><li data-model-id="kimi-k2.6"><code class="model-catalog-request-id">kimi-k2.6</code></li></ul></div></td><td class="model-catalog-context">See details</td><td class="model-catalog-cost">$0.95 / $4.00</td></tr><tr><td><div class="model-catalog-family" data-model-family="[&quot;Approved enterprise cloud&quot;,&quot;Chat and reasoning&quot;,&quot;GLM 5.3&quot;]"><div class="model-catalog-label"><img class="model-catalog-logo" src="https://docs.tritonai.ucsd.edu/images/model-logos/zai.webp" alt="Z.ai" width="32" height="32" loading="lazy" decoding="async"><span class="model-catalog-name"><strong>GLM 5.3</strong></span><span class="sr-only"> (request IDs, limits, and rates)</span></div><ul class="model-catalog-routes" aria-label="Request IDs for GLM 5.3"><li data-model-id="us.zai.glm-5.3"><code class="model-catalog-request-id">us.zai.glm-5.3</code></li></ul></div></td><td class="model-catalog-context">1M</td><td class="model-catalog-cost">$1.85 / $5.81</td></tr></tbody></table></section></div>
<p class="model-catalog-refreshed" data-model-catalog-status role="status">Saved model list from 2026-12-12.</p>
<script type="application/json" data-model-catalog-pricing>{"api-glm-5.3-flash":{"inputCostPerToken":1.5e-7,"outputCostPerToken":5e-7},"api-deepseek-4.1-flash":{"inputCostPerToken":2.5e-7,"outputCostPerToken":7.5e-7},"api-inkling-2-mini":{"inputCostPerToken":1.0000000000000001e-7,"outputCostPerToken":3e-7},"api-muse-glimmer-30b":{"inputCostPerToken":2.0000000000000002e-7,"outputCostPerToken":4.0000000000000003e-7},"api-open-jev":{"inputCostPerToken":6e-8,"outputCostPerToken":0},"api-tgpt-embeddings":{"inputCostPerToken":1.5e-8,"outputCostPerToken":null},"claude-haiku-5-5":{"inputCostPerToken":1e-7,"outputCostPerToken":5e-7},"claude-opus-5-5":{"inputCostPerToken":0.000004,"outputCostPerToken":0.00002},"claude-sonnet-5-5":{"inputCostPerToken":0.000002,"outputCostPerToken":0.00001},"gemini-4-argon":{"inputCostPerToken":0.000004,"outputCostPerToken":0.00002},"gemini-4-carbon":{"inputCostPerToken":0.000004,"outputCostPerToken":0.00002},"gemini-4-hydrogen":{"inputCostPerToken":0.0000015,"outputCostPerToken":0.0000075},"gemini-4-neon":{"inputCostPerToken":0.000003,"outputCostPerToken":0.000015},"gpt-6.1-sol":{"inputCostPerToken":0.000002,"outputCostPerToken":0.00001},"gpt-6.1-terra":{"inputCostPerToken":0.000001,"outputCostPerToken":0.000005},"gpt-6-astra":{"inputCostPerToken":0.00001,"outputCostPerToken":0.00005},"gpt-6-luna":{"inputCostPerToken":1e-7,"outputCostPerToken":5e-7},"kimi-k2.6":{"inputCostPerToken":9.499999999999999e-7,"outputCostPerToken":0.000004},"us.zai.glm-5.3":{"inputCostPerToken":0.000001848,"outputCostPerToken":0.000005808}}</script>
<script type="module" src="/_resources/js/model-catalog.js"></script>
</section>
<!-- END_AGENT_SECTION -->

<section class="hub-section build-harness" id="tritonai-harness" aria-labelledby="harness-heading">

<div class="hub-heading"><h2 id="harness-heading">Choose a client</h2></div>
<div class="build-tool-grid">
<article class="build-tool-preferred"><p class="build-tool-label">UC San Diego’s primary supported client</p><h3>TritonAI Harness</h3><p>Use campus skills and plugins on Mac (Apple Silicon) and Windows. Harness is in pilot for Gateway key holders.</p></article>
<article><p class="build-tool-label">Supported alternatives</p><h3>Claude Code and Codex</h3><p>Connect an existing terminal or desktop workflow to your approved models.</p></article>
<article><p class="build-tool-label">Self-managed setup</p><h3>Hermes, OpenCode and others</h3><p>Use the Gateway endpoint and key with a compatible client you support.</p></article>
</div>
<p class="hub-section-action"><a class="btn btn-primary" href="/developer-apis/harness.html">Explore TritonAI Harness</a> <a class="btn btn-default" href="/developer-apis/start.html#harness">Download and set up</a> <a class="btn btn-default" href="/training/harness/">Start Harness training</a></p>

</section>

<section class="hub-section " id="workflow-automation" aria-labelledby="workflow-automation-heading">

<h2 id="workflow-automation-heading">Automate repeatable work with n8n</h2>
<p>Use a schedule, webhook, email or file event to start a workflow. Model calls use your Gateway key. Start in Harness if the steps change each time.</p>
<h3 id="n8n-fits-heading">Example workflows</h3>
<div class="table-responsive workflow-table-wrap">
<table class="table table-striped workflow-table">
<caption class="sr-only">Example n8n workflows and the three steps in each</caption>
<thead><tr><th scope="col">Workflow</th><th scope="col">Step 1</th><th scope="col">Step 2</th><th scope="col">Step 3</th></tr></thead>
<tbody>
<tr><th scope="row">Weekly report</th><td>Load an export</td><td>Format the report</td><td>Send on schedule</td></tr>
<tr><th scope="row">Intake routing</th><td>Read a request</td><td>Check for gaps</td><td>Route to a team</td></tr>
<tr><th scope="row">PDF extraction</th><td>Read approved fields</td><td>Update a tracker</td><td>Flag exceptions</td></tr>
</tbody>
</table>
</div>
</section>

<section class="hub-section hub-section-sand hub-full-bleed" id="built-on-tritonai" aria-labelledby="built-on-heading">
<div class="container">

<h2 id="built-on-heading">Campus examples</h2>
<div data-featured-use-cases="class-planner-app,passport-app,ai-use-case-meeting"></div>
<p class="hub-section-action"><a class="btn btn-default" href="/use-cases/index.html">View all use cases</a></p>

</div>
</section>

<section class="hub-section gateway-usage-section" id="gateway-usage" aria-labelledby="gateway-usage-heading">

<div data-gateway-usage="true"></div>

</section>

<!-- AGENT_SECTION: metrics -->
<section class="hub-section harness-usage" id="harness-usage" aria-labelledby="harness-usage-heading">

<div data-harness-usage="true"></div>

</section>
<!-- END_AGENT_SECTION -->

<section class="hub-section hub-section-sand hub-full-bleed hosting-lanes-section" id="service-ladder" aria-labelledby="service-ladder-heading">
<div class="container">

<div class="hub-heading"><h2 id="service-ladder-heading">Hosting and support</h2><p>Match your <a href="/about/strategy.html">service plan</a> to the people who rely on it.</p></div>
<figure class="hosting-lanes-figure" aria-describedby="service-ladder-caption">
<ol class="hosting-lanes hosting-steps">
<li class="hosting-lane"><strong>Prototype</strong><span>Test in Harness or a local sandbox with approved sample data. Check the results yourself.</span></li>
<li class="hosting-lane"><strong>Team workflow</strong><span>Use a department app or n8n with campus sign-in. Review risk and name a maintainer and support contact.</span></li>
<li class="hosting-lane"><strong>Campus service</strong><span>For broader use, work with TritonAI or ITS. A named team reviews security, accessibility and quality regularly.</span></li>
<li class="hosting-lane"><strong>Enterprise service</strong><span>For campus-wide delivery, plan identity management, monitoring, continuity and formal service ownership.</span></li>
</ol>
<div class="hosting-lane-triggers" aria-label="Reasons to review hosting and support"><strong>Review the plan when</strong><ul><li><span class="glyphicon glyphicon-stats" aria-hidden="true"></span>Audience or reliance grows</li><li><span class="glyphicon glyphicon-lock" aria-hidden="true"></span>Data or integrations expand</li><li><span class="glyphicon glyphicon-alert" aria-hidden="true"></span>Failure or support impact rises</li></ul></div>
<figcaption id="service-ladder-caption">The platform team runs the Gateway and reviews hosting plans. Your department names a technical owner and handles data, accessibility, testing and user support. <a href="/about/team.html">See who owns what</a>.</figcaption>
</figure>

</div>
</section>

<nav class="hub-section hub-link-panel" id="builder-resources" aria-labelledby="build-resources-heading"><div class="hub-heading"><h2 id="build-resources-heading">Where to go next</h2></div><div class="row hub-link-columns"><div class="col-sm-6 col-md-4"><a href="/developer-apis/start.html"><strong>Get Started</strong><span>Eligibility, keys, installers, and setup</span></a></div><div class="col-sm-6 col-md-4"><a href="/developer-apis/citizen-developer.html"><strong>Plan a first project</strong><span>Pick a task you can check and a path that fits</span></a></div><div class="col-sm-6 col-md-4"><a href="https://docs.tritonai.ucsd.edu/llm-api/models"><strong>TritonAI model catalog</strong><span>Live capabilities, rates, and limits</span></a></div><div class="col-sm-6 col-md-4"><a href="/skills/index.html"><strong>Skills Library</strong><span>Reusable instructions for campus jobs</span></a></div><div class="col-sm-6 col-md-4"><a href="/about/trust-architecture.html"><strong>Trust, privacy, and hosting</strong><span>Protection Levels, routes, and oversight</span></a></div><div class="col-sm-6 col-md-4"><a href="/about/roadmap.html"><strong>Roadmap</strong><span>What the platform team is building next</span></a></div></div></nav>

<section class="hub-section hub-subscribe" id="build-start" aria-labelledby="prototype-heading">
<h2 id="prototype-heading">Ready to try a task?</h2>
<div class="build-links"><a href="/developer-apis/start.html#request-access">Request Gateway access</a><a href="/developer-apis/citizen-developer.html#practice-meeting">Practice with a meeting brief</a></div>
</section>
