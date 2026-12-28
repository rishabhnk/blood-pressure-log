# Blood pressure log

A home blood pressure diary in English and Spanish that runs in a phone's browser. **This is a test version, not a medical device, and it is not monitored by anyone.**

- Readings stay in the browser on the phone. There are no accounts and no server that receives them. They can be erased in Settings.
- Readings are typed in from the monitor.
- Reminders: patients choose the times and days, then add them to the phone calendar as a file.
- "My doctor" makes a summary as a QR code, PDF or text.
- The warning at 180/120 or above needs approval by a clinician before patient use.

The whole app is `index.html`. Bundled: [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) and [jsPDF](https://github.com/parallax/jsPDF) (both MIT; qrcode-generator is Copyright (c) 2009 Kazuhiko Arase), and the [Public Sans](https://github.com/uswds/public-sans) font (SIL OFL 1.1).
