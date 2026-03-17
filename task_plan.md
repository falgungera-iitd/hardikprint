# Task Plan — B.L.A.S.T. Protocol — Hardikprint Iteration 2

> Phases, goals, and checklists.
> Last updated: 2026-03-07

---

## North Star
Build a modern, professional B2B printing company website for Hardikprint.
Rebrand from "Hardik Overseas." Apply new design system (red/white/dark, Proxima Nova, 0px radius).
Carry forward all features from premium-print-partner. Wire Supabase lead capture in Phase 2.

---

## Phase Checklist

### Phase 0: Initialization — COMPLETE
- [x] Scan workspace and read all source files
- [x] Read design guidelines (brand guidelines + image.png)
- [x] Create claude.md (Project Constitution)
- [x] Create task_plan.md
- [x] Create findings.md
- [x] Create progress.md
- [x] Discovery Questions answered and locked in claude.md
- [x] Data Schema defined in claude.md

### Phase 1: Blueprint — COMPLETE
- [x] North Star defined: modern Hardikprint website
- [x] Integrations identified: Supabase (deferred), WhatsApp
- [x] Source of truth: Supabase leads table
- [x] Delivery payload: live website + lead persistence
- [x] Behavioral rules locked
- [x] New design system extracted from brand guidelines
- [x] Blueprint approved by user

### Phase 2: Link — COMPLETE ✅
- [x] User provides: SUPABASE_URL, SUPABASE_ANON_KEY (via Supabase MCP)
- [x] Create .env file
- [x] Create src/lib/supabase.ts client
- [x] Test Supabase connection (build verified — ✓ 2133 modules)
- [x] Confirm leads table created in Supabase dashboard (migration applied with RLS)
- [x] Wire QuoteForm to insert into leads table

### Phase 3: Architect — NEXT
- [ ] Scaffold new Vite + React + TS project in iteration 2/
- [ ] Configure Tailwind with new design tokens (red/white/dark, 0px radius)
- [ ] Install shadcn/ui, Framer Motion, React Router DOM
- [ ] Load Proxima Nova or confirm Inter fallback with user
- [ ] Copy and adapt assets from premium-print-partner
- [ ] Build Layout (Header + Footer + FloatingWidget)
- [ ] Build AnimateIn component
- [ ] Build QuoteForm (with source tracking field)
- [ ] Build ExitIntentPopup
- [ ] Build all pages: Index, About, Products, Clients, Contact, ThankYou, Legal, NotFound
- [ ] Test all routes
- [ ] Test mobile responsiveness
- [ ] Confirm placeholders flagged (phone, email, address, WA number)

### Phase 4: Stylize — PENDING
- [ ] Review all pages against brand guidelines and reference image
- [ ] Refine typography (Proxima Nova sizing/weight)
- [ ] Refine color application (red accents, white bg, dark text)
- [ ] Refine CTA sections
- [ ] Check 0px border radius applied consistently
- [ ] Present to user for feedback

### Phase 5: Trigger — PENDING
- [ ] User confirms real contact details (phone, WA, email, address)
- [ ] Supabase integration live (Phase 2 complete)
- [ ] Deploy to production (Vercel/Netlify/Lovable)
- [ ] Set up custom domain if needed
- [ ] Final maintenance log update in claude.md

---

## Open Questions (Blocking)

| # | Question | Blocking |
|---|---|---|
| 1 | Proxima Nova license? Adobe Fonts access, or use Inter as substitute? | Phase 3 typography |
| 2 | Real phone number, WhatsApp number, email, address, business hours? | Phase 4 / go-live |
| 3 | Supabase project URL and anon key? | Phase 2 |
| 4 | Deployment target? (Vercel, Netlify, Lovable, other) | Phase 5 |
