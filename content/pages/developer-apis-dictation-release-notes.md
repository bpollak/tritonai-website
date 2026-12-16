---
title: TritonAI Dictation Release Notes
path: /developer-apis/dictation-release-notes.html
description: See what changed in TritonAI Dictation for Mac and Windows and learn how to update the pilot app.
eyebrow: Build with TritonAI
lastReviewed: 2026-12-16
audiences: [staff, faculty, researchers]
owner: TritonAI
source: https://github.com/bpollak/tritonai-dictation/releases
canonicalUrl: /developer-apis/dictation-release-notes.html
relatedSlides: [platform-architecture]
landingHub: true
bannerImage: /_images/hero-abstract/build.webp
bannerPosition: center
bannerMode: abstract
---

<section class="hub-section hub-section-intro legal-text" aria-labelledby="dictation-update">
<p class="home-kicker">Pilot desktop app · Mac and Windows</p>
<h2 id="dictation-update">How to update Dictation</h2>
<p class="hub-lede">Save your work, open <strong>Settings</strong> and choose <strong>About &amp; updates</strong>. Select <strong>Check for updates</strong>. In older versions, look at the bottom of Settings. When an update is available, choose <strong>Download and Install</strong>. Dictation backs up the current version and reopens with your saved settings.</p>
<p>If you use version 0.3.7 or earlier, ask TritonAI Harness to “Update TritonAI Dictation.”</p>
<nav class="build-links" aria-label="Dictation resources">
<a href="/use-cases/tritonai-dictation.html">Setup and dictation guide</a>
<a href="https://github.com/bpollak/tritonai-dictation/releases">Downloads and full release history</a>
</nav>
</section>

<!-- DICTATION_RELEASES -->
<section class="hub-section legal-text legal-text-body" aria-labelledby="dictation-0-3-34">
<p class="home-kicker">Version 0.3.34 · December 16, 2026</p>
<h2 id="dictation-0-3-34">Clearer Mac Login Items label</h2>
<ul>
<li>Enabling Launch at login on Mac now links the login item to TritonAI Dictation, so System Settings and background-item notifications show TritonAI Dictation instead of the developer name.</li>
<li>Toggling Launch at login automatically cleans up the older unassociated Mac login item from earlier versions.</li>
</ul>
</section>

<section class="hub-section legal-text legal-text-body" aria-labelledby="dictation-0-3-33">
<p class="home-kicker">Version 0.3.33 · December 16, 2026</p>
<h2 id="dictation-0-3-33">Faster Right Option start, longer recordings and cleaner transcripts</h2>
<ul>
<li>Holding Right Option on Mac starts recording faster when Instant Start is warm, and pressing Escape cancels without turning Instant Start off.</li>
<li>Long recordings up to five minutes are now on by default, with automatic audio chunking for multi-minute dictations and a brief post-release grace window so final words aren&#x27;t clipped.</li>
<li>Longer phrases stay verbatim and insert reliably up to 16,384 characters in web and desktop editors on Mac and Windows.</li>
<li>Sentence capitalization after periods, question marks and exclamation points is now fixed automatically.</li>
</ul>
</section>

<section class="hub-section legal-text legal-text-body" aria-labelledby="dictation-0-3-32">
<p class="home-kicker">Version 0.3.32 · December 15, 2026</p>
<h2 id="dictation-0-3-32">Faster starts and simpler setup</h2>
<ul>
<li>Instant Start now stays ready for 15 minutes after your last dictation, so steady use keeps starting quickly.</li>
<li>A recording that is too short or quiet no longer turns Instant Start off. Your next try starts right away.</li>
<li>Closing or hiding the Dictation window keeps the mic ready. To turn it off sooner, lock your computer, choose Cancel and clear in the app menu or quit.</li>
<li>Instant Start has no switch to manage. Mic on shows when the mic is ready.</li>
<li>On Mac, installing through TritonAI Harness connects Dictation with your own TritonAI key, so you don&#x27;t need to enter one.</li>
</ul>
</section>

