---
title: TritonAI Dictation
slug: tritonai-dictation
summary: Hold a key, speak, and your words appear at the cursor on a Mac or Windows computer. A UC-hosted model transcribes the speech through the TritonAI Gateway.
buildPath: TritonAI program pilot
status: Pilot
owner: TritonAI program
lastReviewed: 2026-12-13
audiences: [staff, faculty, researchers]
source: TritonAI Dictation public pilot release notes and setup instructions, reviewed December 13, 2026
measurementPeriod: Public pilot releases, December 2026
dataClassification: Public description; the app sends dictated audio and text only to the TritonAI Gateway and requests UC-hosted models with cloud fallback turned off. Use follows the data limits of your Gateway approval.
canonicalUrl: /use-cases/tritonai-dictation.html
relatedSlides: []
humanOversight: You review the text in the field or in the app. Dictation never submits the field for you, and a result it cannot confirm is held for your review.
measurableOutcome: Pilot installs and feedback from pilot users on insertion reliability, results held for review and supported editors.
featured: false
primaryGuidance:
  kicker: Mac and Windows pilot
  title: See Dictation in action
  description: Follow a silent example, find your keyboard shortcut and get the instructions to install Dictation with TritonAI Harness.
  links:
    - label: Explore TritonAI Dictation
      href: /dictation/
stats:
  - { value: "2", label: "Desktop platforms", sub: "Apple silicon Mac and Windows x64" }
  - { value: "UC-hosted", label: "Speech and cleanup models", sub: "Cloud fallback turned off" }
  - { value: "2 min", label: "Result kept for review", sub: "No transcript history" }
toolHighlights: ["Dictation at the cursor", "In-app review", "Optional AI cleanup", "Install from a Harness prompt"]
screenshots:
  - src: /_images/use-cases/tritonai-dictation-setup.webp
    alt: Setup and diagnostics on Mac showing a connected Gateway, microphone selector, keyboard shortcut check and Test insertion button
    caption: Check your connection and microphone in Setup & diagnostics. You can also test your shortcut without recording.
  - src: /_images/use-cases/tritonai-dictation-review.webp
    alt: TritonAI Dictation window showing a finished transcript of a sample sentence with Cleaned and Original views, a Copy text button and a two-minute countdown
    caption: A sample sentence in the review view. You can compare the cleaned and original text before copying it.
resourceLinks:
  - label: Read the pilot instructions
    href: https://github.com/bpollak/tritonai-dictation
    description: Setup prompt, first-use steps, supported platforms and upgrade notes for the current pilot release.
  - label: Read Dictation release notes
    href: /developer-apis/dictation-release-notes.html
    description: Read what changed and how to update on Mac or Windows.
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

**Check your setup**

Open **Settings → Setup & diagnostics** and select **Choose a microphone or run checks**.

1. Choose **Check connection** to verify that your Gateway key has access to speech recognition and AI cleanup. If you do not have a saved connection, choose **Connect**.
2. Choose a microphone or keep the system default. Your choice lasts until you quit. **Check mic** shows the input level for up to ten seconds without saving or sending audio.
3. Try the shortcut shown in the window. Look for **Detected**. The shortcut will not record while Setup is open.
4. To try a sample sentence, choose **Test insertion**. Click in a blank text field in another app and use your shortcut within 30 seconds. Check the field, then choose **Done** in Dictation.

**How to dictate**

1. Click in a text field in the application where you are working.
2. Hold the shortcut. It is Right Option on a Mac and F8 on Windows unless you change it. A small indicator shows that Dictation is listening.
3. Speak in your chosen language and release the key. English is the default. The text appears at the cursor.

Allow microphone access when prompted. To insert text in another app, turn on **Insert at the cursor in other apps** in Settings. On a Mac, allow Dictation in **System Settings → Privacy & Security → Accessibility**. Setup includes links to the permission settings.

The home screen shows your saved shortcuts. Select a shortcut to change it in Settings. **Edit selection** appears when Voice editing is on and the app has permission to read the selection.

Dictation never submits the field for you. If it cannot confirm that the text reached the field, it holds the result for you to review in the app and does not insert it a second time. Check the field before you copy the result, because the text may already be there. Ordinary dictation skips password fields, read-only fields and selected text. You can also open the app, choose **Dictate here**, and review the transcript there before you copy it.

