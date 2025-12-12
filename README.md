<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1Brx8GWo9DIrLM3r5dz33b52VG-euWkin

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Testing

- **Build check:** `npm run build`
- **Manual QA (recommended):**
  1. Start the dev server with `npm run dev` and open the app in your browser.
  2. Open the **Paediatric Vitals (KKM)** tool and enter test ages in hours, days, months, and years to confirm the interpreter shows the correct banding and interpretation.
  3. Use the **Dose & Dilution** helper to convert a sample value from mg to mcg and back, and confirm dilution calculations render without errors.
