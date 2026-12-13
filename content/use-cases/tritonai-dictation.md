---
title: TritonAI Dictation
slug: tritonai-dictation
summary: Hold a key, speak, and your words appear at the cursor on a Mac or Windows computer. A UC-hosted model transcribes the speech through the TritonAI Gateway.
buildPath: TritonAI program pilot
status: Pilot
owner: TritonAI program
lastReviewed: 2026-12-13
audiences: [staff, faculty, researchers]
source: TritonAI Dictation public pilot releases through 0.3.12 and setup instructions, reviewed December 13, 2026
measurementPeriod: Public pilot releases, December 2026
dataClassification: Public description; the app sends dictated audio and text only to the TritonAI Gateway and requests UC-hosted models with cloud fallback turned off. Use follows the data limits of your Gateway approval.
canonicalUrl: /use-cases/tritonai-dictation.html
relatedSlides: []
humanOversight: You review the text in the field or in the app. Dictation never submits the field for you, and a result it cannot confirm is held for your review.
measurableOutcome: Pilot installs and feedback from pilot users on insertion reliability, results held for review and supported editors.
featured: false
stats:
  - { value: "2", label: "Desktop platforms", sub: "Apple silicon Mac and Windows x64" }
  - { value: "UC-hosted", label: "Speech and cleanup models", sub: "Cloud fallback turned off" }
  - { value: "2 min", label: "Result kept for review", sub: "No transcript history" }
toolHighlights: ["Dictation at the cursor", "In-app review", "Optional AI cleanup", "Install from a Harness prompt"]
screenshots:
  - src: /_images/use-cases/tritonai-dictation-recording.webp
    alt: TritonAI Dictation window showing a four-second recording in progress with Stop and Cancel buttons and a Connected status
    caption: While you speak, the app shows the elapsed time and a level meter. Audio stays in memory until you stop.
  - src: /_images/use-cases/tritonai-dictation-transcript.webp
    alt: TritonAI Dictation window showing a finished transcript of a sample sentence with Cleaned and Original views, a Copy text button and a two-minute countdown
    caption: A sample sentence in the review view. You can compare the cleaned and original text before copying it.
resourceLinks:
  - label: Read the pilot instructions
    href: https://github.com/bpollak/tritonai-dictation
    description: Setup prompt, first-use steps, supported platforms and upgrade notes for the current pilot release.
  - label: Get a Gateway key
    href: /developer-apis/start.html#request-access
    description: Dictation connects with your own TritonAI Gateway key. The installer contains no key.
  - label: Explore TritonAI Harness
    href: /developer-apis/harness.html
    description: Harness installs Dictation from a prompt. Dictation then runs on its own and installs its own updates.
  - label: Privacy Statement
    href: /developer-apis/dictation-privacy.html
    description: What the app records, what it sends to the Gateway, what stays on your computer and the permissions it uses.
  - label: Terms of Use
    href: /developer-apis/dictation-terms.html
    description: Who may use the pilot, appropriate use and what to expect from pilot software.
---

## Why it was built

A lot of everyday writing starts as something you could say out loud: notes after a meeting, a reply to a long email, the first draft of a message. TritonAI Dictation lets you speak into the text field you are already using. It is also a small example of what a desktop tool can do with a Gateway key and two UC-hosted models.

## How it works

1. Click in a text field in the application where you are working.
2. Hold the shortcut. It is Right Option on a Mac and F8 on Windows unless you change it. A small indicator shows that Dictation is listening.
3. Speak in English and release the key. The text appears at the cursor.

Before the shortcut works, allow microphone access and turn on **Insert at the cursor in other apps** in Settings. On a Mac, also allow TritonAI Dictation under Privacy & Security, Accessibility.

Dictation never submits the field for you. If it cannot confirm that the text reached the field, it holds the result for you to review in the app and does not insert it a second time. Check the field before you copy the result, because the text may already be there. Dictation leaves password fields, read-only fields and selected text alone. You can also open the app, choose **Start dictation**, and review the transcript there before you copy it.

Here is what happens to your words.

- Audio is held in memory while you speak. Recording is capped at 60 seconds. A recording that reaches the cap asks for confirmation before it is sent.
- Speech goes to a UC-hosted speech-to-text model through the TritonAI Gateway. Cloud fallback is turned off.
- AI cleanup is on by default and uses a second UC-hosted model. You can turn it off. For ordinary prose it can only capitalize the start of a sentence and add a final period. If cleanup would change anything else, you get the original text.
- The app keeps no transcript history. A finished result clears after two minutes.
- A Gateway key you enter in the app is stored in the macOS Keychain or Windows Credential Manager.
- The app checks GitHub for a newer version at launch and once a day. Those requests carry no key, audio or text.

Use Dictation only for information your Gateway approval covers. See the [data requirements](/about/trust-architecture.html#protection-levels).

## Where the pilot stands

Dictation is an early pilot, and parts of it will change.

- It runs on Apple silicon Macs with macOS 13 or newer and on Windows x64 computers with WebView2.
- The Mac app is signed with Developer ID and notarized by Apple. The Windows build is unsigned. Device policy may block installation. If it does, leave those protections in place.
- On Windows, live microphone capture and key entry have not yet been tested on a physical device. Dictation has not been tested on a managed device.
- Dictation works in English. Some managed or custom editors may not accept inserted text.

To try it, you need TritonAI Harness and your own Gateway key. Follow the pilot instructions to add the installer skill, then ask Harness to “Install TritonAI Dictation.” Harness downloads the verified installer and opens the app. After that, Dictation runs on its own, so you can quit Harness and keep dictating. When a new version is available, choose Download and Install in the app.
