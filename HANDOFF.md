# The Grove (formerly Board & Books) — Handoff (Dec 3, 2026)

Start here in a new session. Owner: Arsh (Clementine Films). Repos in the `clementine-films` GitHub org: `board-and-books` (this app, single file `index.html`), `script-desk`, `shot-plot`. Live: https://clementine-films.github.io/the-grove/ (repo renamed from `board-and-books` on Dec 3; confirmed live)

## Working rules (always)
- Confirm what will be built and **mock it up before building**. Once agreed, push live without asking.
- Collect all feedback on a mockup in one round before building.
- Mac key conventions (no Home/End). No gray text. American spelling ("colors").
- Anything typed recalculates automatically: no extra buttons, no notices.
- Times on the Board display as hh:mm. "(hh:mm)" is labeled only under the stripboard Duration column. In explanations, never write ambiguous times like 0:45; say "45 min".
- Never price anything on scheduling tools. Never invent numbers or quotes: cite a source or say "my assumption".
- Don't propose removing estimate factors. Images are never attached automatically.
- Follow her own templates' conventions exactly (Drive folder "SPRING NARRATIVES 2027" holds the current Shotlist Sequencer and Call Sheet templates).
- Deploy: bump cache in `sw.js` (`board-vNNN`), commit, `git -c push.negotiate=true push`. Script Desk cache is `scriptdesk-v25`.

## What's live
- **Board (scheduling):** stripboard, Day Schedule, DOOD, Calendar, Schedule Summary, Layouts, Strip Colors, cast key, availability, multi-select moves.
- **Scene estimate:** Block & Rehearse (Simple 10 / Moderate 20 / Complex 30 min); Setup 1 lit from scratch (Natural 15 / Minimal 30 / Full 45 min); each later setup = 15 min camera + 2 / 7.5 / 15 min lighting adjustment; takes = setups × 3 × (screen time + 2 min reset); scenes with no setups use 2 hr per page × scene pace. Each line editable.
- **Print & Reports** (Share group): watermark, packages, Day Schedule portrait blocks, stripboard landscape, Send to Budget & Books (counts only).
- **Day Players:** tag in Script Desk (between Cast and Background), Board element category with no IDs, "Day players & background" section on the Day Schedule, DOOD, Send.
- **Sequencer stage 1** (currently in the Board sidebar): Shot List, shot panel, Lighting Key, Timing, Day Shooting Order, Scene Totals, sequenced-day checks in Rules & Validation. Data lives in `SEQ` (`seqDefault`, `seqCalc`).

## Shot List Sequencer — NOT finished. Many edits and changes are still needed.
Stage 1 is a first pass. Arsh has not reviewed it in depth and expects substantial changes. Review it with her before building anything new on top of it.

Agreed and still to build:
- Move the Sequencer out of the Board's sidebar into its own tool (see the hub plan below).
- Script in the shot panel: **Link selected lines** to a shot (lined-script bracket). No scene-script reading on the Shot List table.
- Upload a script as Final Draft (.fdx) or readable PDF when Script Desk isn't linked (reuse Script Desk's reader).
- Per shot: **Reference image** upload and **Diagram** upload, plus an "Include Shot Plot diagram" button (never automatic). Shrink images to fit the free Firebase plan.
- Import shots from Shot Plot: each Shot Plot setup becomes the shot's Light letter.
- Printing: each day in **portrait**, shooting order or story order, with or without department notes; a separate lined-shots printout chosen in Print & Reports. Nothing squeezed.
- Department notes stay in the shot panel only (not the table).

Decisions made so far (confirm with her if unsure):
- Shot List is always in story order; shots are typed in or come from Shot Plot; scene data (slugline, I/E, D/N) comes from the Board.
- Timing follows her template's formulas: blank Blocking / Rehearsal / Takes / Reset / Override fall back to the Timing page, decided by the shot's place in the day (first shot of scene, reframe = same Light as the shot before, insert, turnaround, ↺ re-light). Lighting and rig changes are charged only on the shooting order.
- Natural light is set per Lighting Key letter, so it's per shot.
- Shooting order: days, crew call and banners start from the Board, then are adjusted only in the Sequencer (no notices). Shows Slugline, D/N, Type, Lens, Rig, Movement, Light, Action, Cast. Every time is editable without being marked; Total always adds itself up, and clicking it asks to override.
- The takes count is set on the Shot List / shot panel only, not on the shooting order.

