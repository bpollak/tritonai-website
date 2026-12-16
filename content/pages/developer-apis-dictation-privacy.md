---
title: TritonAI Dictation Privacy Statement
path: /developer-apis/dictation-privacy.html
description: What TritonAI Dictation records, what it sends to the TritonAI Gateway, what it keeps on your computer, and the permissions it uses.
eyebrow: Build with TritonAI
lastReviewed: 2026-12-15
audiences: [staff, faculty, researchers]
owner: TritonAI
source: "TritonAI Dictation pilot source code and public setup instructions reviewed December 15, 2026; TritonAI Harness Privacy Statement for Gateway handling"
canonicalUrl: /developer-apis/dictation-privacy.html
relatedSlides: [platform-architecture]
landingHub: true
bannerImage: /_images/hero-abstract/build.webp
bannerPosition: center
bannerMode: abstract
---

<section class="hub-section hub-section-intro" aria-labelledby="dictation-privacy-intro-heading">
<div class="row hub-split hub-split-align-center">
<div class="col-md-8 hub-split-copy">
<p class="home-kicker">Pilot desktop app · Mac and Windows</p>
<h2 id="dictation-privacy-intro-heading">Privacy in TritonAI Dictation</h2>
<nav class="build-links" aria-label="Privacy topics">
<a href="#dictation-sent-heading">What is sent</a>
<a href="#dictation-local-heading">What stays local</a>
<a href="#dictation-access-heading">Permissions</a>
<a href="#dictation-data-heading">Data limits</a>
<a href="#dictation-choices-heading">Your choices</a>
</nav>
<p class="hub-lede">TritonAI Dictation turns your speech into text. It sends your recording to the TritonAI Gateway for transcription. The app keeps no transcript history.</p>
<p>This statement describes how the pilot app works today. It will be updated when the app changes. See the <a href="/developer-apis/dictation-terms.html">Terms of Use</a> for the conditions of the pilot.</p>
</div>
<div class="col-md-4">
<aside class="hub-note-card">
<strong>In short</strong>
<span>No transcript history. No analytics or advertising. Version 0.3.26 skips highlighted text.</span>
</aside>
</div>
</div>
</section>

<section class="hub-section hub-section-sand hub-full-bleed" aria-labelledby="dictation-sent-heading">
<div class="container">
<div class="hub-heading">
<p class="home-kicker">Network</p>
<h2 id="dictation-sent-heading">What the app sends</h2>
<p>Dictation connects to the TritonAI Gateway at <code>tritonai-api.ucsd.edu</code> and, for update checks and downloads, to GitHub. The app's own code contains no analytics, advertising or crash-reporting services.</p>
</div>
<div class="row hub-action-grid">
<div class="col-md-4">
<article class="panel panel-default hub-action-card">
<span class="glyphicon glyphicon-volume-up" aria-hidden="true"></span>
<h3>Your recording</h3>
<p>When you finish dictating, the app sends the audio clip to a UC-hosted speech-to-text model through the Gateway. The request includes your chosen speech language. The recording limit is one minute. In Settings, you can choose to record for up to five minutes. If you reach either limit, the app asks you to confirm before sending the clip. Canceling before you stop sends no audio. Canceling after you stop cannot recall a clip that was already sent.</p>
</article>
</div>
<div class="col-md-4">
<article class="panel panel-default hub-action-card">
<span class="glyphicon glyphicon-pencil" aria-hidden="true"></span>
<h3>The transcript, for cleanup</h3>
<p>In English, AI cleanup is on by default for Dictate here. The keyboard shortcut skips it by default. When cleanup is on, Dictation may send plain, unpunctuated text to a second UC-hosted model to decide whether to capitalize the first letter and add a period. Dictation skips this request if the text contains punctuation or numbers. Turning off AI cleanup skips this step.</p>
</article>
</div>
<div class="col-md-4">
<article class="panel panel-default hub-action-card">
<span class="glyphicon glyphicon-refresh" aria-hidden="true"></span>
<h3>Update checks</h3>
<p>The app reads a public release file on GitHub when it starts, once a day while it runs, and when you choose Check for updates. The request carries no key, audio, text, settings or device identifier. If you choose Download and Install (version 0.3.8 and later), the app downloads the new version from GitHub and verifies it before installing. That download carries none of those either. As with any web request, GitHub receives your network address.</p>
</article>
</div>
</div>
<h3>Earlier versions with voice editing</h3>
<p>Version 0.3.26 removes voice editing, even if you had it turned on. It does not send highlighted text to the Gateway for editing.</p>
<p>In versions 0.3.22 through 0.3.25, voice editing was optional. Using the editing shortcut read your selection and recorded your request. Finishing the recording sent the audio to the speech model, then sent the selected text and transcribed request to a second UC-hosted model through the Gateway, even with AI cleanup off. A retry sent the selection again. Canceling could not recall a request already sent. Pending edits stayed in memory for up to two minutes. Update to remove this feature.</p>
<p>Before it sends anything, the app checks its connection and the UC-hosted routes: when it starts, when you connect, and each time you begin recording. These checks carry your Gateway key but no audio or text. One of them reads the Gateway's public model list without a key. Requests that carry your recording or transcript include your key so the Gateway can check your access.</p>
<p>Requests use encrypted HTTPS. Redirects and automatic fallback to other models are turned off. If the app cannot verify the UC-hosted speech route, it does not send your recording. If it cannot verify the cleanup route, it keeps the original transcript and skips cleanup.</p>
<h3 id="dictation-gateway-heading">After the Gateway receives a request</h3>
<p>The app cannot see how a request is handled after the Gateway receives it. Gateway handling is described in the <a href="/developer-apis/harness-privacy.html#transit-heading">TritonAI Harness Privacy Statement</a>. That statement says UC-hosted models on campus infrastructure process requests with zero data retention and no model training, and that the Gateway logs request timestamps, model identifiers, token counts and account identifiers to monitor availability, manage quotas and apply recharge billing where applicable.</p>
</div>
</section>