**Choose how Dictation writes**

Open **Settings**. Choose a section on the left, or use the menu at the top if your window is small.

- **Dictation** lets you choose a key and decide whether to hold it down or press it twice. Turn on **Insert at the cursor in other apps** to put text where you are typing. Turn it off to review your words in Dictation and copy them yourself.
- **Speech & editing** lets you choose a spoken language and turn on the voice editing shortcut.
- **Writing style** shows a sample sentence as you change each option. **Remove filler words** drops sounds like “um.” **Remove false starts** changes “we should, we should go” to “we should go.” The preview uses an example on your device and leaves your microphone off.
- **App formatting** lets you choose a different writing style for each supported app.
- **Vocabulary** lets you teach Dictation how to spell names and phrases.
- **Text shortcuts** lets you save a message and insert it by saying a few words.
- **Voice commands** lets you speak punctuation and line breaks. Turn on **Use commands** and say “Ready dictation question mark” to write “Ready?”
- **Setup & diagnostics** lets you manage your TritonAI connection and open the microphone and permission checks.
- **About & updates** has the guide, release notes and links to the privacy statement and terms of use.

In **Writing style**, choose **Email** for a blank line after a greeting, **Chat** to drop the last period in a short message or **Document** to add a capital letter and a final period to a simple sentence. **Automatic by app** matches the app where you use the shortcut, such as Outlook, Teams or Word. For webmail, choose **Email** yourself.

Choose **Save settings** once to keep your changes across sections. **Cancel** discards them.

**Edit selected text by voice**

1. In **Settings → Speech & editing**, turn on **Voice editing** and choose **Save settings**. Voice editing starts off. You can change the **Editing key** here. Choose a different key from the one you use for dictation. If you saved an editing key, Dictation keeps it. On a Mac, allow Accessibility access.
2. Select text in any app that lets Dictation read and replace your selection. Tap your editing key once. The default is **Right Command** on Mac (the ⌘ key just to the right of the space bar) or **F9** on Windows. If you already use that key for dictation, check **Editing key** in Settings. Wait for the timer.
3. Say “Make this shorter” or “Translate this into Spanish.” Tap the same key again to stop. The TritonAI Gateway receives your recording, selected text and spoken instruction even if AI cleanup is off. Use only text you are allowed to send.
4. Keep the text selected and stay in that app. Dictation replaces just those words. Check the result before sending. To undo the edit, press **Command + Z** on Mac or **Ctrl + Z** on Windows in the same app. Undo depends on the editor.

To see each change first, turn on **Review before replacing** in **Settings → Speech & editing**. Choose **Accept**, **Try again** or **Cancel**.

If the field or selection changes, Dictation skips the replacement. Some editors cannot replace selected text. If you see **Check app**, check the original field before copying the edit from Dictation. The result clears after two minutes.

**Choose the language you speak**

In **Settings → Speech & editing**, choose English, Spanish or French and save. This sets the language of your speech, including editing instructions. English is the default. Spanish and French keep the original transcription unless you choose **AI prompt**. English cleanup, vocabulary and voice commands stay saved for when you switch back.

**Organize an AI prompt**

Choose **AI prompt** under **Writing style** or for one app under **App formatting**. Say “Draft an email. Context: orientation starts Friday. Keep it brief.” Dictation groups the request under Task, Context and Requirements on your device. It leaves simple requests alone. Review your prompt in the destination app before sending it.

**Start Dictation when you sign in**

Open **Settings → Setup & diagnostics**, turn on **Launch at login** and choose **Save settings**. The next time you sign in, look for Dictation in the Mac menu bar or Windows system tray. It checks for updates and checks your saved connection if you have one. It leaves the microphone off. Turn the switch off and save again to stop automatic startup.

**Choose a format for one app**

In **Settings → App formatting**, choose an app, then a format. For example, choose **Chat** for Teams and **Email** for Outlook. Check the example and choose **Save settings**. Use your dictation shortcut with **Insert at the cursor in other apps** turned on. A browser choice applies to every tab.

