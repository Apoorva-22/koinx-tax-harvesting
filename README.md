# KoinX Tax Loss Harvesting Assignment

A responsive **Tax Loss Harvesting** web application built as part of the KoinX Frontend Internship assignment.

The application allows users to simulate tax loss harvesting by selecting crypto holdings and instantly viewing updated post-harvesting capital gains along with estimated savings.

---

## Live Demo

```txt
https://koinx-tax-harvesting-zeta.vercel.app/
```
---

## GitHub Repository

```txt
https://github.com/Apoorva-22/koinx-tax-harvesting
```

---

## Tech Stack

- Next.js 16
- React
- TypeScript
- Tailwind CSS
- shadcn/ui

---

## Features

### Capital Gains Summary

Displays:

### Pre Harvesting

- Short-Term profits
- Short-Term losses
- Net short-term gains
- Long-Term profits
- Long-Term losses
- Net long-term gains
- Realised capital gains

### After Harvesting

Updates instantly based on selected holdings:

- Short-Term gains/losses
- Long-Term gains/losses
- Realised capital gains
- Estimated tax savings

---

## Holdings Table

Displays:

- Asset logo
- Asset name
- Symbol
- Total holdings
- Average buy price
- Current price
- Short-term gain
- Long-term gain
- Amount to sell

---

## Selection Controls

- Individual row selection
- Select all / deselect all
- Real-time recalculation

---

## Responsive Design

Works across:

- Desktop
- Tablet
- Mobile

---

## Mock APIs

Mocked locally inside the project.

### Holdings

```txt
src/mock/holdings.ts
```

### Capital Gains

```txt
src/mock/api.ts
```

---

## Folder Structure

```txt
src
├── app
├── components
│   └── dashboard
├── hooks
├── lib
├── mock
└── types

components
└── ui
```

---

## Local Setup

Clone repo:

```bash
git clone https://github.com/Apoorva-22/koinx-tax-harvesting.git
cd koinx-tax-harvesting
```

Install dependencies:

```bash
npm install
```

Run locally:

```bash
npm run dev
```

Build production:

```bash
npm run build
```

Open:

```txt
http://localhost:3000
```

---

## Assumptions

- APIs are mocked locally.
- Amount to sell equals total holdings when selected.
- Capital gains update instantly on selection.
- Estimated tax savings appears only when post-harvesting realised gains are lower than pre-harvesting.

---

## Build Verification

Production build passes successfully.

```bash
npm run build
```

---

## Deliverables Completed

- Responsive UI
- Tax summary cards
- Holdings table
- Checkbox selection
- Dynamic harvesting calculation
- Mock APIs
- Deployment on Vercel

---

## Author

Apoorva Sharma
