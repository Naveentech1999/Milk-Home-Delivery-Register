# Milk Home Delivery Register

Responsive React + TypeScript + Bootstrap 5 app for household monthly milk subscriptions. Firebase Authentication (Email/Password) and Cloud Firestore are used for persistence.

## Run locally
```bash
npm install
cp .env.example .env.local
npm run dev
```
Build with `npm run build`; preview with `npm run preview`.

## Deploy to Vercel
1. Import this repository in Vercel.
2. Framework preset: Vite; build command: `npm run build`; output directory: `dist`.
3. Add the `VITE_FIREBASE_*` variables from `.env.example` in Vercel Project Settings → Environment Variables.
4. Deploy and add the Vercel domain in Firebase Authentication → Settings → Authorized domains.

## Firebase collections
`customers`, `monthlyRegisters`, `monthlyBills`, and `payments`.

## Billing notes
The app calculates regular milk using daily quantity × actual calendar days × unit price. Previous-month absence, extra milk and returned packet entries are used as bill adjustments. Draft bill creation, payment allocation and advance-ledger handling still require further testing before production use.

## Security
Configure least-privilege Firestore rules and approved staff access before entering real customer data. Never place service-account credentials in frontend code.