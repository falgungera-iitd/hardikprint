# Findings — Research, Discoveries & Constraints

---

## Codebase Audit — premium-print-partner (2026-03-07)

### Stack Confirmed
- React 18 + Vite + TypeScript + Tailwind CSS + shadcn/ui + Framer Motion
- Package manager: Bun
- No .env file — no backend or external integrations active in iteration 1
- Quote form submits locally only (navigate to /thank-you on validate) — NO data persistence

### Pages Audited
| Page | Notes |
|---|---|
| Index.tsx | Hero, Stats, Story, Products grid, Why Choose, Technology, Process, Clients, Guarantees, Quote Form, CTA |
| About.tsx | Hero, Story (2 paragraphs), Values (4 cards), Facility gallery (3 images), CTA |
| Products.tsx | Hero, filter tabs, 12-product grid, PDF Catalog CTA |
| Clients.tsx | Hero, 18-slot logo grid (all placeholders), 3 testimonials, CTA |
| Contact.tsx | Contact info cards (Phone/Email/Address/Hours), QuoteForm, WhatsApp button, map placeholder |
| ThankYou.tsx | Confirmation + 24hr response message + Call/WhatsApp CTAs |
| PrivacyPolicy, TermsOfService, CookiePolicy | Boilerplate legal pages |
| NotFound.tsx | 404 page |

### Components Audited
| Component | Notes |
|---|---|
| QuoteForm.tsx | 9 fields: name* mobile* company email product quantity paperType timeline message. Validates on submit. On success: navigate to /thank-you. NO API call. |
| Header.tsx | Fixed. Transparent → ivory/blurred on scroll (>20px). Mobile hamburger menu. Nav: Home/About/Products/Clients/Contact. CTA: "Get a Quote" → /contact |
| Footer.tsx | 4 columns: Brand desc / Quick Links / Legal / Contact details |
| AnimateIn.tsx | Framer Motion scroll wrapper. Variants: fadeUp/scaleIn/fadeIn/slideLeft/slideRight |
| FloatingWidget.tsx | Fixed bottom-right WhatsApp bubble. Expands "Chat on WhatsApp" label on hover. |
| ExitIntentPopup.tsx | Triggered once on mouseleave (clientY < 10). Shows QuoteForm in modal. |
| Layout.tsx | Wraps all pages with Header + Footer + FloatingWidget |

### Design Tokens (Iteration 1 — superseded by brand guidelines)
- deepblack: navy (#0f1b2d approx)
- ivory: warm off-white
- copper: amber/gold accent
- Fonts: Cormorant Garamond (display) + DM Sans (body)
- CSS custom props: --shadow-card, --shadow-elevated, --gradient-hero, bg-subtle-pattern (dot grid)

### Known Placeholders (must be replaced before go-live)
- Phone: +91 98765 43210
- WhatsApp: +91 98765 43210
- Email: info@hardikoverseas.com
- Address: Industrial Area, Phase II, New Delhi - 110020
- Hours: Mon–Sat 9:00 AM – 6:00 PM
- Client logos: all 18 slots show "Client 1...18" text
- Testimonials: 3 placeholder names/companies

---

## Brand Guidelines Audit — design guidelines/ (2026-03-07)

### New Design System for Iteration 2
| Token | Value |
|---|---|
| Primary / Accent | #E40F0A (red) |
| Background | #FFFFFF |
| Text Primary | #222222 |
| Link | #1164A9 |
| Font body | Proxima Nova |
| Font heading | Proxima Nova Extrabold |
| h1 size | 50px |
| h2 size | 36px |
| Base unit | 4px |
| Border radius | 0px — sharp corners everywhere |
| Tone | Professional |
| Audience | Entrepreneurs and small business owners |
| Energy | Medium |

### Reference Image (design guidelines/image.png)
- Clean white background e-commerce-style layout
- Full-width hero with headline + CTA + product image
- Minimal flat navbar with logo left, nav links center/right
- Product grid sections with image + title layout
- Feature callout blocks (icon + short text)
- Trust logos bar (brand logos in a row)
- Sharp, no-radius design language throughout

---

## Constraints

1. Brand name is Hardikprint (not Hardik Overseas) for iteration 2
2. Design system is a FULL REPLACEMENT — red/white/dark replaces deepblack/ivory/copper
3. Font is Proxima Nova — must be loaded via Google Fonts or self-hosted (not available on standard Google Fonts — use `proxima-nova` from Adobe Fonts or fallback to `Inter` as closest substitute)
4. 0px border radius — no rounded corners on buttons, cards, inputs
5. Supabase integration deferred — QuoteForm will still navigate to /thank-you but Supabase insert will be wired in Phase 2
6. No pricing anywhere on the site
7. All placeholder contact details must be confirmed by user before go-live

---

## Research Notes

### Proxima Nova Font
- NOT available on Google Fonts (commercial font by Mark Simonson)
- Options: Adobe Fonts (requires subscription), purchase license, or use Inter as open-source alternative
- ACTION REQUIRED: Confirm with user whether they have Adobe Fonts access or want to use Inter as substitute

### Supabase Integration (Phase 2)
- Will need: SUPABASE_URL, SUPABASE_ANON_KEY in .env
- Client init in src/lib/supabase.ts
- QuoteForm handleSubmit will call supabase.from('leads').insert({...})
- Row Level Security (RLS): leads table should be insert-only for anon users, read restricted

---

## Session Log

| Date | Action | Result |
|---|---|---|
| 2026-03-07 | Full audit of premium-print-partner | Complete — all pages, components, styles documented |
| 2026-03-07 | Read design guidelines folder | Brand guidelines + reference image extracted |
| 2026-03-07 | Protocol 0 files written | claude.md, findings.md, task_plan.md, progress.md |
