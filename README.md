# Milk Home Delivery Register

A responsive milk delivery register built with Bootstrap 5, Firebase Authentication and Cloud Firestore. It is a static web app and can be deployed directly to Vercel from this GitHub repository.

## Deploy to Vercel
1. Import this GitHub repository in Vercel.
2. Framework preset: **Other** (static site).
3. Build command: leave blank.
4. Output directory: `.`
5. Deploy.

## Firebase setup
- Firebase project: `milk-home-delivery-6b075`
- Enable **Authentication → Email/Password**.
- Create staff login accounts in Firebase Authentication.
- Create/enable Cloud Firestore.
- Add your Vercel domain under Authentication → Settings → Authorized domains.
- Configure Firestore security rules before using real customer data. Do not allow unrestricted public reads or writes.

## Included
- Email/password sign-in
- Customer registration and pause/activate
- Monthly delivery register (unmarked / delivered / absent)
- Payment recording and history
- Monthly estimate dashboard

## Important limitations
This is an initial working foundation, not a production-ready accounting system. Monthly estimates currently do not calculate prior-month absence credits, extra milk, packet returns, advance allocation, or invoice settlement. Add role-based Firestore rules and test all billing calculations before using it for actual customer accounts.