Open questions / my assumptions to confirm:
- Natural-light turnaround = 5 min and natural insert = 2 min (my assumptions).
- Several movements on one shot add their rehearsal minutes together (my call).
- Shot List "Override" replaces the shot's time on every day; the shooting-order total override applies to that day only (my call).
- Whether a shot's Base time should also show on the Shot List (she said time belongs on the shooting order).

## Next: the production hub (her plan, Dec 3)
- Separate tools that share one production's data, grouped by production stage:
  - **Pre-production:** Scheduling (Board), Shot List Sequencer, Budgeting & Accounting, plus trackers for casting, location scouting, tech-scout notes, permits, and crew/cast agreements and critical info.
  - **Production:** Call Sheets, DPRs, on-set paperwork (maps, emergency contacts, petty cash, camera logs, continuity reports), receipt tracking.
  - **Post:** Wrap Book.
  - **Producer Hat:** problem solving and scenario planning across everything.
- Opening a project lands on the last-used tool, or lets her pick the interface and tool; any tool can be reached from any screen.
- The app needs a new name now that it's expanded (open). Suggestion: keep "Producer Hat" for the scenario tool and give the app its own name.
- My recommendation: stages group the tools on the home screen, but all tools read and write one shared base (scenes, cast, crew, locations, days, money).

Proposed build order:
1. Shell + shared base; move the Board and Sequencer in as separate tools.
2. Call Sheets & DPRs (templates are in SPRING NARRATIVES 2027; ask her which DPR is current, not the Yellow Relief one).
3. Budgeting & Accounting.
4. Pre-production trackers.
5. On-set paperwork and receipts (decide where files live; likely Google Drive).
6. Wrap Book.
7. Producer Hat.

## Decided Dec 3 (evening)
- **App name: The Grove.**
- **Stages:** ~~Pre-Production · Physical Production · Wrap & Post~~ — SUPERSEDED, now five stages (see "Decided Dec 3, late night" at the bottom).
- **File storage (must work for other people too):** each user chooses Google Drive or a downloadable ZIP. With Drive, a production folder is created and anything that can't be kept on the site is saved there.
- **Producer Hat's main report is called "The Squeeze"** (contents still to decide with her).
- **App icon brief:** black background, follows the Script Desk / Shot Plot family (bold italic CF above a flat symbol), evokes the watermark seal, bridges citrus with production-office utility; no cameras, reels, popcorn or standard clapperboards. Concepts shown: A Wedge Board (clementine slice whose segments are strip colors), B Production Binder (3-ring binder, stripboard bars on the cover, clementine leaf as a divider tab), C Crate Stamp (watermark-style seal with a clementine centre). Awaiting her pick.
- **Step 1 mockups shown:** Productions home (cards with stage, last-used tool, Drive folder), production stage page (Producer Hat band on top with The Squeeze, three stage columns, shared-base strip), tool switcher (breadcrumb + stage tab row + ⌘K jump panel, ⌘1–3 for live tools). Awaiting one round of feedback before building.
- **Web address moves to `the-grove`** (rename the repo when step 1 ships; same github.io origin, so browser-saved data carries over; app gets reinstalled once; update manifest/sw scope).
- **Icon direction:** a mix of the binder and the wedge, legible when small; binder spine thinner than concept B. Website/header mark has NO CF on top: just the symbol next to "The Grove". A login startup page will carry the Clementine Films name. Mixes shown: 1 stripboard cover + wedge tab, 2 wedge on the cover + leaf tab, 3 plain label cover + big wedge tab. She picked: binder with a cream label on the cover reading CF (italic EB Garamond, orange), clementine wedge tab in real clementine colors with seeds and a green leaf; no CF on top for either the installed app or the website (the hub should look slightly different from Script Desk/Shot Plot); website icon as large as possible in its tile. Source: `design/icon/final.py` (SVGs alongside). Approved Dec 3 (binder widened, CF centered on the label by its ink, binder centered in the tile). LIVE: app icons, favicon, header mark (`grove-mark.png`), title, manifest and print mark now say The Grove.
- She's collecting all feedback on the three hub screens to send in one message; don't build until it arrives.

---

## Her notes on step 1 (Dec 3, night) — NOT BUILT, planning only

