# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro (static output) with Svelte 5 islands for the few interactive pieces. Hosted on AWS Amplify Hosting, auto-deployed on push; DNS for brianz.bz lives in Route 53, so the custom domain and certificate are attached in the Amplify console. GitHub Pages was the alternative and remains viable because the build is plain static output. Hosting choice was delegated: Amplify chosen for one-click Route 53 domain wiring and per-branch previews.

## Users

People who might pay Brian for his judgment, encountering him after a talk, a LinkedIn post, a meetup, or a referral:

- Conference and event organizers looking for speakers on event-driven architecture, serverless, durable execution, and agentic AI.
- Engineering leaders and executives at large companies (10K+ employees or $1B+ revenue) evaluating architecture decisions who want an advisor, not a contractor.
- Startup founders and investors who need a technical advisor with both enterprise depth and founder experience.
- Peers in the cloud/EDA/AI community (other architects, DevRel, podcast hosts) who might collaborate or invite him on.

Their job on the site: decide in under a minute whether Brian is a credible, specific expert worth contacting, and find the way to do it.

## Product Purpose

A personal brand site at brianz.bz. Not a job-search page. It exists to make Brian legible as a subject-matter expert and someone who ships, so that the right people reach out. Success is inbound conversations for high-value, low-time-investment work: paid speaking, workshops, and advisory roles. Brian explicitly does **not** want traditional hands-on consulting (writing code for clients); the site must not invite that.

## Positioning

One continuous thread across 25 years: making distributed, asynchronous systems reliable when things fail. Serverless (author of *Serverless Design Patterns and Best Practices*, 2018; AWS Serverless Specialist SA) → event-driven architecture (led AWS EDA technical GTM; built the EventStorming workshop) → GenAI and agents (AWS Generative AI Innovation Center) → durable execution (Staff Solutions Architect at Temporal, since Oct 2026). Agents are the newest and most failure-prone version of the same problem he has worked on all along. Paired with founder credibility: he has built and run a profitable SaaS business for 15+ years and is shipping an AI product now. Confirmed by Brian: "that's a good story."

## Operating Context

- Visitors arrive cold from a link, usually on a phone after a talk or on a laptop from LinkedIn.
- Single page with anchor navigation; no login, no app.
- Contact must resist spam. Brian is wary of publishing email; LinkedIn is a safe primary channel, and Brian's personal Gmail address may be revealed through a spam-resistant mechanism (assembled at click time in `src/lib/contact.ts`; never plain text in the HTML or in this repo).
- Analytics are nice-to-have, not required. Undecided which provider.
- A writing section (own posts, possibly Sanity- or Markdown-powered) is planned for a future session. For now writing is outbound links only.

## Capabilities and Constraints

- Current role: Staff Solutions Architect, Temporal, Named Growth team, since Oct 2026. Grows Temporal adoption at the company's largest customers (10K+ employees or $1B+ revenue); technical counterpart to account executives. Keep claims about Temporal customers generic; no customer names.
- Prior: AWS 2019-03 to 2026 (SDE → Sr. SA → Sr. Specialist SA Serverless → Sr. Deep Learning Architect, Generative AI Innovation Center). End month of AWS tenure not stated; treat as 2026.
- Never publish the phone number from the resume.
- Offerings to present: speaking/keynotes, workshops (EventStorming, EDA, durable execution, agentic architecture), and advisory. Not hands-on coding engagements.
- Writing section deferred; do not build a blog yet, but leave the information architecture room for one.

## Brand Commitments

- Name: Brian Zambrano. Domain: brianz.bz. GitHub: brianz. LinkedIn: brianzambrano.
- Based in Fort Collins, Colorado.
- Voice: first person, plain, confident, specific, outcome-backed; no self-praising adjectives. Light humor is in character (his PickleCraft bio: "3.5 DUPR rec player. Maybe a 6.5 DUPR technologist.").
- Reference for spirit (not look): danford.io. Borrow proof-first hero, outcome metrics, linked sources, role-first project cards. Avoid its resume-as-CTA and its repetition.

## Evidence on Hand

Photos (provided, may be used):
- Headshots: `/Users/brianz/Library/Mobile Documents/com~apple~CloudDocs/headshots/` — `bz-hiking.jpeg` (outdoor, cap, chosen headshot), also `bz-office.jpeg`, `bz-work-headshot.jpg`, others.
- Speaking: `speaking-photos/IMG_0048.jpeg` (on stage at re:Invent 2025 API312 with co-presenter Kim Wendt, title slide visible), `IMG_1058.jpeg` (AWS DC Summit 2026 AIM302 selfie with co-presenter Kate Zimmerman, title slide visible), `IMG_0024.jpeg` (stage selfie with co-presenter, audience behind), `IMG_0041.jpeg` (API312 on the session schedule screen), `IMG_0054.jpeg` ("7th year at re:Invent" pin on lanyard).
- Frame grabs from his YouTube talks are permitted.