<section class="hub-section" aria-labelledby="dictation-local-heading">
<div class="hub-heading">
<p class="home-kicker">Local storage</p>
<h2 id="dictation-local-heading">What stays on your computer</h2>
</div>
<div class="row hub-number-grid hub-number-grid-light">
<div class="col-sm-6 col-md-3"><article><span>01</span><h3>Recordings</h3><p>Audio is held in memory while you dictate and while it is transcribed. The app does not save recordings to disk. If a clip reaches the recording limit or a send fails, the app holds it for up to 60 seconds while you decide, then discards it. Retry sends the clip again. A microphone check measures the level on your computer and is not kept or sent.</p></article></div>
<div class="col-sm-6 col-md-3"><article><span>02</span><h3>Transcripts</h3><p>The app keeps no transcript history. A finished result stays in the app for up to two minutes and is cleared when you choose Clear or close the window.</p></article></div>
<div class="col-sm-6 col-md-3"><article><span>03</span><h3>Settings</h3><p>Dictation saves your preferences and connection choice in its settings folder. Custom spellings, text shortcut names and their messages are saved as plain text on this device. If you choose a microphone, Dictation saves its name in plain text on this computer. Select <strong>System default</strong> in the microphone list to clear the saved name. These files contain no recordings or transcript history.</p></article></div>
<div class="col-sm-6 col-md-3"><article><span>04</span><h3>Gateway key</h3><p>A key you enter is stored in the macOS Keychain or Windows Credential Manager. On a Mac the app can instead read an existing campus key file that only your account can open. On a new Mac installation, if that file exists, Dictation uses it automatically the first time it opens. It does not copy or change that file. When TritonAI Harness installs or updates Dictation, the installer gives Dictation the key your Harness already uses. On a Mac it saves the key as that file if none exists. On Windows it saves the key in Dictation’s Windows Credential Manager entry if Dictation has no saved key. The installer never shows the key or replaces a saved key, and it leaves Dictation disconnected if you chose Disconnect. Ask Harness to install without your key if you prefer to enter one yourself.</p></article></div>
</div>
<p>Dictation organizes AI prompts on this device without sending an extra request. In English it also applies spellings, spoken corrections and text shortcuts on this device. It never sends your vocabulary list, shortcut list or saved messages to the Gateway. Words you speak can still be part of the audio and transcript sent for processing. Avoid saving sensitive information in your vocabulary or text shortcuts.</p>
<p>Text that Dictation inserts into another application, or that you copy, becomes part of that application or your clipboard. From then on it is covered by that application's own storage and sharing, not by Dictation.</p>
<p>Launch at login is off by default. If you turn it on, Dictation adds a startup entry to your computer account. When you sign in, Dictation checks for updates and checks your saved Gateway connection if you have one. Starting the app does not start recording.</p>
<p>With cursor insertion on, automatic formatting and custom app formats use the identity of the app where you start the shortcut. Dictation matches it on this device without reading the document, window title or website address for formatting. It saves only the app and format choices you make. It does not keep a history of the apps you use or send their names or your formatting choices to the Gateway.</p>
<p>The system web view that draws the app window keeps its own working files. The app does not store audio or transcript text in them. When the app is updated, the installer keeps a copy of the previous version in a backup folder beside the app. It is not removed automatically.</p>
</section>