**How she works:** she talks ideas through out loud and iterates. Never build from her raw notes. Align exactly on a plan first, ask the questions needed, and offer suggestions when she's pulling abstract ideas together. Interface copy is for people with NO context of how this was designed: intuitive, never over-explained, never echo her design reasoning on screen (e.g. the "One shared production base" strip on mockup 2 must go). Tell her when a conversation is getting too long and she should start a fresh one.

**Bugs to fix (foundation, not new features):**
1. Script Desk to Board sync only ADDS. Changing someone from Cast to Day Player adds them to Day Players but leaves them in Cast, and Cast members can't be removed in the Board. Audit every element type (cast, day players, props, locations, etc.) for removals and re-categorizing.
2. Any tool that pulls the script or data from Script Desk must also pick up later Script Desk changes.
3. Board printing is clunky and doesn't work the way that was planned; the print preview glitches and doesn't show page breaks.

**New capability:** the Board and the Sequencer take in a Final Draft document when someone isn't using Script Desk. Detect scenes and eighths, prompt to use Script Desk for tagging/breakdown, and if they decline, still show the detected scenes/eighths in the scene panel's Script view as a reference for manual tagging. (Open: .fdx, PDF export, or both?)

**Hub feedback:** likes the opening screen, the stages, and Producer Hat across the top. The Squeeze should NOT be a button there. The Squeeze is Producer Hat's main DASHBOARD (strategic, holistic view across the production, printable as a report). Contents undecided; she wants help defining it (where we are, stages, what's creating pressure, what's good to go, what's not, what needs review...).
The stage hubs split apart things that belong together. Step back across the whole lifecycle (development to wrap, and consider distribution) and get the shell/structure right before details. Wants buttons to Script Desk and Shot Plot from the hub.
The Shotlist Sequencer needs a lot of work, but only after the foundation.

**Claude's proposal (awaiting her answers):** organize by workstream, with stage as a lens rather than a separate hub. Each area follows its things through every stage: Script (Script Desk link), Schedule (Board, Sequencer, call sheets, DPRs; Shot Plot link), People (casting to deals to availability to contact sheet, crew hiring), Places (scouting to tech scout to permits to contracts to maps), Money (budget, actuals, petty cash, receipts, financing), Delivery (wrap book, clearances, deliverables, festivals/distribution). The selected stage decides what each area surfaces first. Producer Hat with The Squeeze sits above all of it.
Questions sent to her: (1) workstream areas vs stage hubs, (2) who The Squeeze is for (herself / director / EP, school or financier), (3) Final Draft format, (4) order: shell + sync fixes first, then printing, then Sequencer.

**Correction from her (Dec 3, 23:01):** The Grove stays organized by STAGES on the surface, because stages are what the industry recognizes. Workstreams are not the top-level navigation. Working answer: stages are the navigation, and inside each stage the work shows up as it matters then. Underneath, each person, location or scene is one record that travels across stages, so nothing is re-entered or split. Script Desk is NOT limited to a "Script" area: the Board and the Sequencer pull the script and data from Script Desk and must keep updating from it, with Script Desk buttons wherever the script is used. The Final Draft import is the fallback when Script Desk isn't used.

Claude's read-back (sent, she agreed): one record per location / cast member / scene that changes its job by stage. Example, a location: Pre-Production = scouting, tech scout, permit; Physical Production = address and map on the call sheet; Wrap & Post = signed release in the wrap book. Nobody re-enters it; nothing is split between hubs.

---

## Decided Dec 3, late night (23:06–23:13) — PLANNING, NOT BUILT

**Goal:** The Grove must work beyond school AND truly work for school.

**Five stages:** Development · Pre-Production · Physical Production · Post-Production · Distribution.
- **Wrap moves to the end of Physical Production.** Post-Production stands alone.
- Development holds things like rights, script choice, approvals, packaging, financing plan, grants/crowdfunding, early top-sheet budget and schedule. Distribution holds festival strategy and submissions, sales, deliverables, E&O, marketing materials. (Examples to refine with her, not a final list.)

