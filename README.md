# 🌿 Xgo Plant Care Helper — v1000.0

Educational plant care in one phone-first page: watering, sunlight, soil
and common problems, plus your own plant log and watering reminders saved
on your device. Styled after Xgo SpaceX Live Watch — left spacey 3D icon
rail, big transparent 3D watermark behind the title, smaller clearer font.

**Subscription: A$20/month · Phone-first · Single-file (`index.html`) ·
Works offline · Preview only — not published

## Features

- **Labelled SVG picture diagram — 4 steps**: 1 Check soil · 2 Water
  slowly · 3 Light · 4 Drain & observe. Tap a step button and the picture
  highlights it with an explanation.
- **Plant type picker** — leafy houseplant, succulent / cactus, herb,
  fern, snake plant: general water / light / soil starting points.
- **Watering** — finger-check checker (dry / slightly moist / wet) and a
  rough water-amount estimator from pot diameter and plant thirst.
- **Sunlight** — light-level checker (bright indirect, direct, medium,
  low) plus a tick-off light-habits checklist with progress bar.
- **Soil & pots** — general mix ratios by volume with bars for leafy,
  succulent, herb and fern, plus a drainage checklist with progress bar.
- **Common problems** — yellow leaves, brown tips, drooping, spots,
  tiny insects / webbing, leggy growth: possible causes to check and
  gentle first steps.
- **My Plants log & reminders** — add plants (name, type, check every
  X days, last watered), see due / overdue labels sorted by next check,
  mark "Watered today", delete, clear all, and copy the log as a backup.
  Saved in browser localStorage (`xgo-plant-care-v1000`) on this device
  only. Manual, in-app reminders — no account, no cloud, no push
  notifications.
- **Help** — FAQ accordions on reminders, storage, unhappy plants, and
  kids / pets safety.

Every button works: rail navigation, step / plant / moisture / light /
soil / symptom pickers, estimator, checklists and resets, log add /
watered / delete / clear / copy, and FAQ toggles. User plant names are
HTML-escaped. Respects `prefers-reduced-motion`.

## Honest limits

This is a **general educational guide, not expert diagnosis**. It cannot
see your plant, identify species or pests from a photo, test your soil,
or know your home's light and temperature. Varieties and homes differ —
check the soil with your finger, change one thing at a time, and ask a
local nursery or plant expert if a plant keeps declining, especially for
valuable, edible or pet-sensitive plants. It does not identify toxic
plants. Reminders only appear when you open the app; clearing browser
data can erase the log, so keep a copied backup.

## Run / test

Open `index.html` in any modern browser (no server, no internet needed).

```sh
node test.js
```

## Licence

All Rights Reserved. Please ask first before copying or reusing; pull
requests only, and the owner merges.

## 👑 Subscribe — A$20/month (Stripe or PayPal, subscription only)

- **Subscribe with Stripe — A$20/month:** live now — [subscribe safely on Stripe](https://buy.stripe.com/7sY14nbvdgUp8IebJM33W00) (pay only on Stripe checkout).
- **Subscribe with PayPal — A$20/month:** checkout being set up by the owner (not live yet, no payment taken here).
- Subscription only — no one-off purchase. Software package + app included; cancel any time with Stripe (or PayPal once live).
- Pay only on Stripe or PayPal checkout — never by bank transfer, gift card or code. No card details are entered in this app.
- PayPal subscription checkout is still being set up by the owner; the Stripe link above is the live checkout. Owner bank/tax setup stays inside Stripe/PayPal only — never in chat or this repo.