<section class="hub-section hub-section-cool" aria-labelledby="dictation-access-heading">
<div class="hub-heading">
<p class="home-kicker">Permissions</p>
<h2 id="dictation-access-heading">What the app can access</h2>
<p>Dictation asks for the system permissions it needs and uses each one for a single purpose.</p>
</div>
<div class="row hub-action-grid">
<div class="col-sm-6 col-md-3">
<article class="panel panel-default hub-action-card">
<span class="glyphicon glyphicon-record" aria-hidden="true"></span>
<h3>Microphone</h3>
<p>Dictation uses your microphone when you dictate or check the sound level. Instant Start can also keep it on between recordings. Dictation uses your system’s default microphone unless you choose one. If your chosen microphone is unavailable, reconnect it or choose another one.</p>
</article>
</div>
<div class="col-sm-6 col-md-3">
<article class="panel panel-default hub-action-card">
<span class="glyphicon glyphicon-edit" aria-hidden="true"></span>
<h3>Text fields</h3>
<p>Insertion at the cursor is on by default. On a Mac it works only after you allow Accessibility access. When it is on, the app uses macOS Accessibility or Windows UI Automation to find the field you are in, check that it can be edited, and insert your text. Dictation checks the cursor position and skips highlighted text, password fields and read-only fields.</p>
</article>
</div>
<div class="col-sm-6 col-md-3">
<article class="panel panel-default hub-action-card">
<span class="glyphicon glyphicon-hand-up" aria-hidden="true"></span>
<h3>Keyboard shortcut</h3>
<p>The app watches for your dictation shortcut and, while you dictate from another app, for Escape so you can cancel. On a Mac it also checks which modifier keys (Option, Command, Control, Shift, Fn) are held and counts key presses, so it can cancel when you start typing. On Windows it checks whether a modifier key or mouse button is held, and when the last keyboard or mouse input happened, to avoid inserting into the wrong place. It does not see or record which other keys you type. The one exception is the key you press in Settings when you choose a new shortcut.</p>
</article>
</div>
<div class="col-sm-6 col-md-3">
<article class="panel panel-default hub-action-card">
<span class="glyphicon glyphicon-duplicate" aria-hidden="true"></span>
<h3>Clipboard</h3>
<p>Copy text puts the transcript on your clipboard when you ask. On a Mac, some applications receive text through a brief paste. To do that the app holds a copy of your current clipboard in memory, pastes the transcript, and puts your clipboard back within about half a second unless something else has changed it. It does not paste when the clipboard holds an item marked confidential. On Windows, insertion does not use the clipboard.</p>
</article>
</div>
</div>
<h3>When Instant Start is on</h3>
<p>Starting with version 0.3.30, Instant Start works automatically. After you dictate, your microphone can stay on for up to 15 minutes, even while you use other apps. Starting with version 0.3.32, each dictation restarts the 15 minutes, and closing the Dictation window keeps the microphone ready. On a Mac, opening Dictation can also turn on the microphone if the app is connected to the Gateway and already has microphone access. Launch at login leaves the microphone off.</p>
<p>On a Mac, only built-in and USB microphones stay on between recordings. The microphone light may stay on. Dictation checks that the microphone is responding and discards idle audio without saving or sending it.</p>
<p>On a Mac, if the microphone is ready and you press a shortcut key like Right Option, Dictation briefly holds audio in memory while it checks the shortcut. If the shortcut starts a recording, those first sounds become part of it. Otherwise, Dictation discards them. Only finished recordings go to the TritonAI Gateway.</p>
<p>Instant Start has no setting. To turn the microphone off sooner, lock your computer, choose <strong>Cancel and clear</strong> in the Dictation menu or quit Dictation. If you’re recording when the 15 minutes end, choose <strong>Stop</strong> to finish or <strong>Cancel</strong> to discard the recording.</p>
</section>

