# Blood pressure log

A home blood pressure diary in English and Spanish that runs in a phone's browser. **This is a test version, not a medical device, and it is not monitored by anyone.**

- Readings stay in the browser on the phone. There are no accounts and no server that receives them. They can be erased in Settings.
- Readings are typed in from the monitor.
- Patients choose how often to check. The Home screen shows when a reading is due. There are no alerts when the app is closed.
- Backup and restore use a file the patient keeps.
- Clinic staff can make a setup code (Settings) that carries a goal, schedule and language, never patient data.
- "My doctor" makes a summary as a QR code, PDF or text.
- The screen at 180/120 or above needs approval by a clinician before patient use. A low-reading screen (below 90/60) is written but switched off (`LOW_ON`) until approved.

The whole app is `index.html`. Bundled: [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) and [jsPDF](https://github.com/parallax/jsPDF) (both MIT; qrcode-generator is Copyright (c) 2009 Kazuhiko Arase), and the [Public Sans](https://github.com/uswds/public-sans) font (SIL OFL 1.1).