Choose **No extra formatting** to skip formatting in one app. Choose **Use writing style** and save to remove the exception. Apps without an exception follow the choice in **Writing style**.

**Use a saved message**

In **Settings → Text shortcuts**, enter a name like “my introduction” and the message you want to insert. Choose **Save settings**. Start dictating, say just “insert my introduction” and stop. If you say it as part of a longer sentence, Dictation writes the words you said.

You can save up to 20 shortcuts. Each message can be up to 1,500 characters. Choose **Remove** and **Save settings** to delete one. Keep private details out of saved messages.

**Correct yourself as you speak**

In **Settings → Writing style**, turn on **Use spoken corrections**. Say “Let’s meet Tuesday, actually Wednesday” or “Let’s meet Tuesday, I mean Wednesday” to get “Let’s meet Wednesday.” It works with days, months and parts of the day. It leaves names and amounts alone. Choose **Original** to check a change.

**Dictate a longer message**

In **Settings → Dictation**, turn on **Record for up to 5 minutes**. Choose **Press to start and stop** if you want to let go of the key while speaking. If you reach the limit, open Dictation and choose **Send clip** or **Discard** within 60 seconds. Check long transcripts for missed words. If only part of the text appears in another app, check the field before you paste a copy.

**Teach Dictation a spelling**

Turn on **Use UC San Diego spellings** in **Vocabulary** for campus names like TritonAI, UCPath and Geisel Library. If you save your own spelling for the same phrase, Dictation uses yours.

Choose **Vocabulary** on the main screen or in **Settings**. Under **When you see**, enter the words as they appear in your transcript, such as “triton ai”. Under **Write instead**, enter “TritonAI”. Choose **Save settings**. The next time those words appear together, Dictation uses your spelling. Choose **Original** to compare the result with the speech transcript.

**What happens to your words**

- Audio is held in memory while you speak. The limit is one minute unless you choose five minutes. A recording that reaches the cap asks for confirmation before it is sent.
- Speech goes to a UC-hosted speech-to-text model through the TritonAI Gateway. Cloud fallback is turned off.
- Voice editing sends your selected passage and instruction to a UC-hosted model for a suggested edit.
- In English, **Dictate here** has AI cleanup on by default. The shortcut skips it by default. Dictation skips a second request for text with punctuation or numbers. For plain, unpunctuated speech, a second UC-hosted model can approve an initial capital and a final period. Dictation applies those changes on your device.
- **App formatting** lets you choose a different writing style for each supported app.
- **Vocabulary** lets you save up to 50 phrases on this device. Dictation applies your spellings after transcription and any cleanup, even when you use the shortcut. It never sends the list to the Gateway.
- Dictation saves text shortcuts in plain text on this device. It applies shortcuts and spoken corrections locally. It does not send your list of shortcuts or saved messages to the Gateway.
- The app keeps no transcript history. A finished result clears after two minutes.
- A Gateway key you enter in the app is stored in the macOS Keychain or Windows Credential Manager.
- The app checks GitHub for a newer version at launch and once a day. Those requests carry no key, audio or text.

Use Dictation only for information your Gateway approval covers. See the [data requirements](/about/trust-architecture.html#protection-levels).

## Where the pilot stands

Dictation is an early pilot, and parts of it will change.

- It runs on Apple silicon Macs with macOS 13 or newer and on Windows x64 computers with WebView2.
- The Mac app is signed with Developer ID and notarized by Apple. The Windows build is unsigned. Device policy may block installation. If it does, leave those protections in place.
- On Windows, live microphone capture and key entry have not yet been tested on a physical device. Dictation has not been tested on a managed device.
- Dictation supports English, Spanish and French. Some managed or custom editors may not accept inserted text.

To try it, you need TritonAI Harness and your own Gateway key. Follow the pilot instructions to add the installer skill, then ask Harness to “Install TritonAI Dictation.” Harness downloads the verified installer and opens the app. After that, Dictation runs on its own, so you can quit Harness and keep dictating. Read the [Dictation release notes](/developer-apis/dictation-release-notes.html) to see what changed. When **Update available** appears, choose **Download and Install**. You can also open **Settings**, choose **About & updates** and select **Check for updates**. In older versions, look at the bottom of Settings.