<section class="hub-section" aria-labelledby="dictation-data-heading">
<div class="hub-heading">
<p class="home-kicker">Data limits</p>
<h2 id="dictation-data-heading">What you may dictate</h2>
</div>
<div class="row hub-action-grid">
<div class="col-md-6">
<article class="panel panel-default hub-action-card">
<span class="glyphicon glyphicon-lock" aria-hidden="true"></span>
<h3>Follow your Gateway approval</h3>
<p>Dictate only information your Gateway approval covers. Standard Gateway access covers UC Protection Levels 1 through 3. Do not dictate Protection Level 4 data unless your approval specifically covers it. See the <a href="/about/trust-architecture.html#protection-levels">data requirements</a>.</p>
</article>
</div>
<div class="col-md-6">
<article class="panel panel-default hub-action-card">
<span class="glyphicon glyphicon-user" aria-hidden="true"></span>
<h3>Other people's voices</h3>
<p>The microphone picks up anyone speaking nearby while you hold the shortcut. Dictate your own words, and do not use Dictation to record meetings, calls or other people.</p>
</article>
</div>
</div>
</section>

<section class="hub-section hub-section-slate hub-full-bleed" aria-labelledby="dictation-choices-heading">
<div class="container">
<div class="row hub-split hub-split-align-center">
<div class="col-md-8 hub-split-copy">
<p class="home-kicker">User control</p>
<h2 id="dictation-choices-heading">Your choices</h2>
<ul>
<li>Press Escape to cancel a recording before any audio is sent.</li>
<li>Choose Clear to remove a transcript from the app right away.</li>
<li>Turn off AI cleanup to skip the cleanup request. If you use an earlier version with voice editing, turn it off under Speech &amp; editing or update Dictation.</li>
<li>To delete a saved spelling, open Vocabulary, choose Remove next to the phrase, then choose Save settings.</li>
<li>To remove a custom format, open Settings, choose App formatting, select the app, choose Use writing style and select Save settings.</li>
<li>To remove the startup entry, open Settings, choose Setup &amp; diagnostics, turn off Launch at login and select Save settings. Do this before removing the app.</li>
<li>To delete a saved message, open Settings, choose Text shortcuts, select Remove next to the message and choose Save settings.</li>
<li>Turn off insertion at the cursor or the shortcut in Settings.</li>
<li>Open Settings, choose Setup &amp; diagnostics and select Disconnect to remove the key Dictation is using, if you entered it, from the Keychain or Credential Manager. Do this before removing the app. A campus key file is left as it is.</li>
<li>Remove microphone or Accessibility access for TritonAI Dictation in your system settings at any time.</li>
</ul>
</div>
<div class="col-md-4">
<aside class="hub-quote-card deletion-quote-card">
<span class="glyphicon glyphicon-time" aria-hidden="true"></span>
<h3>Last updated</h3>
<p>December 15, 2026. This statement changes when the app does. The date here shows the latest revision.</p>
</aside>
</div>
</div>
</div>
</section>

<section class="hub-section hub-subscribe" aria-labelledby="dictation-privacy-contact-heading">
<div class="row hub-split hub-split-align-center">
<div class="col-md-8">
<p class="home-kicker">Contact</p>
<h2 id="dictation-privacy-contact-heading">Questions about privacy and data use</h2>
<p>For questions about how TritonAI Dictation handles data, contact the TritonAI team. UC San Diego's <a href="https://adminrecords.ucsd.edu/ppm/docs/135-5.HTML">Electronic Communications Privacy and Confidentiality Policy</a> also applies.</p>
</div>
<div class="col-md-4 hub-subscribe-action">
<a class="btn btn-primary btn-lg" href="mailto:tritonai@ucsd.edu?subject=TritonAI%20Dictation%20privacy">Email TritonAI team</a>
</div>
</div>
</section>
