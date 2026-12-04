# Roselyda & Marcos — Wedding Story Website

## Goal
A one-of-a-kind, editorial-style wedding landing page telling the story of Roselyda ("Rozzy") & Marcos
how God has been faithful, our occupations, and our favorite moments. Wedding: 20 December 2026,
Mwangaza SDA Church, Komarock, Nairobi. Guests should be blown away by the design.
Mood: elegant, warm, modern. Tone of copy: heartfelt, faith-centered, playful humor.

## Source of truth for design
- The design was created in Google Stitch. Use the Stitch MCP to pull the screens (mobile + desktop)
  and reproduce them faithfully: layout, spacing, typography, colors, ornaments.
- Where Stitch output is generic or inconsistent, follow the design system below.

## Stack
- Next.js (App Router) + TypeScript + Tailwind CSS
- Framer Motion for scroll reveals and the timeline line-draw
- next/image for all photos (optimized, blur placeholders)
- Static export, deploy to Vercel
- Mobile-first; most guests will open the link on their phones via WhatsApp
- Add Open Graph meta + OG image so the WhatsApp/social link preview looks beautiful

## Design system
- Colors: ivory #F7F1E8 (bg), wine #5A1F2B (primary), champagne gold #C9A96E (accent),
  terracotta #B8664A (highlight), charcoal #2B2522 (text)
- Fonts: Cormorant Garamond (display headlines, large and tight), Manrope (body),
  a refined script for the couple's names only
- Motifs: thin gold Luo/African-inspired geometric line ornaments as dividers, arched image masks,
  subtle film grain, gold hairlines, generous whitespace, asymmetric editorial layouts
- Respect prefers-reduced-motion

## Sections (in order)
1. Hero: full-screen photo, "Roselyda & Marcos", "20 · 12 · 2026",
   "A story only God could write.", live countdown (Africa/Nairobi timezone), scroll cue
2. Scripture: "Commit to the Lord whatever you do, and He will establish your plans." (Proverbs 16:3)
3. Our Story: 7-chapter vertical timeline, gold line draws on scroll, alternating on desktop
4. Meet the Couple: two arched portraits with names, occupations, witty bios
5. Favorite Moments: "Rozzy remembers…" / "Marcos remembers…" quote cards (3 each)
6. Proposal highlight: cinematic collage, "She said yes (obviously)."
7. Faithfulness: testimony on wine background
8. The Day: event card (date, time, venue, Google Maps link, dress code)
9. Gallery: masonry grid of 8 professional photos, lightbox on tap
10. Footer: "Thank you for walking this journey with us", "R & M" monogram, hashtag

## Content (keep all copy in /content so it's easy to edit)

### Our Story
01 The First Glance — Fresh out of campus and crashing at a friend's place in Kayole, Marcos walked
into Mwangaza SDA simply because it was the closest church. There he noticed a calm, graceful young lady
in the Ambassadors club. He was drawn to her calmness and decency, but she was still young and he was
still jobless, so he made the wisest decision of his life: wait. Get the job first, Marcos. Then the girl.

02 The Archives Encounter — Two years later, on an ordinary Monday morning near Archives in town, there
she was, rushing to work. He knew her. She had no idea who he was. Stopping a stranger at 7:30 a.m. on
a Monday to say "Hi, you don't know me but…" seemed like a great way to get reported. So he let her
walk by. Again.

03 The Call That Changed Everything — Another year, a move to Ngong and zero sabbath sightings later,
he finally found his courage and got her number from a mutual friend. He called. She didn't pick.
(Painful.) Then she called back, and that moment still ranks as one of the best of his life. True to
form, he went straight to the point and asked her out.

04 BigSquare, CBD — Their first date. Good food, easy laughter and the start of something neither could
quite explain. For the record, Rozzy needed a lot of convincing. But as a fast-talking Luo man, Marcos
did not disappoint his ancestors.

05 Doing It Right — As their feelings grew, Marcos asked Rozzy to tell her mum about them before things
went any further. Mum agreed to meet him, and he left with her blessing. Then, backed by two loyal
friends, he went to meet Dad. Everything went well, and the families became one big circle of support.

06 The Proposal — One evening after work, Rozzy walked into what she thought was an ordinary dinner.
Reservations had been made a week earlier. A violinist was playing. A "random" photographer was waiting.
Then the staff marched out cheering with a cake, and her Luo man went down on one knee. She was shocked,
confused and completely surprised. And yes, she said yes. As Marcos tells his friends: "Why court a
lady who'll say no when you propose?"

07 Nyombo & Forever — Soon after came the nyombo, and our friends and family showed up in a very big
way. Now, on 20 December 2026, back where it all began at Mwangaza, we say forever.

### Faithfulness
From a quiet glance across a church, to a missed chance in town, to a phone call that was returned,
every step was in God's hands long before it was in ours. We committed our plans to Him, and He
established them. Proverbs 16:3 isn't just our verse. It's our story.

### Meet the Couple
- Marcos Ochieng Otieno, Software Engineer: "Builds systems for a living. Spent three years building
  up the courage to say hi."
- Roselyda "Rozzy" Ayoo, Procurement Officer: "Professional negotiator. Which explains why it took
  Marcos so many words to close the deal."

### Placeholders (TODO — leave clearly marked)
- Favorite moments: 3 from Marcos, 3 from Rozzy
- Wedding time, dress code, hashtag, chapter years
- Photos go in /public/photos (8 professional shots); map hero, couple portraits, proposal, gallery

## Quality bar
- Lighthouse 90+ on mobile, no layout shift, lazy-loaded images
- Pixel-polished spacing and typography; nothing should look templated
- Semantic HTML, accessible contrast, alt text on all images