**Overlapping stages (the core idea; nothing else she's seen captures it):** a production can be active in more than one stage at once (e.g. Post + Distribution; still financing while in Pre-Production).
- A stage becomes active when she switches it on, OR automatically the first time something in it gets started.
- With two or more active stages, the production opens on the hub; she clicks where she wants to go. (Replaces "opens on last-used tool".)
- A stage marked done can always be reopened (changes upstream are common and cascade forward; e.g. reshoots).
- Productions home card shows every active stage; the stage row highlights all active stages.

**Not rigid:** stages organize, they never gate. Every document is reachable from any screen (one click or ⌘K) regardless of its stage; during production she constantly moves between documents from "different" stages. Active/done only changes what the hub surfaces first; nothing is ever locked.

**Cascade rule (she confirmed this split):**
- Anything that just displays a shared record updates by itself, with no notice (call sheet address, map, DOOD, etc.).
- Anything already acted on does NOT change silently (a sent call sheet, a signed release, a permit for the old address). These go to The Squeeze under **"Needs review."**

**Still open:**
- The Squeeze: who it's for (herself / director / EP, school or financier) and its full contents. Known so far: where we are, active stages, what's creating pressure across overlapping stages, what's good to go, what's not, Needs review.
- Final Draft import format: .fdx, PDF export, or both.
- The Squeeze is built late (it reads across everything), but the record layer must carry an "acted on" status (sent / signed / filed) from step 1 so the cascade rule and Needs review work.

**Build order — CONFIRMED Dec 3, 23:15** (she may use the Board on a real production in January and wants this done by then; follow the right order, no interim patches):
1. Shared records (scene, person, location, day, budget line, with "acted on" status) + shell (five stages, overlap, hub, jump to any document from anywhere). Board and Sequencer move in as separate tools; buttons to Script Desk and Shot Plot.
2. Script Desk sync fixes, built into the new record layer (removals, re-categorizing, later changes).
3. Board printing (real page breaks in preview, layouts as planned).
4. Final Draft import fallback.
5. Sequencer: her in-depth review, then changes.
6. Call Sheets & DPRs; then budgeting, trackers, on-set paperwork, wrap book, Producer Hat / The Squeeze.

**Step 1 answers (Dec 3, 23:20):**
- A production can be one person or a shared team (co-producer, AD, director, DP, script supervisor, gaffer, other roles). Producer has oversight of everything; the director does too. Access (view / edit / comment / none) must be fully flexible and up to the user, since opinions differ on who sees what. (Permissions model still being planned.)
- **Permissions model (agreed Dec 3, 23:24):** levels None / View / Comment / Edit / **Owner**. Owners control everything. The production's creator is its first owner; any owner can make another person or a whole role an owner. Roles give starting defaults that can be changed per role or per person. Access is set per tool/area, per sensitive part of a record (pay & deal terms, personal contact info, budget & money), AND per specific document (e.g. one call sheet). Only people invited directly (from the site or by an invite link) get access; everyone else gets PDFs or is shown things by someone with access. No open view-only links for cast and crew (an invite link still requires signing in).
  - Settled Dec 3, 23:28: a production always keeps at least one owner (the last owner can't leave or be removed). Owners can remove the creator. A document's setting wins over its area's setting in BOTH directions (opens one document inside an area someone can't see, or closes one inside an area they can).
  - Her mental model is Google Drive: share a folder and the person sees only that folder and its contents, never the containing folder or its siblings. So someone shown one document or area sees only that in their hub/navigation; nothing else hints at what exists. (Unlike Drive, restricting a single document inside a shared area IS allowed.)
- A stage page shows its tools plus a short list of what's in progress or needs review in that stage.
- No existing Board/Sequencer data matters (test samples only), so no migration constraint.
- Step 1 mockups must be redone for five stages + overlap before building (mock up first, one round of feedback).

---

## Reference: The Complete Film Production Handbook (Dec 4) — CONTEXT ONLY
Arsh uses Honthaner's *The Complete Film Production Handbook* (4th ed., 2010) as the shared foundation for the production lifecycle. She does some things differently. **Never change her tools or templates based on the book without asking.** Its rates, guild details and tech are dated (e.g. SAG and AFTRA have since merged).
- Book's phases: development, pre-production, production, post, distribution, exhibition. Our five stages fold exhibition into Distribution.
- It backs overlapping stages: post starts during prep; prep continues during the shoot; budget meetings never stop (weekly cost reports). "There is no such thing as a final board."
- Budgets are built from the shooting schedule. Get delivery requirements before shooting. Wrap is its own phase after principal photography (assets, L&D, tentative credits, wrap book, final production book).
- Step 1 mockup canvas (five stages + overlap): https://claude.ai/artifact/Q53vTeokDeyUwrYvrcJfUS. Its tool lists were placeholders; the scope below replaces them.

## Scope of The Grove — AGREED Dec 4 (00:11). Planning, NOT built.

**Ground rules**
- The Grove never reads anyone's Google Drive. Everything a user enters stays in that user's account. Saving out (to the user's own Drive, or a ZIP download) is fine.
- Script Desk and Shot Plot connect per production, only if the user chooses. The Grove can read them; it doesn't duplicate what they already do.
- The Sequencer works fully on its own (shots typed in manually); Shot Plot is optional.
- Post-Production and Distribution tools are built now so they're ready for later, even if unused at first.

**Lives in Script Desk (The Grove reads it if connected):** breakdown/elements, Day Players, eighths, story days, colored revisions, locked scene numbers, sides, lined script, clearance flags, continuity breakdown, the Final Draft reader (the Board's fallback import reuses it).
**Lives in Shot Plot:** setups, diagrams, per-setup gear.

**Inside The Grove, by stage**
- Development: Rights & chain of title; Financing plan (per film). Early top sheet and early schedule are first versions in Budget & Books and the Board, not separate tools.
- Pre-Production: Board, Sequencer, Budget & Books; People (casting → deal → availability → contact list → credits); Locations (scout → tech scout → permit → agreement → map); Clearances & Releases (picks up Script Desk flags). Prep calendar lives in the Board's calendar.
- Physical Production: Call Sheets; DPRs (start from Arsh's current DPR and refine it so it works beyond school); On-Set Paperwork, its own tool, every form printable so what crews write on paper feeds back into The Grove and fills the DPR accurately. Starting list (final list decided when it's built): camera report, sound report, script supervisor's daily report, continuity report, media/footage log, actor time sheet, background sign-in, safety meeting record, incident/injury report, walkie & equipment sign-out, petty cash envelope, L&D report, location release. Distant Location area (travel movement lists & itineraries, hotel room list, shipping manifests/customs) shown only when a production travels. Wrap checklist; the Wrap Book is assembled from everything, not filled in.
- Post-Production: post schedule, credits (built from People and deals), music cue sheets.
- Distribution: delivery checklist (chain of title, E&O, cue sheets, stills, etc.), this film's festival plan.
- Producer Hat / The Squeeze above all stages.
- Expenses (petty cash, receipts, actuals) live inside Budget & Books.
- Documents backbone: every person, location and clearance carries its own documents with a status (draft / sent / signed / filed). That status drives "Needs review" and the cascade rule (replaces a separate "Agreements" tool).

**People directory (company level, per account)**
- Each user has their own directory, separate from every production. The owner builds and updates it over time, including from inside a production.
- When adding someone to a production, a user can pick from THEIR OWN directory. No one can add a person from another user's directory. Nothing private flows from a directory into a production automatically.

**Rates**
- The Grove ships with NO rates for gear, props, wardrobe or similar. Every rate a user enters carries a source and an "as of" date; rates from an earlier year or production go to Needs review until re-confirmed.
- (The old market-rate library is dropped as a source of numbers.)

**Union and permit rules**
- Rule sets are universal (they belong to the unions and to states/permit offices) and include SAG-AFTRA rates, which update on a set cadence.
- The Grove asks each user to update a rule set when it's due (new year, or that body's update cadence). Whoever updates gets the updated rules in their account. Each rule shows its source and the dates it covers; never guessed.
- Before building: research each union's and permit office's update cadence and confirm with Arsh.

**Build order is unchanged** (see "Build order — CONFIRMED Dec 3, 23:15"). This scope tells step 1 which areas the shell and record layer must make room for.

## Step 1 mockups redone to the agreed scope (Dec 4, 00:20) — awaiting her one round of feedback
Same canvas (https://claude.ai/artifact/Q53vTeokDeyUwrYvrcJfUS), all four screens updated:
- Home: account tabs Productions · People Directory · Union & Permit Rules; cards show Script Desk / Shot Plot link per production and save-out (Drive or ZIP); "Due for an update" panel for rule sets (source and dates are placeholders, cadences not yet researched).
- Hub / stage page: tools now match the scope. Pre-Production = Schedule, Shot List Sequencer, Budget & Books, People, Locations, Clearances & Releases. Physical Production = Call Sheets, DPRs, On-Set Paperwork, Wrap (Distant Location appears only when a production travels, so not on this example). Development = Rights & Chain of Title, Financing Plan. Post = Post Schedule, Credits, Music Cue Sheets. Distribution = Delivery Checklist, Festival Plan. Expenses live in Budget & Books (no separate receipts tile).
- Document status chips (draft / sent / signed / filed) on People, Locations and Jump to. Needs review includes stale rates.
- Example production is linked to Script Desk only ("+ Link Shot Plot" in the header); the Sequencer shows typed-in shots.

## Decided Dec 4 (00:24–00:29) — directory, rates, rules
- **People & Vendors** (account level, replaces "People Directory"): cast, crew and vendors with full contact and personal info. Clearly labeled confidential to the user only; co-owners/teammates never see it. Only what the user chooses goes into a production. Arsh will specify the fields when we build it.
- **Rate Library** (account level): starts empty for every user. Records every rate entered in any production (with production, date, source), changes included, until the user edits or deletes one. A rate can attach to anything (person, vendor, role, catering, gear, rental car), and to both a person/vendor and a role. In a new production a past rate is shown as an estimate: one past rate = single estimate; several = range (my assumption, confirm). It appears as a pop-up the user reads and dismisses; it never fills anything in. Budget lines sent out still need one committed number. Never used on scheduling tools. Older-year rates still go to Needs review.
- **Union & Permit Rules** move into the account menu (avatar); the "due for an update" prompt stays on home.
- Home tabs are now Productions · People & Vendors · Rate Library (canvas updated, account menu shown open).

## Decided Dec 4 (00:35–00:42) — shooting places, union logic, rule data
- **New production setup** (canvas screen 5): optional "Where are you shooting?". Country, then state/region, then city: use whichever level actually holds the rules (e.g. NYC permits are city-level via MOME). Several places per production (ties to Distant Location). Blank is allowed; fill in later.
- The place picks which union rules, payroll fringes, day player rates and permit rules apply. If The Grove has no data for a place, the user is prompted to add and record it, and can skip.
- **No flags unless a rule applies.** Shooting in NY with no union cast or crew raises nothing in the production; the only reminder is the account-level "due for an update" when a rule set passes its cadence. Changing the place later follows the cascade rule (acted-on items go to Needs review).
- **Union logic (cast):** every actor in casting has a union field. Officially casting a union actor cascades: the production then needs to choose a SAG-AFTRA agreement and apply for it with SAG-AFTRA. The chosen agreement applies its rules; e.g. per Arsh, on a micro-budget agreement every actor, union or not, signs the SAG-AFTRA micro-budget agreement (verify each agreement's requirements in research before building).
- **Crew:** each crew member can be union or non-union, with which union. Arsh doesn't know those unions' rules: research them, never guess.
- **Rule data:** The Grove ships a comprehensive built-in list (places, unions, permit offices), researched from the outset with sources and dates. Anything a user records themselves (a new state, city, union or country) stays in that user's account only.

## Decided Dec 4 (00:46–00:54) — Production & Set Needs; storage wording
- Everything a user enters lives in their account. "Save files to" on New production is only for exports (PDFs etc.) and uploads too large to keep on the site; relabel it "Save exports and uploads to" (proposed, not yet changed on the canvas).
- **New tool: Production & Set Needs** (listed under Physical Production; items due to order surface in Pre-Production's In progress). Covers the FULL scope in one tool, separated by what each item is for: props, wardrobe, set dressing, expendables, set operations, crafty/catering, vehicles, and **Gear as its own tab**. The gear list feeds the on-set **gear report** to track gear on set.
- Tracking comes from known data (Script Desk breakdown etc.): what it is, quantity, scenes, days, status, source (buy / rent / borrow / owned). Borrowed items and purchases returned to the vendor (e.g. Amazon) are tracked; a returned purchase's cost goes back to whoever bought it (reimbursement adjusts).
- Prices: Arsh's current template mixes items with prices; she thinks the tool feeds the budgeting tools rather than living in Budget & Books (to settle when designing). Her template exists but she says it isn't very good: ask for it when designing. Layout to be designed together later; for now it just needs to exist in the shell.