<section class="hub-section legal-text legal-text-body" aria-labelledby="dictation-0-3-31">
<p class="home-kicker">Version 0.3.31 · December 15, 2026</p>
<h2 id="dictation-0-3-31">Microphone startup and text delivery</h2>
<ul>
<li>On Mac, Dictation gets ready for your next Bluetooth recording without keeping the headset microphone on.</li>
<li>For longer recordings, Dictation can reuse its connection to TritonAI when it checks where to send your audio.</li>
</ul>
</section>

<section class="hub-section legal-text legal-text-body" aria-labelledby="dictation-0-3-30">
<p class="home-kicker">Version 0.3.30 · December 15, 2026</p>
<h2 id="dictation-0-3-30">Automatic Instant Start</h2>
<ul>
<li>Your mic can stay on for up to 15 minutes after you start dictating or open the connected Mac app with mic access. Dictation discards idle audio. Choose Mic on to pause Instant Start until you quit.</li>
<li>On Mac, Dictation can briefly hold audio in memory while it checks your dictation shortcut. If the shortcut starts a recording, those first sounds are included. Otherwise, Dictation discards them.</li>
<li>Hold your shortcut and start speaking as soon as the timer appears. Dictation waits for audio from your microphone before showing the timer.</li>
<li>Dictation remembers the microphone you choose on this computer. If it’s missing, reconnect it or choose another one. Select System default to clear your choice.</li>
</ul>
</section>

<section class="hub-section legal-text legal-text-body" aria-labelledby="dictation-0-3-28">
<p class="home-kicker">Version 0.3.28 · December 14, 2026</p>
<h2 id="dictation-0-3-28">Faster startup on Mac</h2>
<ul>
<li>When you hold Right Option, a small indicator shows Starting as soon as Dictation detects the key. Keep holding it and start speaking when the timer appears.</li>
<li>Dictation starts opening the microphone sooner and checks where to put your words at the same time. Some microphones take longer to start.</li>
</ul>
</section>

<section class="hub-section legal-text legal-text-body" aria-labelledby="dictation-0-3-27">
<p class="home-kicker">Version 0.3.27 · December 14, 2026</p>
<h2 id="dictation-0-3-27">Simpler recording controls</h2>
<ul>
<li>Choose Dictate here to start recording. The keyboard shortcut below the button shows how to dictate in other apps. To change the shortcut, open Settings.</li>
<li>Stop and Cancel now respond to the first click when you return to the Mac window. You can see when Dictation is stopping or canceling a recording.</li>
</ul>
</section>

<section class="hub-section legal-text legal-text-body" aria-labelledby="dictation-0-3-26">
<p class="home-kicker">Version 0.3.26 · December 13, 2026</p>
<h2 id="dictation-0-3-26">Voice editing is paused</h2>
<ul>
<li>We removed the shortcut for editing highlighted text while we test response times and reliability. This also turns off voice editing if you enabled it before.</li>
<li>To dictate in another app, click where you want to type and leave the text unselected. Use your usual dictation shortcut or choose Dictate here to review the text in Dictation.</li>
<li>Choose your spoken language in Settings under Speech.</li>
</ul>
</section>

<section class="hub-section legal-text legal-text-body" aria-labelledby="dictation-0-3-25">
<p class="home-kicker">Version 0.3.25 · December 13, 2026</p>
<h2 id="dictation-0-3-25">Edit selected text without leaving your app</h2>
<ul>
<li>The home screen shows your shortcuts for dictation and voice editing. Choose Dictate here to record in the Dictation window.</li>
<li>With Voice editing on, select text, tap your editing key, say what to change and tap again. Dictation replaces the selection in supported apps. Use the app’s Undo command to bring the original back.</li>
<li>Prefer to check each change first? Turn on Review before replacing in Settings under Speech &amp; editing.</li>
<li>Find Setup &amp; diagnostics in Settings. Choose a microphone or run checks there.</li>
</ul>
</section>