Talks (with links; from resume):
- Explore DDD 2026 workshop, "You Inherited the EventStorming Board. Now What?" (delivered; not recorded).
- AWS DC Summit 2026, AIM302, "Building a Well-Architected Foundation for Scaling Generative AI and Agentic Apps" (with Kate Zimmerman).
- Colorado Startup Week 2025, executive roundtable "Prioritizing GenAI Use Cases".
- re:Invent 2025 API312 "From Zero to Millions: Building Real-Time Applications at Scale" (https://youtu.be/CepG9H-aFLk), with Kim Wendt.
- re:Invent 2025 CNS373 "Accelerate Building Serverless Apps with Amazon Q and MCP Servers" (https://youtu.be/mc-xgXdVEhc).
- Serverless Office Hours 2026: real-time at scale (https://www.youtube.com/live/BEYav6kl0vM), AI + MCP servers (https://www.youtube.com/live/mUhYA_Obh-4).
- Serverless Office Hours 2022–2023: Serverless CI/CD (https://youtu.be/hjg2mYeknDA), 2023 year in review (https://youtu.be/_gf4rxXfu9w).
- GOTO 2023 "Accelerating Event-Driven Architecture with Domain-Driven Design" (https://www.youtube.com/watch?v=FG4UOoEJvBc).
- re:Invent 2024 API307 "Event-Driven Architectures at Scale: Manage Millions of Events" (https://youtu.be/dy7UXS7ur14).
- re:Invent 2024 API208 "Building an Integration Strategy for the Future" (https://youtu.be/CLBlmazHeIE).
- re:Invent 2022 API205 "Accelerate Workloads Using Parallelism with Step Functions and Lambda" (https://youtu.be/SG6_oy72hh4).
- No re:Invent 2026 talks.
- Founded and runs the Northern Colorado AWS Meetup since Jan 2023 (https://www.meetup.com/noco-aws-meetup/events/past/).

Writing (link out only for now):
- Book: *Serverless Design Patterns and Best Practices*, Packt, 2018 (https://www.amazon.com/Serverless-Design-Patterns-Best-Practices-ebook/dp/B0773M31S5).
- AWS Compute Blog: OIDC pipelines, SAM Accelerate, cross-account ECR for Lambda, private cross-account APIs (URLs in resume YAML).
- AWS Public Sector Blog: EPA document processing journey (business case).

Outcomes (from resume, citable):
- EPA document processing: ~85% reduction in evaluation time, 85% accuracy, 250 documents for $40 vs 500 hours of manual scientist time.
- CGI Federal Zero Trust maturity assessment engine across 25+ federal agencies, productized onto AWS Marketplace.
- Multi-modal patient-scheduling agent on AgentCore, 100% tool-calling accuracy in evaluation.
- Open-sourced FAST (Fullstack AgentCore Solution Template): https://github.com/awslabs/fullstack-solution-template-for-agentcore
- EventStorming workshop: 150+ facilitators graduated. EDA GTM serving 250+ practitioners. 1,800+ customers presented to at re:Invent. Helped secure a $500M five-year enterprise commitment. 26 mentored into Serverless TFC.
- Python since 2000. Cisco Individual Achievement award (IronPort).

Side projects:
- RoastLog (roastlog.com): founder and CTO since 2009. $1M+ revenue over its 15-year history, 75+ paying customers on four continents, SCAA Best New Product 2010. Site stats: 1.5M+ roasts logged, 100M+ lbs of coffee roasted. Custom IoT "Data Bridge" hardware talking to browsers over Web Serial / Web Bluetooth. Present as a real, durable business Brian built and runs.
- PickleCraft.ai (picklecraft.ai): co-founded with PPA pro and coach Eli Steiner; Brian leads technology. A training platform for pickleball students and coaches to improve and collaborate, focused primarily on students: lesson recordings, AI summaries, coach feedback, AI-built drill sessions, drill library. Web plus iOS app; Early Preview. Traction and tech-stack details are not yet provided: use clearly marked placeholders, never invented numbers.

Absences future work must not fabricate: testimonials, client logos for advisory work, speaking fees, Temporal customer names, PickleCraft user counts, press coverage.

## Product Principles

1. Prove, don't claim: every assertion links to a talk, post, repo, or product.
2. One story, told once: the reliability thread from serverless to agents organizes the page; no repeated anecdotes.
3. Invite the right conversation: speaking and advising, clearly; never hands-on coding work, never "hire me" or resume-first.
4. Builder, not just advisor: shipped products (RoastLog, PickleCraft) carry as much weight as titles.
5. Respect the visitor's minute: scannable on a phone, fast, no friction.

## Accessibility & Inclusion

WCAG 2.2 AA. Respect reduced-motion. Video embeds load only on demand and have text titles and links.
