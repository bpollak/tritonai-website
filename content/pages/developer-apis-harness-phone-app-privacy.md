---
title: TritonAI Harness Chat Privacy Statement
path: /developer-apis/harness-phone-app-privacy.html
description: How the TritonAI Harness Chat iPhone app handles your requests, what it stores on your phone, and which permissions it uses.
eyebrow: Build with TritonAI
lastReviewed: 2026-12-05
audiences: [staff, faculty, researchers, developers]
owner: TritonAI
source: "TritonAI Harness Chat 1.4 privacy manifest and in-app permission descriptions; TritonAI Harness Privacy Statement"
canonicalUrl: /developer-apis/harness-phone-app-privacy.html
relatedSlides: [platform-architecture, Citizen Developer Ecosystem]
landingHub: true
bannerImage: /_images/hero-abstract/build.webp
bannerPosition: center
bannerMode: abstract
---

<section class="hub-section hub-section-intro" aria-labelledby="phone-privacy-intro-heading">
<div class="row hub-split hub-split-align-center">
<div class="col-md-8 hub-split-copy">
<p class="home-kicker">Privacy statement</p>
<h2 id="phone-privacy-intro-heading">Privacy in TritonAI Harness Chat</h2>
<p class="hub-lede">TritonAI Harness Chat connects your iPhone to TritonAI Harness running on your own Mac or PC. What you type, dictate, or attach goes from your phone to that computer, and the answers come back the same way.</p>
<p>This statement covers the iPhone app. The <a href="/developer-apis/harness-privacy.html">TritonAI Harness Privacy Statement</a> describes what your computer does with a request.</p>
</div>
<div class="col-md-4">
<aside class="hub-note-card">
<strong>No analytics, advertising, or tracking</strong>
<span>The only thing the app sends anywhere other than your own computer is a push token, and only if you allow notifications. Notification titles are encrypted so only your phone can read them.</span>
</aside>
</div>
</div>
</section>

<section class="hub-section hub-section-sand hub-full-bleed" aria-labelledby="phone-privacy-data-heading">
<div class="container">
<div class="hub-heading">
<p class="home-kicker">Your information</p>
<h2 id="phone-privacy-data-heading">Where your requests go</h2>
</div>
<div class="row hub-action-grid">
<div class="col-md-4">
<article class="panel panel-default hub-action-card">
<span class="glyphicon glyphicon-transfer" aria-hidden="true"></span>
<h3>Between your phone and your computer</h3>
<p>Requests, attached photos, and answers travel between your phone and the computer you connected, over the network the two share. The app does not send them anywhere else.</p>
</article>
</div>
<div class="col-md-4">
<article class="panel panel-default hub-action-card">
<span class="glyphicon glyphicon-phone" aria-hidden="true"></span>
<h3>Stored on your phone</h3>
<p>The app keeps a copy of the chats you start on the phone, any messages waiting to send, and a connection key for your computer. The key is held in the iPhone keychain. For a chat from your computer it keeps only the title and the project name. What is in that chat is loaded from your computer while you have it open.</p>
</article>
</div>
<div class="col-md-4">
<article class="panel panel-default hub-action-card">
<span class="glyphicon glyphicon-trash" aria-hidden="true"></span>
<h3>Removing it</h3>
<p>Choosing Disconnect in the app's Settings, or deleting the app, removes the conversation and the connection key from your phone. Records on your computer are managed in TritonAI Harness.</p>
</article>
</div>
</div>
</div>
</section>

<section class="hub-section" aria-labelledby="phone-privacy-notifications-heading">
<div class="hub-heading">
<p class="home-kicker">Notifications</p>
<h2 id="phone-privacy-notifications-heading">What notifications share</h2>
<p>If you allow notifications, the app sends a push token to a small relay service run for this app. A push token is a random code Apple gives the app on your phone so notifications can reach it. It is not your phone number.</p>
<p>The relay stores the token next to a scrambled ID for your computer and uses it only to tell Apple to show a notification. A notification says that a request finished, needs your approval, or has an update.</p>
<p>Your computer can add a short title for the request, such as "Agenda for Monday's staff meeting". The title is encrypted on your computer with a key that only your computer and your phone hold, so the relay and Apple cannot read it. Your phone decrypts it and shows it in the notification. Two identifiers are encrypted the same way, one for the chat and one for the step that is waiting, so that tapping the notification opens the right chat. A notification never includes the answer. If you answer Yes, once or No from a notification, your answer goes from your phone to your computer, not through the relay. To stop the phone from showing the title, turn off "Show what it is about" in the app's Settings.</p>
<p>Turning off Notifications in the app's Settings removes the token from the relay.</p>
</div>
</section>

<section class="hub-section" aria-labelledby="phone-privacy-permissions-heading">
<div class="hub-heading">
<p class="home-kicker">Permissions</p>
<h2 id="phone-privacy-permissions-heading">What the app asks to use</h2>
<p>Each permission is requested the first time you use the feature that needs it.</p>
</div>
<div class="row hub-action-grid">
<div class="col-md-6">
<article class="panel panel-default hub-action-card">
<span class="glyphicon glyphicon-camera" aria-hidden="true"></span>
<h3>Camera and photos</h3>
<p>The camera scans the pairing code on your computer. The camera and photo library are also used when you choose to attach a photo to a request.</p>
</article>
</div>
<div class="col-md-6">
<article class="panel panel-default hub-action-card">
<span class="glyphicon glyphicon-volume-up" aria-hidden="true"></span>
<h3>Microphone and speech recognition</h3>
<p>These are used for dictation when you tap the microphone. Where your iPhone supports it, speech is turned into text on the device.</p>
</article>
</div>
<div class="col-md-6">
<article class="panel panel-default hub-action-card">
<span class="glyphicon glyphicon-signal" aria-hidden="true"></span>
<h3>Local network</h3>
<p>Local network access lets the app reach TritonAI Harness on your computer.</p>
</article>
</div>
<div class="col-md-6">
<article class="panel panel-default hub-action-card">
<span class="glyphicon glyphicon-play-circle" aria-hidden="true"></span>
<h3>Demo</h3>
<p>The built-in demo uses sample answers stored in the app. It does not connect to a computer or use your calendar, mail, or files.</p>
</article>
</div>
</div>
</section>

<section class="hub-section hub-subscribe" aria-labelledby="phone-privacy-contact-heading">
<div class="row hub-split hub-split-align-center">
<div class="col-md-8">
<p class="home-kicker">Governance contact</p>
<h2 id="phone-privacy-contact-heading">Questions about privacy and data use</h2>
<p>Use of TritonAI Harness, including from the phone app, follows the UC protection levels described in the TritonAI Harness Privacy Statement. For questions, contact the service team.</p>
</div>
<div class="col-md-4 hub-subscribe-action">
<a class="btn btn-primary btn-lg" href="mailto:tritonai@ucsd.edu">Email TritonAI team</a>
</div>
</div>
</section>