<section class="hub-section legal-text legal-text-body" aria-labelledby="dictation-0-3-24">
<p class="home-kicker">Version 0.3.24 · December 13, 2026</p>
<h2 id="dictation-0-3-24">Edit text by voice across apps</h2>
<ul>
<li>When voice editing is on, the ready screen shows which key to tap. Select text in any app that lets Dictation read and replace your selection.</li>
<li>If you haven’t saved an editing key, use Right Command on Mac or F9 on Windows. If you already use that key for dictation, the app picks F10. To change your key, go to Settings, then Speech &amp; editing.</li>
</ul>
</section>

<section class="hub-section legal-text legal-text-body" aria-labelledby="dictation-0-3-23">
<p class="home-kicker">Version 0.3.23 · December 13, 2026</p>
<h2 id="dictation-0-3-23">A simpler shortcut for voice editing</h2>
<ul>
<li>Turn on Voice editing in Settings under Speech &amp; editing. Select text, tap the Command key to the right of the space bar on Mac or F9 on Windows, say what to change and tap again. Review the suggestion before you accept.</li>
<li>Choose another editing key in the same settings. If you already turned on Voice editing in 0.3.22, your shortcut stays Control + Shift + 9 until you change it.</li>
</ul>
</section>

<section class="hub-section legal-text legal-text-body" aria-labelledby="dictation-0-3-22">
<p class="home-kicker">Version 0.3.22 · December 13, 2026</p>
<h2 id="dictation-0-3-22">Voice editing, three spoken languages and AI prompts</h2>
<ul>
<li>Turn on Voice editing in Settings under Speech &amp; editing. Highlight text in a supported editor and press Control + Shift + 9. Say “Make this shorter” and press the keys again. The Gateway receives your recording, selected text and instruction. Review the suggestion before you accept it.</li>
<li>Choose English, Spanish or French in Speech &amp; editing. This sets the language you speak for dictation and editing requests. English remains the default.</li>
<li>Choose AI prompt in Writing style or App formatting. Dictation can organize a task, context and requirements on your device. Try saying “Draft an email. Context: orientation starts Friday. Keep it brief.”</li>
</ul>
</section>

<section class="hub-section legal-text legal-text-body" aria-labelledby="dictation-0-3-21">
<p class="home-kicker">Version 0.3.21 · December 13, 2026</p>
<h2 id="dictation-0-3-21">Launch at login and formatting for each app</h2>
<ul>
<li>In Settings, choose Setup and turn on Launch at login to have Dictation ready when you sign in. It starts in the menu bar on Mac or the system tray on Windows. Your microphone stays off until you start dictating or test it.</li>
<li>In Settings, choose App formatting to give an app its own style. For example, use Email in Outlook and Chat in Teams. Preview the result, then choose Save settings. A browser choice applies to every tab.</li>
<li>Choose Use writing style to remove an app’s custom format. Your existing settings stay the same until you change them.</li>
</ul>
</section>

<section class="hub-section legal-text legal-text-body" aria-labelledby="dictation-0-3-20">
<p class="home-kicker">Version 0.3.20 · December 13, 2026</p>
<h2 id="dictation-0-3-20">Text shortcuts, spoken corrections and longer recordings</h2>
<ul>
<li>In Settings, choose Text shortcuts to save a message you use often. Name it “my introduction,” then say “insert my introduction” by itself to use it. Keep private details out of saved text.</li>
<li>In Writing style, turn on Use spoken corrections. Say “Let’s meet Tuesday, actually Wednesday” to get “Let’s meet Wednesday.” This works for days, months and parts of the day. Choose Original to check what you said.</li>
<li>In Vocabulary, turn on Use UC San Diego spellings for names like TritonAI, UCPath and Geisel Library. Your own spelling takes priority for the same phrase.</li>
<li>In Dictation, turn on Record for up to 5 minutes for longer emails and documents. The default is still 1 minute. If you reach the limit, choose whether to send or discard the recording.</li>
</ul>
</section>

<section class="hub-section legal-text legal-text-body" aria-labelledby="dictation-0-3-19">
<p class="home-kicker">Version 0.3.19 · December 13, 2026</p>
<h2 id="dictation-0-3-19">Find settings and preview your writing</h2>
<ul>
<li>Open Settings and choose a section on the left. In a small window, use the menu at the top. Each setting explains what it does.</li>
<li>In Writing style, change a switch or choose a format to see how a sample sentence changes. The preview uses a built-in example on your device. It does not turn on the microphone or send text to TritonAI.</li>
<li>Move between sections to make changes, then choose Save settings once. Cancel discards your changes.</li>
<li>Go to About &amp; updates to check for a new version, read release notes or open the Dictation guide.</li>
</ul>
</section>

<section class="hub-section legal-text legal-text-body" aria-labelledby="dictation-0-3-18">
<p class="home-kicker">Version 0.3.18 · December 13, 2026</p>
<h2 id="dictation-0-3-18">Clean up speech and choose a writing style</h2>
<ul>
<li>Choose Style on the main screen or in Settings. Turn on Remove filler words to skip sounds such as “um” and “uh.” Turn on Remove false starts to shorten repeated openings such as “we should, we should go.” Both switches start off.</li>
<li>Choose Email to put a blank line after a greeting, Chat to drop the final period from a short message, or Document to capitalize and punctuate simple sentences.</li>
<li>Automatic by app uses the shortcut’s destination, such as Outlook, Teams or Word. Turn on cursor insertion to use it. Choose a style manually for browser tabs. Use Copy text if the destination turns line breaks into spaces.</li>
<li>Choose Save style, then Try sample to compare the result with Original without using the microphone. These edits run on your device, even with AI cleanup off.</li>
<li>Open Release notes in Settings or from the update prompt to see what changed before installing an update.</li>
</ul>
</section>

<section class="hub-section legal-text legal-text-body" aria-labelledby="dictation-0-3-17">
<p class="home-kicker">Version 0.3.17 · December 13, 2026</p>
<h2 id="dictation-0-3-17">Speak punctuation and line breaks</h2>
<ul>
<li>Choose Commands, turn on Use commands and choose Save commands. Say “dictation” before each instruction. For example, “Ready dictation question mark” becomes “Ready?”</li>
<li>Say “dictation new paragraph” to leave a blank line or “dictation bullet” before each list item. Choose Original to compare the result with your spoken words.</li>
</ul>
</section>

<section class="hub-section legal-text legal-text-body" aria-labelledby="dictation-0-3-16">
<p class="home-kicker">Version 0.3.16 · December 13, 2026</p>
<h2 id="dictation-0-3-16">Save spellings and skip unnecessary cleanup</h2>
<ul>
<li>Choose Vocabulary to save up to 50 spellings on this device. For example, turn “triton ai” into “TritonAI.”</li>
<li>Dictation skips the extra AI request for text with punctuation or numbers. For simple sentences, the model can approve an initial capital and a final period.</li>
</ul>
</section>

<section class="hub-section legal-text legal-text-body" aria-labelledby="dictation-0-3-15">
<p class="home-kicker">Version 0.3.15 · December 13, 2026</p>
<h2 id="dictation-0-3-15">Check where your text went</h2>
<p>Dictation checks the insertion point in more chat and web editors. If it cannot confirm an insertion, check the destination before pasting to avoid a duplicate.</p>
</section>

<section class="hub-section legal-text legal-text-body" aria-labelledby="dictation-0-3-14">
<p class="home-kicker">Version 0.3.14 · December 13, 2026</p>
<h2 id="dictation-0-3-14">Check your setup</h2>
<p>Setup stays responsive while Dictation checks the microphone list. Choose Setup &amp; diagnostics to check your connection, microphone, shortcut and text insertion.</p>
</section>
