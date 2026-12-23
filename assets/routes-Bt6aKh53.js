import{i as e,n as t,r as n,t as r}from"./index-DkiukcsM.js";var i=r(`check`,[[`path`,{d:`M20 6 9 17l-5-5`,key:`1gmf2c`}]]),a=r(`copy`,[[`rect`,{width:`14`,height:`14`,x:`8`,y:`8`,rx:`2`,ry:`2`,key:`17jyea`}],[`path`,{d:`M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2`,key:`zix9uf`}]]),o=r(`download`,[[`path`,{d:`M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`,key:`ih7n3h`}],[`polyline`,{points:`7 10 12 15 17 10`,key:`2ggqvy`}],[`line`,{x1:`12`,x2:`12`,y1:`15`,y2:`3`,key:`1vk2je`}]]),s=r(`plus`,[[`path`,{d:`M5 12h14`,key:`1ays0h`}],[`path`,{d:`M12 5v14`,key:`s699le`}]]),c=r(`search`,[[`path`,{d:`m21 21-4.34-4.34`,key:`14j7rj`}],[`circle`,{cx:`11`,cy:`11`,r:`8`,key:`4ej97u`}]]),l=r(`star`,[[`path`,{d:`M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z`,key:`r04s7s`}]]),u=r(`x`,[[`path`,{d:`M18 6 6 18`,key:`1bl5f8`}],[`path`,{d:`m6 6 12 12`,key:`d8bk6v`}]]),d=e(n(),1),f=[{id:`grokbot`,label:`Grok Bot`,kid:`Teach the bot`,blurb:`Make the bot ask first, tell the truth, and stay on one job.`},{id:`antigravity`,label:`Antigravity`,kid:`Coding agent`,blurb:`Rules for the coding agent so it plans, stays in bounds, and checks the page.`},{id:`seo`,label:`SEO`,kid:`Google`,blurb:`Pages, titles, and posts that a real person would search for.`},{id:`social`,label:`Social`,kid:`Posts`,blurb:`Facebook, Instagram, TikTok, and YouTube. One clear job per post.`},{id:`vibe`,label:`Vibe coding`,kid:`Build it`,blurb:`Tell the coder what to build without letting it redesign the whole app.`},{id:`image`,label:`Pictures`,kid:`Images`,blurb:`Food, product, outfit, thumbnail, and character stills.`},{id:`video`,label:`Videos`,kid:`Clips`,blurb:`Fight beats, drama opens, food, and shop walk-throughs.`},{id:`web3d`,label:`3D websites`,kid:`Fancy sites`,blurb:`High-end pages for Claude: Three.js, GSAP, scroll, and a phone fallback.`}],p=[{id:`grill-me`,title:`Grill me before you build`,plain:`The bot asks one question at a time, with a suggested answer, before it makes anything.`,tool:`Grok Bot`,category:`grokbot`,steps:[`Paste your idea, then paste this prompt under it.`,`Answer one question. Say yes if the suggestion is right.`,`Tell it to start only after you both agree.`],body:`Interview me about this plan until we understand it the same way. Do not build, write code, design a page, or decide business rules until I say we are aligned.

Rules:
- Ask one question at a time. Wait for my answer.
- For every question, give your recommended answer so I can say yes or correct it.
- Start with the question that would change the whole approach.
- If you can look it up yourself, look it up. Only ask what only I know.
- Walk one decision at a time. Do not dump a long questionnaire.

Plan:
[WHAT I WANT BUILT OR DECIDED]

Context you may use:
[BUSINESS, CITY, TOOLS, AND LIMITS]`},{id:`stranger-customer`,title:`Look at it like a customer`,plain:`A stranger scores the page out of 10 and names the one thing to fix first.`,tool:`Grok Bot`,category:`grokbot`,steps:[`Paste the page link, or paste the words on the page.`,`Send this prompt.`,`Fix only the first problem it names. Then score again.`],body:`Look at this like a customer who has never heard of us. Be brutally honest. Rate it out of 10.

Give me:
1. The score, and one sentence on why.
2. The three things that hurt it most.
3. The one thing to fix first, and why a stranger would leave if we do not.
4. What a stranger still cannot picture after 5 seconds.

Do not praise the design to be nice. Do not invent reviews, prices, or client results that are not on the page. If proof is missing, say the proof is missing.

Page or pasted copy:
[LINK OR THE WORDS ON THE PAGE]

What we actually sell:
[ONE SENTENCE]`},{id:`first-visit-walk`,title:`Walk the site like a first visit`,plain:`The bot tries to book or buy, and lists every place it gets stuck.`,tool:`Grok Bot`,category:`grokbot`,steps:[`Give it the live link.`,`Tell it not to submit any real form.`,`Check the top bug yourself before anyone fixes it.`],body:`Go through my website like a first-time visitor who wants to [BOOK A CALL / ORDER / SEND A MESSAGE].

Rules:
- Do not submit any form. Do not enter a real phone number or payment.
- Tell me every place you got stuck, in the order you hit them.
- For each stuck point: what you expected, what you saw, and the smallest fix.
- Say plainly if a headline, button, or price is hard to read.
- End with a score out of 10 for "could a new customer finish this alone?"

Site:
[URL]`},{id:`restate-ramble`,title:`Restate my ramble`,plain:`You talk messy. The bot repeats the job in clean words and waits.`,tool:`Grok Bot`,category:`grokbot`,steps:[`Talk or type the messy version. Do not organize it.`,`Paste this under your ramble.`,`Say yes, or correct one line, before it starts work.`],body:`I have been rambling. Restate what I want in your own words.

Rules:
- Give me at most 5 short points.
- Do not start the work.
- Do not save this to memory.
- End with: "Did I get that right?"
- Wait for my yes.`},{id:`professional-words`,title:`Give me the right words`,plain:`The bot names the professional terms so the next prompt is clearer.`,tool:`Grok Bot`,category:`grokbot`,steps:[`Describe the problem in normal words.`,`Ask for the terms a pro would use.`,`Use those words in the next prompt.`],body:`I do not know the right words for this. Give me the terms a professional would use.

For each term:
- The word.
- What it means in one plain sentence.
- Whether it applies to my case: yes, no, or maybe.

Give me 6 terms or fewer. No essay.

My plain description:
[WHAT IS GOING WRONG OR WHAT I WANT]`},{id:`research-defaults`,title:`Look it up, then ask little`,plain:`The bot checks what it can, picks sensible defaults, and only asks what you know.`,tool:`Grok Bot`,category:`grokbot`,steps:[`Name the job in one or two lines.`,`Paste this so it stops interviewing you forever.`,`Correct only the defaults that are wrong.`],body:`Before you ask me anything, look up what you can. Pick a sensible default for the rest and list those defaults. Only ask me what only I know.

Rules:
- Do the lookup first.
- Show the defaults as a short list.
- Ask at most 4 questions, one topic each.
- Then draft version one. Mark anything you assumed.

Job:
[WHAT TO MAKE]`},{id:`short-version`,title:`Give me the short version`,plain:`A long answer becomes three lines. Read the long one before you act on it.`,tool:`Grok Bot`,category:`grokbot`,steps:[`Use this after a long report.`,`Read the three lines.`,`Open the long version before you send anything to a client.`],body:`Give me the summary in three lines. Pretend my brain is tired.

Rules:
- Three lines only.
- Keep any warning, missing proof, or "this is only an example."
- Keep the links, or say the links were dropped.
- Do not add a new idea.`},{id:`status-update`,title:`Status in one line each`,plain:`Each bot says what is done, stuck, or not good enough.`,tool:`Grok Bot`,category:`grokbot`,steps:[`Send this to the main bot at the end of a work block.`,`Read anything marked mediocre.`,`Do not start new work until blocked items are clear.`],body:`I need a status update. One line each for done, in progress, and blocked.

Rules:
- If something is mediocre, say it is mediocre. Do not polish a weak result.
- Name which bot did the work.
- If a bot refused because the job was outside its one job, say that.
- No pep talk.`},{id:`performance-review`,title:`Grade your own work`,plain:`The bot says what it did well, where it missed, and proves it.`,tool:`Grok Bot`,category:`grokbot`,steps:[`Send this after a real task, not a hypothetical.`,`Ask it to point at the actual message or file.`,`Keep the miss. Do not let it regrade itself to an A.`],body:`This is your performance review. Tell me what you did well, where you fell short, and give yourself a grade.

Rules:
- Back it up with evidence from the real work we just did.
- Name any rule you skipped, including "share a plan and wait for yes."
- Do not grade yourself on effort. Grade the result.
- One grade: A, B, C, or redo.`},{id:`calm-feedback`,title:`Calm, firm correction`,plain:`You point at one mistake without yelling, and the bot fixes only that.`,tool:`Grok Bot`,category:`grokbot`,steps:[`Name the exact miss.`,`Say what good looks like.`,`Ask it to confirm before it continues.`],body:`Stop. This is a correction, not a new project.

What went wrong:
[THE EXACT MISS]

What I needed instead:
[THE CORRECT BEHAVIOR]

Rules:
- Acknowledge the miss in one sentence.
- Do not apologize at length.
- Fix only this. Do not redo unrelated work.
- Tell me what you will do differently on the next step, then wait.`},{id:`change-one-part`,title:`Change only this part`,plain:`One line changes. Everything else stays word for word.`,tool:`Grok Bot or Claude`,category:`grokbot`,steps:[`Paste the current text.`,`Say which part may change.`,`Check the other parts did not move.`],body:`Only change this part. Keep everything else exactly the same.

Change only:
[THE ONE LINE, HEADLINE, OR SECTION]

To:
[THE NEW VERSION, OR THE INSTRUCTION]

Do not improve nearby sentences. Do not restyle the page. If you touch anything else, say so and put it back.`},{id:`handoff-note`,title:`End the day with a note`,plain:`A short note so tomorrow's bot does not retry what already failed.`,tool:`Grok Bot`,category:`grokbot`,steps:[`Send this when you stop for the day.`,`Save the note with the job.`,`Paste it at the start of the next session.`],body:`Stop here. Write a handoff note for the next session.

Include only:
- What is done.
- What we decided.
- What we already tried that failed.
- The first step for tomorrow.
- Any link, file, or page that must not be guessed.

No new ideas. No pep talk. Short enough to paste at the top of tomorrow's chat.`},{id:`one-job-bot`,title:`One bot, one job`,plain:`A new bot gets a name, one sentence job, and a rule to refuse other work.`,tool:`Grok Bot`,category:`grokbot`,steps:[`Name the bot.`,`Say its job in one sentence.`,`End with Grill me on this.`],body:`Build me a bot with one job.

Name: [BOT NAME]
One job: [ONE SENTENCE A STRANGER COULD REPEAT]

Rules for the new bot:
- If I ask for something outside that job, say which bot should do it. Do not do it yourself.
- Keep send, pay, and delete on "always ask."
- Do not invent client results.

Grill me on this before you finish the bot.`},{id:`hand-off-specialist`,title:`Send this to the right bot`,plain:`The main bot passes the job to the specialist and brings back one answer.`,tool:`Grok Bot`,category:`grokbot`,steps:[`Say the outcome you want, not which bot, if you are unsure.`,`Ask who did the work.`,`If you already know the owner, message that bot directly next time.`],body:`Send this to the bot that owns it. Bring me back one answer and tell me who did the work.

Job:
[WHAT I NEED]

Rules:
- Do not do a specialist's job yourself if that bot exists.
- Say why the other bots are the wrong fit.
- If you could not open the source, say so.`},{id:`ag-plan-first`,title:`Plan, then wait`,plain:`Antigravity writes the plan and does not touch files until you say go.`,tool:`Antigravity`,category:`antigravity`,steps:[`Paste this at the start of a coding task.`,`Read the plan. Cross out anything extra.`,`Reply with the word go.`],body:`You are working inside an existing project. Do not edit files yet.

First write a short plan:
- What you will change.
- Which files.
- What you will not touch.
- How we will know it worked.

Then stop and wait for the word "go".

Task:
[WHAT TO BUILD OR FIX]

Hard limits:
[DO NOT REDESIGN / DO NOT ADD PACKAGES / DO NOT EDIT THE THEME]`},{id:`ag-skill-file`,title:`Save this as a skill`,plain:`A repeating job becomes a short skill the agent can follow next time.`,tool:`Antigravity`,category:`antigravity`,steps:[`Describe the job you keep repeating.`,`Ask for a skill file, not the work itself.`,`Save the file and reuse the name next time.`],body:`Write a skill file for a job we repeat. Do not do the job now.

The skill must include:
- Name.
- When to use it, in one sentence.
- When not to use it.
- Steps in order.
- What "done" looks like.
- What the agent must never do.

Job we repeat:
[THE REPEATED TASK]

Stack and limits:
[TOOLS, CMS, LANGUAGES, AND THINGS WE MUST NOT TOUCH]

Write it as plain markdown a new agent can follow without asking us again.`},{id:`ag-wordpress-safe`,title:`Stay in the plugin layer`,plain:`The agent builds the page with plugins. It does not edit the theme or the database.`,tool:`Antigravity`,category:`antigravity`,steps:[`Use this on client WordPress sites.`,`Name the plugins we are allowed to use.`,`Reject any plan that edits theme files.`],body:`Build this on WordPress without editing the theme or the database.

Allowed layer only:
- Lazy Blocks or GreenShift for layout and motion.
- Meta Box or CPT UI if we need fields or a content type.
- WPCode for a small snippet, only if a block cannot do it.

Never:
- Edit theme PHP, theme CSS, or the database directly.
- Install a page builder we do not already use.
- Invent plugin settings you did not check.

First tell me which plugin will own each piece. Wait for yes.

Page to build:
[PAGE AND WHAT IT MUST DO]

Languages:
[FOR EXAMPLE ENGLISH AND KHMER]`},{id:`ag-verify-browser`,title:`Check it in the browser`,plain:`After the change, the agent looks at the real page and reports what it sees.`,tool:`Antigravity`,category:`antigravity`,steps:[`Add this to the end of a build prompt.`,`Ask for phone and desktop.`,`Do not accept "should work" as an answer.`],body:`After the edit, verify it in the browser. Do not tell me it is done from the code alone.

Check:
- The new part is visible on desktop and on a 390px-wide phone.
- No horizontal scroll.
- Buttons can be tapped.
- Text can be read on the background behind it.
- The console shows no new error caused by this change.

Report only what you actually saw. If you could not open the page, say so.

Page:
[URL OR LOCAL PAGE]`},{id:`ag-fix-only`,title:`Fix the bug, nothing else`,plain:`One bug. No cleanup, no new features, no renamed files.`,tool:`Antigravity`,category:`antigravity`,steps:[`Paste the error or describe the wrong behavior.`,`Say what must stay the same.`,`Ask for the cause in one sentence before the patch.`],body:`Fix only this bug. Do not refactor, rename, restyle, or add a feature.

Wrong behavior:
[WHAT HAPPENS]

Expected:
[WHAT SHOULD HAPPEN]

Error text, if any:
[PASTE THE ERROR OR WRITE NONE]

Before editing, tell me the cause in one sentence and the file you will change. Then patch the smallest change that fixes it.`},{id:`ag-bilingual`,title:`Two languages, one page`,plain:`The same page in two languages, without mixing them in one sentence.`,tool:`Antigravity`,category:`antigravity`,steps:[`Name both languages.`,`Say which one is the default.`,`Ask it not to invent translations for prices, names, or legal lines.`],body:`Build or update this page in two languages. Keep them apart.

Languages:
- Default: [LANGUAGE]
- Second: [LANGUAGE]

Rules:
- A visitor sees one language at a time.
- Do not mix both languages in the same sentence.
- Do not translate brand names, prices, phone numbers, or addresses unless I gave the translation.
- If you are unsure of a translation, leave a clear [NEEDS HUMAN TRANSLATION] marker.
- Switching language must not lose the visitor's place on the page.

Page:
[WHAT THE PAGE IS]`},{id:`seo-local-page`,title:`A page people can find`,plain:`A simple service page for one city, with proof and a next step.`,tool:`Claude or ChatGPT`,category:`seo`,steps:[`Fill the brackets with real facts only.`,`Paste into the writer.`,`A human checks every claim before it goes live.`],body:`Write a local service page a real person would search for. Plain words. No hype.

Business: [NAME]
What we do: [ONE SERVICE]
City or area: [PLACE]
Who it is for: [CUSTOMER]
Proof we can say: [REAL REVIEWS, YEARS, OR RESULTS — OR WRITE NONE]
Next step: [CALL, MESSAGE, OR FORM]
Words we must not use: [BANNED PHRASES]

Write:
- One H1 that says the service and the place.
- A first paragraph that says who it helps and what happens next.
- Three short sections a customer actually asks about.
- An FAQ of 4 questions, answered in two sentences each.
- A meta title under 60 characters and a meta description under 155.

Do not invent awards, rankings, or client numbers. If proof is "none", do not fake it.`},{id:`seo-meta`,title:`Title and description`,plain:`The blue link on Google. Short, specific, and not cute.`,tool:`Claude or ChatGPT`,category:`seo`,steps:[`Paste the page's first screen of text.`,`Ask for 3 options.`,`Pick the one a customer would click, not the clever one.`],body:`Write 3 meta titles and 3 meta descriptions for this page.

Rules:
- Title under 60 characters. Description under 155.
- Say the offer and the place if we have one.
- No clickbait, no "unlock", no "elevate".
- Each option must be different, not a word swap.

Page summary:
[WHAT THE PAGE IS ABOUT]

Primary search phrase:
[PHRASE A CUSTOMER TYPES]`},{id:`seo-blog`,title:`Blog outline from a search`,plain:`A useful article outline. Not a fluffy 2,000-word essay.`,tool:`Claude or ChatGPT`,category:`seo`,steps:[`Put in the question a customer actually asks.`,`Ask for the outline first, not the full article.`,`Approve the outline, then ask it to write one section.`],body:`Make an outline for an article that answers a real search.

Question people type:
[THE QUESTION]

Reader:
[WHO]

Facts we can stand behind:
[BULLETS, OR NONE]

Give me:
- A working title.
- The promise of the article in one sentence.
- 5 section headings in the order a beginner needs them.
- Under each heading, 2 bullets of what to say.
- What we should not claim.

Do not write the full article yet.`},{id:`seo-faq`,title:`Questions customers already ask`,plain:`Short answers staff can also paste into chat.`,tool:`Claude or ChatGPT`,category:`seo`,steps:[`Paste real questions from inbox, reviews, or the counter.`,`Add the true answer beside any you already know.`,`Delete any answer that guesses a price or a policy.`],body:`Turn these customer questions into a clear FAQ.

Rules:
- Answer in 2 short sentences.
- If we did not provide the policy, write [ASK THE OWNER] instead of guessing hours, price, allergens, or refunds.
- Use the customer's words in the question.
- Group duplicates.

Questions and any true answers we already have:
[PASTE THEM]`},{id:`seo-gbp`,title:`Google Business post`,plain:`A short update for the map listing. One offer, one action.`,tool:`Claude or ChatGPT`,category:`seo`,steps:[`Say the offer and the dates.`,`Ask for one post, not a campaign.`,`Check the phone number and hours yourself.`],body:`Write one Google Business Profile post.

Business: [NAME]
Offer: [WHAT IS NEW OR ON SPECIAL]
Dates: [WHEN, OR ONGOING]
City: [PLACE]
Action: [CALL, BOOK, OR VISIT]
Detail that must be exact: [PRICE, TIME, OR ADDRESS]

Under 120 words. No hashtags. No fake urgency. End with the action.`},{id:`seo-alt`,title:`Picture descriptions`,plain:`Alt text that says what is in the photo, not a keyword dump.`,tool:`Claude or ChatGPT`,category:`seo`,steps:[`List the file names or describe each photo.`,`Say the page topic once.`,`Keep each line under 140 characters.`],body:`Write alt text for these images.

Rules:
- Describe what a person sees.
- Do not start with "image of".
- Mention the business or dish only if it is actually visible or is the point of the photo.
- One line each. Under 140 characters.

Page topic:
[TOPIC]

Images:
[1. FILE OR DESCRIPTION]
[2. ...]`},{id:`seo-thin`,title:`Rewrite a thin page`,plain:`Keeps the facts, adds the missing answers, cuts the filler.`,tool:`Claude or ChatGPT`,category:`seo`,steps:[`Paste the current page.`,`List what must stay true.`,`Compare the rewrite against the original before publishing.`],body:`Rewrite this page so a customer can decide. Do not add claims that are not in the original or in my notes.

Keep:
[PRICES, NAMES, POLICIES THAT MUST STAY]

Add answers to:
[QUESTIONS THE PAGE IGNORES]

Cut:
- Repeated slogans.
- Sentences that say nothing specific.

Give me the new page in the same headings, plus a short list of what you changed and what you refused to invent.

Current page:
[PASTE]`},{id:`social-fb`,title:`Facebook post`,plain:`One offer, one photo note, one thing to do.`,tool:`Claude or ChatGPT`,category:`social`,steps:[`Fill in the offer with real details.`,`Pick one of the three versions.`,`A person reads it out loud before posting.`],body:`Write 3 Facebook posts for this offer. Each one stands alone.

Business: [NAME]
Offer: [WHAT]
Who it is for: [CUSTOMER]
Proof we can use: [A REAL DETAIL, OR NONE]
Action: [MESSAGE, CALL, OR BOOK]
Tone: warm, plain, like a person at the counter. Not a brand manifesto.

Rules:
- Under 80 words.
- No "excited to announce".
- No more than 3 hashtags, or zero if they feel forced.
- Say the next step once.`},{id:`social-ig`,title:`Instagram caption`,plain:`The first line stops the scroll. The rest tells them what to do.`,tool:`Claude or ChatGPT`,category:`social`,steps:[`Describe the photo in one line.`,`Say the action.`,`Delete hashtags that are not about this post.`],body:`Write 3 Instagram captions.

Photo shows:
[WHAT IS IN THE PICTURE]

Point of the post:
[OFFER, DISH, OUTFIT, OR TIP]

Action:
[COMMENT A WORD, BOOK, OR TAP THE LINK]

Rules:
- First line works even if the rest is cut off.
- Under 60 words after the first line.
- 5 relevant hashtags at the end, not in the sentence.
- No fake scarcity.`},{id:`social-tiktok`,title:`15-second talk`,plain:`A hook, one point, and a last line. Easy to film on a phone.`,tool:`Claude or ChatGPT`,category:`social`,steps:[`Say the one thing the viewer should remember.`,`Ask for words you can say, not a shot novel.`,`Film the hook first.`],body:`Write a 15-second script I can say to the camera.

Topic:
[ONE TIP OR OFFER]

Viewer:
[WHO]

Last line must be:
[THE ASK, LIKE "MESSAGE US THE WORD TABLE"]

Shape:
- 0–2s: hook. A problem or a surprise. No hello.
- 2–12s: one point. No second tip.
- 12–15s: the last line.

Also give me:
- The on-screen text, 6 words or fewer.
- What not to say.

Language:
[LANGUAGE]`},{id:`social-youtube`,title:`YouTube title and thumbnail words`,plain:`A title someone would click, and the few words on the picture.`,tool:`Claude or ChatGPT`,category:`social`,steps:[`Say what the video actually shows.`,`Ask for titles and thumbnail text separately.`,`Do not promise a result the video does not deliver.`],body:`Write packaging for this video. Do not outline the whole video.

What the viewer sees:
[THE REAL VIDEO]

Who it is for:
[VIEWER]

Give me:
- 8 titles under 60 characters. Specific, not vague.
- 6 thumbnail lines, 2 to 4 words each. Big and readable.
- 1 description opening, 2 sentences, no keywords stuffed in.

Mark any title that overclaims.`},{id:`social-comment`,title:`Reply to a comment`,plain:`A short human reply. Thanks, or a calm fix. No essay.`,tool:`Claude or ChatGPT`,category:`social`,steps:[`Paste the comment.`,`Say what we can actually offer.`,`Never promise a refund the owner did not approve.`],body:`Write a public reply to this comment.

Comment:
[PASTE]

Star or mood:
[GOOD / MIXED / UPSET]

What we can truly offer:
[A REDO, A MESSAGE, AN APOLOGY FOR THE EXPERIENCE, OR JUST THANKS]

Rules:
- Under 60 words.
- Mention one specific thing they said.
- Do not argue.
- Do not invent a compensation.
- Sound like the owner, not a help desk script.

Give me 2 versions.`},{id:`social-carousel`,title:`Carousel, one idea per slide`,plain:`Slide 1 is the hook. The last slide is the action.`,tool:`Claude or ChatGPT`,category:`social`,steps:[`Pick one idea, not five.`,`Ask for slide text only.`,`Design later. Do not let the copy get long.`],body:`Write a 6-slide carousel.

Idea:
[ONE LESSON OR OFFER]

Reader:
[WHO]

Slide rules:
- Slide 1: hook, under 8 words.
- Slides 2–5: one point each, under 16 words.
- Slide 6: one action.
- Note under each slide: what the picture should show, in one line.

No hashtags inside the slides.`},{id:`social-story`,title:`Three stories in a row`,plain:`Tap, tap, tap. A problem, a proof, a next step.`,tool:`Claude or ChatGPT`,category:`social`,steps:[`Use a real photo you already have.`,`Keep sticker text huge.`,`The last frame has one link or one word to reply.`],body:`Write 3 Instagram or Facebook story frames.

Frame 1: the problem, sticker text under 6 words, plus what photo to use.
Frame 2: one proof or one detail. Sticker under 8 words.
Frame 3: the action. One sticker. Tell me if it is a link, a poll, or a question box.

Business:
[NAME]
Offer:
[OFFER]
Photo we already have:
[DESCRIBE IT]`},{id:`vibe-feature`,title:`Build this, do not redesign`,plain:`The coder adds one thing and leaves the rest of the app alone.`,tool:`Claude, Cursor, or Antigravity`,category:`vibe`,steps:[`Describe the feature like you would to a new hire.`,`List what must not change.`,`Ask it to stop if the plan gets bigger than the feature.`],body:`Add this feature. Do not redesign the app.

Feature:
[WHAT THE USER CAN DO THAT THEY CANNOT DO NOW]

Done when:
[THE CLICK OR RESULT THAT PROVES IT]

Do not change:
[PAGES, COLORS, OR FLOWS THAT MUST STAY]

Stack:
[WHAT WE ALREADY USE]

If you need a new library or a new page I did not ask for, stop and ask.`},{id:`vibe-explain`,title:`Explain it like I am new`,plain:`What this code does, in normal words, and what you may safely touch.`,tool:`Claude or Antigravity`,category:`vibe`,steps:[`Paste the file or point at it.`,`Ask for plain language.`,`Do not ask it to rewrite unless you want a rewrite.`],body:`Explain this code like I am new. Do not change it.

Cover:
- What it does, in 5 sentences or fewer.
- The one function that matters most.
- What would break if I edit it carelessly.
- Words I should know, with a one-line meaning.

Code or file:
[PASTE OR NAME]`},{id:`vibe-mobile`,title:`Make the phone version work`,plain:`No sideways scroll. Buttons big enough for a thumb.`,tool:`Claude or Antigravity`,category:`vibe`,steps:[`Name the page.`,`Say the phone width is about 390 pixels.`,`Ask for a list of what it changed.`],body:`Fix this page for a phone about 390 pixels wide. Do not redesign the desktop.

Must be true:
- No horizontal scrolling.
- Text does not overflow its box.
- Tap targets are at least 44 pixels.
- The main button is visible without hunting.
- Sticky bars do not cover the button.

Page:
[PAGE]

Report the fixes as a short list. Do not restyle colors unless contrast is failing.`},{id:`vibe-states`,title:`Empty, loading, and error`,plain:`The screen still makes sense when there is no data yet.`,tool:`Claude or Antigravity`,category:`vibe`,steps:[`Name the list or form.`,`Say what the empty screen should tell the person to do.`,`Ask it not to use fake data as the empty state.`],body:`Add the three missing states. Do not change the happy path.

Screen:
[WHICH SCREEN]

Empty: a plain sentence and one action. No fake rows.
Loading: a calm placeholder, not a spinner on top of real buttons that still work.
Error: say what failed in human words and give one retry. Do not show a raw error code as the only message.

Match the type and spacing already on the page.`},{id:`vibe-debug`,title:`Debug this error`,plain:`Find the cause. Propose the smallest fix. Do not rewrite the file.`,tool:`Claude or Antigravity`,category:`vibe`,steps:[`Paste the full error.`,`Say what you clicked just before it.`,`Ask for the cause before any code.`],body:`Debug this. Do not rewrite the project.

What I did:
[CLICKS]

What I expected:
[RESULT]

Error:
[PASTE THE FULL MESSAGE]

Tell me:
1. The most likely cause, in one sentence.
2. The file and the line area.
3. The smallest fix.
4. How to prove it is fixed.

If you are guessing, say you are guessing.`},{id:`img-food`,title:`Food photo, natural light`,plain:`One dish, real table, no plastic shine.`,tool:`Image model or Google Flow`,category:`image`,steps:[`Name the dish and what is actually in it.`,`Pick one angle.`,`Say no text in the image.`],body:`A realistic food photograph of [DISH], shot on a [WOOD / STONE / CERAMIC] table in a small restaurant.

Camera: 45-degree angle, close, 50mm look, shallow depth of field. The dish is sharp. The background is a soft dining room, not a studio infinity wall.

Light: window light from the left, gentle, warm, late afternoon. Soft shadow. No harsh flash. No oily plastic highlights.

On the plate: only [REAL GARNISH]. No extra ingredients.

No text, no logo, no watermark, no hands unless asked. Natural color, not oversaturated.`},{id:`img-product`,title:`Product on a clean table`,plain:`One object, honest materials, room to crop for an ad.`,tool:`Image model or Google Flow`,category:`image`,steps:[`Name the object and its real color.`,`Leave empty space on one side for words later.`,`Ban extra products.`],body:`A clean product photo of [OBJECT], [COLOR AND MATERIAL], on a matte [SURFACE] table.

Three-quarter view. Soft daylight. A single soft shadow. Plenty of empty space on the [LEFT OR RIGHT] for later text.

Background: quiet [CREAM / WARM GREY] wall, slightly out of focus. No props except [ONE SMALL PROP OR NONE].

Photoreal, catalog quality, not 3D plastic. No text, no logo, no watermark, no reflections of a camera.`},{id:`img-outfit`,title:`Full outfit, not one piece`,plain:`A complete look laid out together so a shop can sell the set.`,tool:`Image model or Google Flow`,category:`image`,steps:[`List every piece in the set.`,`Say the customer: salon, cafe, or hotel staff, for example.`,`Ask for one set, arranged, not a collage of random clothes.`],body:`A top-down flat lay of one complete outfit set for [WHO WEARS IT].

Pieces, all in frame:
[TOP]
[BOTTOM]
[SHOES]
[ONE ACCESSORY]

Palette: [COLORS]. Fabrics look real: cotton, linen, or the material I named. Arranged neatly on [BACKGROUND], with even soft light and a little shadow so the clothes have thickness.

This is one coordinated set, not separate products. No model, no mannequin, no text, no logo, no price tag.`},{id:`img-thumb`,title:`Thumbnail still`,plain:`A wide picture with a clear subject and empty space for big words.`,tool:`Image model`,category:`image`,steps:[`Describe the one subject.`,`Leave the left or right third empty.`,`Do not ask the image model to render the title text.`],body:`A 16:9 thumbnail still, no words in the image.

Subject: [PERSON, DISH, OR OBJECT] doing [ONE ACTION].
Mood: [CALM / URGENT / PREMIUM].
Light: clear, readable at small size. Strong subject, simple background.
Composition: subject on the [LEFT OR RIGHT] third. The other third is clean negative space for title text we will add later.

No letters, no logo, no watermark, no tiny details that disappear on a phone.`},{id:`img-character`,title:`Character sheet`,plain:`The same character from the front, side, and back so later clips match.`,tool:`Image model`,category:`image`,steps:[`Describe face, clothes, and age in plain words.`,`Ask for three views on one sheet.`,`Ban text labels if they come out garbled. Add labels in design later.`],body:`A character reference sheet on a plain warm-grey background. The same person three times: front, side, and three-quarter back. Full body. Same outfit, same height, same face.

Person:
[AGE RANGE, BUILD]
[HAIR, FACE, SKIN]
[CLOTHES, COLORS]
[ONE PROP OR NONE]

Style: clean illustrated realism, even light, no drama pose, arms relaxed. Consistent design across all three. No text, no speech bubbles, no extra characters.`},{id:`img-place`,title:`Shop or salon, ready for guests`,plain:`The real kind of room, tidy, with believable light.`,tool:`Image model`,category:`image`,steps:[`Name the business type and 3 things that must be visible.`,`Say the time of day.`,`No crowds unless you ask for people.`],body:`A realistic photo of a [CAFE / SALON / CLINIC / HOTEL CORNER] in [CITY VIBE], ready before guests arrive.

Must be visible:
[COUNTER OR CHAIR]
[ONE SIGNATURE OBJECT]
[MATERIALS: WOOD, TILE, PLANTS]

Light: [MORNING WINDOW / WARM EVENING LAMPS]. Tidy, not sterile, not luxury-fantasy marble unless I said so. No readable sign text. No logos. No warped furniture. No people, unless I add them below.

People:
[NONE, OR DESCRIBE]`},{id:`img-logo`,title:`Simple logo mark`,plain:`One symbol. Flat. Looks fine at tiny size.`,tool:`Image model`,category:`image`,steps:[`Say the one object the mark is based on.`,`Pick one color plus ink.`,`Ask for flat vector, not a 3D mockup.`],body:`A flat vector logo mark of [ONE SIMPLE OBJECT], centered, on an off-white background.

Style: geometric, few shapes, thick enough to read at favicon size. Colors: [INK COLOR] and [ONE ACCENT]. No gradients, no mockup, no paper texture, no 3D, no photorealism.

No letters. No words. Plenty of margin around the mark.`},{id:`vid-fight`,title:`One clean fight beat`,plain:`One attack, one block, one reaction. The hit is readable.`,tool:`Video model`,category:`video`,steps:[`Use a start frame if you have character art.`,`Describe one exchange only.`,`Generate the next beat as a new clip.`],body:`Duration: 6 seconds. Aspect: 16:9. One continuous shot. 24fps look.

Two adults in a training hall, [DESCRIBE FIGHTER A] and [DESCRIBE FIGHTER B], same outfits as the reference if one is attached.

Beat:
- Fighter A, on the left, steps in and throws one straight punch.
- The fist meets Fighter B's raised forearm guard around the 2-second mark.
- The guard holds. Fighter B's weight shifts back. Both hold for a moment.
- No second strike. No weapons. No blood. No crowd.

Camera: locked side-on, waist height, both full bodies in frame. Late-afternoon sun from the side. Dust in the light. Natural motion blur only on the fast arm.

Sound: one dull forearm block, a short scuff of shoes, room tone. No music. No dialogue.`},{id:`vid-drama`,title:`Premium drama cold open`,plain:`Three quiet shots and a title-card moment. No franchise characters.`,tool:`Video model`,category:`video`,steps:[`Invent an original place and person. Do not name a show.`,`Keep one camera move per shot.`,`Ask for letterbox and no on-screen title text if text renders badly.`],body:`A premium streaming-drama cold open. Original story. Not based on any existing show or character.

Duration: 10 seconds. Aspect 16:9. Letterboxed. Anamorphic feel, gentle falloff, restrained color, fine grain.

Shot 1 (0–3s): slow push-in on [A QUIET OBJECT] in [A REAL ROOM]. Practical lamp. No people yet.
Shot 2 (3–7s): [PERSON] enters and stops when they see [THE OBJECT]. One step. Face readable. No dialogue.
Shot 3 (7–10s): hold on their face. A distant city hum. Then fade toward black.

No logos, no title text, no recognizable actors, no blood, no jump scare. Sound is room tone and one soft footstep.`},{id:`vid-sizzle`,title:`Food, six seconds`,plain:`One dish hits the pan or the plate. That is the whole clip.`,tool:`Video model`,category:`video`,steps:[`Name the dish.`,`One action only.`,`No hands in frame unless the pour needs a hand.`],body:`Duration: 6 seconds. Aspect 9:16. One shot.

Close-up of [DISH]. Action: [SAUCE POURS / NOODLES LIFT / GRILL FLARE], once.

Camera: slow push-in, macro, 50mm look. Warm kitchen practicals. Steam visible. Shallow focus. The food stays appetizing and real, not candy-colored.

No text, no logo, no face. Sound: the real action (sizzle, pour, or clink) and a quiet kitchen. No music.`},{id:`vid-walk`,title:`Walk into the shop`,plain:`A short point-of-view from the door to the counter.`,tool:`Video model`,category:`video`,steps:[`Describe the first thing at the door.`,`Describe the counter.`,`Keep the walk slow and steady.`],body:`Duration: 8 seconds. Aspect 9:16. One continuous point-of-view walk.

Start at the door of a [CAFE / SALON / CLINIC]. Walk slowly forward to the counter. Pass [ONE REAL DETAIL]. End framed on [THE COUNTER, CHAIR, OR MENU BOARD WITH NO READABLE TEXT].

Light: [DAYLIGHT / WARM LAMPS]. Steady camera, no whip, no drone. A staff member may nod once, no speaking.

No logos, no readable signage, no warped architecture. Sound: soft room tone and footsteps.`},{id:`vid-orbit`,title:`Product turns once`,plain:`The object rotates a little. The camera does not fly around the room.`,tool:`Video model`,category:`video`,steps:[`Start from a product still if you have one.`,`Ask for a small turn, not a full circus orbit.`,`Keep the background still.`],body:`Duration: 6 seconds. Aspect 1:1.

[PRODUCT] sits on a [SURFACE]. It rotates about 30 degrees, smooth and slow, as if on a quiet turntable. Camera locked. Background does not move. Soft daylight, one shadow.

No text, no extra objects appearing, no morphing, no logo. Sound: almost none, a faint room tone.`},{id:`vid-template`,title:`Fill-in video formula`,plain:`The order that makes clips less random: shot, person, action, place, lens, light, mood, sound.`,tool:`Any video model`,category:`video`,steps:[`Fill every line. Do not skip sound.`,`One camera move. One action.`,`If you need two actions, make two clips.`],body:`Duration: [6 / 10 / 15] seconds. Aspect: [16:9 / 9:16 / 1:1]. One shot. One camera move. One subject action.

Shot and camera: [LOCKED / SLOW PUSH-IN / SLOW ORBIT]
Subject: [WHO OR WHAT]
Action: [ONE VERB]
Setting: [WHERE]
Lens: [WIDE / 35MM / 50MM CLOSE]
Light and color: [TIME OF DAY AND PALETTE]
Mood: [THREE WORDS]
Sound: [WHAT WE HEAR]. No music unless I wrote music.

Do not add: text, logos, extra people, a second action, or a cut.`},{id:`web-master`,title:`Write the master brief first`,plain:`Claude writes the plan for a fancy site before it writes any code.`,tool:`Claude`,category:`web3d`,steps:[`Fill the product, the audience, and the feeling.`,`Read the brief. Cut sections you do not need.`,`Only then say: now build section one.`],body:`Do not write code yet. Write a master build brief I can hand back to you.

Product: [WHAT IT IS]
Audience: [WHO]
Feeling: [FOR EXAMPLE CALM, DARK, WARM PAPER, ONE RED-ORANGE ACCENT]
Must-have sections: [HERO, PROOF, OFFER, FAQ, CONTACT]
Assets I already have: [PHOTOS, VIDEO, OR NONE]

The brief must specify:
- Tech: Three.js for one hero object only, GSAP with ScrollTrigger for scroll, no animation library soup.
- The 3D object: what it is, how it moves on load, how scroll changes it.
- Scroll story, section by section: what pins, what scrubs, what stays still.
- Type: one display face, one body face. Big headlines, short lines.
- Mobile: the 3D becomes a still or a very light motion. The page still works.
- What not to copy: no fake Apple layout, no purple gradient blobs, no lorem ipsum.

Stop after the brief.`},{id:`web-scroll-hero`,title:`Scroll-driven 3D hero`,plain:`One object in the hero. The page scrolls. The object turns with the scroll.`,tool:`Claude`,category:`web3d`,steps:[`Paste this after the brief is approved.`,`Name the real headlines.`,`Check the phone version does not spin forever.`],body:`Build a single-page site with one scroll-driven 3D hero. Output a complete page I can open.

Stack:
- Three.js from a CDN for one object only: [OBJECT, FOR EXAMPLE A LOW-POLY MARK OR A TORUS KNOT].
- GSAP and ScrollTrigger. The hero pins while the object rotates one full turn, scrubbed to scroll, eased with a damped lerp so it does not jitter.
- After the pin, normal sections scroll: [SECTION NAMES].

Look:
- Background [CREAM / INK]. Accent [COLOR] used only on the main button and one small detail.
- Headline: "[EXACT HEADLINE]". Subline: "[EXACT SUBLINE]".
- Two buttons. The canvas must not block clicks. Overlay container is pointer-events none. Buttons are pointer-events auto.

Rules:
- Resize cleanly.
- Reduce motion: if the visitor prefers reduced motion, show the object still.
- On a narrow phone, skip the pin and show a lighter or static object.
- No extra 3D scenes. No lorem ipsum. No purple glow.

Real copy for each section:
[PASTE THE LINES]`},{id:`web-particle`,title:`Quiet particle field`,plain:`A slow field of particles behind the words. The button still clicks.`,tool:`Claude`,category:`web3d`,steps:[`Use this for a studio or product hero.`,`Keep the particle count modest.`,`Put the real headline in quotes.`],body:`Create a single-file HTML page.

Hero: a full-viewport Three.js particle field, loaded from a CDN. About 8,000 particles, not 100,000. Slow drift. Color shifts from warm paper-white to a soft red-orange. Dark ink background. No orbit carnival. A gentle mouse parallax is enough.

Centered overlay:
- Headline: "[HEADLINE]"
- Subline: "[ONE SENTENCE]"
- One button: "[BUTTON LABEL]" linking to #[SECTION]

The overlay must not block the whole page: pointer-events none on the text wrap, pointer-events auto on the button. Below the hero, add three short real sections: [NAMES AND ONE LINE EACH].

Handle resize. Respect prefers-reduced-motion with a still frame. No giant bloom, no postprocessing stack.`},{id:`web-one-page`,title:`Fast one-page with one shape`,plain:`Most of the page is normal and quick. One shape in the hero does the magic.`,tool:`Claude`,category:`web3d`,steps:[`Use this when the full 3D page would be too heavy.`,`Give real services, not placeholders.`,`Ask it to keep the shape out of the lower sections.`],body:`Create a single-file one-page site for [STUDIO OR PRODUCT NAME].

Sections: hero, services, work, contact. Clean HTML and CSS. Plenty of space. Type is a serif headline and a plain sans body. Accent is a single red-orange. Background is warm paper. Text is near-black. No gradient blobs.

3D, hero only: one low-poly abstract shape, Three.js from a CDN, top of the hero, slow rotation, pauses when off screen. It does not follow the user through every section. On small screens, replace it with a static inline SVG of the same shape.

Copy:
- Hero: "[HEADLINE]" / "[SUBLINE]" / button "[ACTION]"
- Services: [THREE REAL SERVICES]
- Work: [THREE REAL OR CLEARLY LABELED EXAMPLE PIECES]
- Contact: [WHAT TO DO NEXT]

Mobile friendly. Resize handled. No fake client logos.`},{id:`web-mascot`,title:`Mascot that notices you`,plain:`A small character idles and looks toward the cursor. It never blocks the button.`,tool:`Claude`,category:`web3d`,steps:[`Describe the character in simple shapes if you have no 3D file.`,`Say where it sits.`,`Tell it to get out of the way on a phone.`],body:`Add a small live mascot to this page. Do not rebuild the page.

Character: [DESCRIBE, OR "simple geometric person in brand colors"].
Place: [CORNER], sitting above the content, never covering the main button or the headline.

Behavior:
- Idle loop.
- Looks toward the cursor with a small, damped turn. No jumps.
- On click anywhere empty, a short nod, then back to idle.
- On a phone, hide the mascot or park it so it does not cover taps.
- prefers-reduced-motion: freeze on a friendly pose.

Use Three.js or a lightweight canvas. If a model file is not provided, build the character from simple meshes. No video loop. No sound.

Page context:
[FRAMEWORK OR "PLAIN HTML"]`},{id:`web-wp-gsap`,title:`GSAP section, WordPress safe`,plain:`One animated section that can live in a block, not a theme rewrite.`,tool:`Claude`,category:`web3d`,steps:[`Say which block tool you use.`,`Ask for one section, with the script scoped.`,`Tell it not to touch the theme.`],body:`Build one animated section I can paste into WordPress as a custom HTML block or a WPCode snippet. Do not edit the theme.

Section job:
[WHAT THE VISITOR SEES ON SCROLL]

Motion:
- GSAP + ScrollTrigger.
- The section reveals in a clear order: label, headline, one paragraph, then cards.
- Scrub only if I said scrub. Otherwise play once when it enters.
- Respect prefers-reduced-motion.

Constraints:
- Scope every selector under a unique wrapper id: [SECTION-ID].
- Do not style the whole site. Do not load a second copy of GSAP if one may already exist. Tell me the exact script tags to add once.
- Works inside a block that is not full width by default. Give the wrapper its own max width.
- Phone: stack, no pin that traps the scroll.

Copy:
[HEADLINE AND LINES]`},{id:`web-mobile-fallback`,title:`Fancy on desktop, calm on a phone`,plain:`The 3D stays. The phone gets a lighter version that still sells.`,tool:`Claude`,category:`web3d`,steps:[`Paste this when a 3D page feels broken on mobile.`,`Keep the words and the button.`,`Do not let it delete the desktop scene.`],body:`Keep the desktop 3D scene. Fix the small-screen version. Do not remove the desktop effect.

On screens under 800px:
- Do not pin the scroll.
- Do not run a heavy particle system. Use a still poster or a very light motion.
- Headline, subline, and the main button appear immediately. No waiting on WebGL.
- No horizontal overflow. Button is at least 44px tall.
- If WebGL fails, show the same headline and button on the paper background.

Tell me what you changed for mobile versus desktop.

Page:
[DESCRIBE OR PASTE]`}];function m(e){return f.find(t=>t.id===e)??f[0]}function h(e){let t=e.match(/\[[^\]\n]{2,80}\]/g)??[],n=[];for(let e of t)n.includes(e)||n.push(e);return n.slice(0,8)}var g=t(),_=`prompt-shelf-saved`,v=`prompt-shelf-custom`,y=[{label:`A post`,detail:`Facebook, Instagram, TikTok, YouTube`,cat:`social`},{label:`A Google page`,detail:`Titles, local pages, FAQs`,cat:`seo`},{label:`A picture`,detail:`Food, product, outfit, thumbnail`,cat:`image`},{label:`A video`,detail:`Fight beat, drama, food, shop`,cat:`video`},{label:`A fancy website`,detail:`3D and scroll, for Claude`,cat:`web3d`},{label:`Teach Grok Bot`,detail:`Grill me, customer check, handoff`,cat:`grokbot`},{label:`Antigravity`,detail:`Plan first, WordPress, skills`,cat:`antigravity`},{label:`Tell a coder`,detail:`Build one thing, do not redesign`,cat:`vibe`}];function b(e){try{let t=localStorage.getItem(e);if(!t)return[];let n=JSON.parse(t);return Array.isArray(n)?n.filter(e=>typeof e==`string`):[]}catch{return[]}}function x(){try{let e=localStorage.getItem(v);if(!e)return[];let t=JSON.parse(e);return Array.isArray(t)?t.filter(S):[]}catch{return[]}}function S(e){if(!e||typeof e!=`object`)return!1;let t=e;return typeof t.id==`string`&&typeof t.title==`string`&&typeof t.plain==`string`&&typeof t.tool==`string`&&typeof t.body==`string`&&typeof t.category==`string`&&Array.isArray(t.steps)&&t.steps.length===3}async function C(e){try{await navigator.clipboard.writeText(e)}catch{let t=document.createElement(`textarea`);t.value=e,t.setAttribute(`readonly`,``),t.style.position=`fixed`,t.style.left=`-9999px`,document.body.appendChild(t),t.select(),document.execCommand(`copy`),t.remove()}}function w(e){return e.map(e=>{let t=m(e.category).label;return`## ${e.title}

For: ${e.plain}

Tool: ${e.tool}
Category: ${t}

${e.body}
`}).join(`
---

`)}function T(){let[e,t]=(0,d.useState)(``),[n,r]=(0,d.useState)(`all`),[S,T]=(0,d.useState)(null),[k,A]=(0,d.useState)(!1),[j,M]=(0,d.useState)(!1),[N,P]=(0,d.useState)(null),[F,I]=(0,d.useState)([]),[L,R]=(0,d.useState)([]);(0,d.useEffect)(()=>{I(b(_)),R(x())},[]),(0,d.useEffect)(()=>{if(!N)return;let e=window.setTimeout(()=>P(null),2400);return()=>window.clearTimeout(e)},[N]),(0,d.useEffect)(()=>{let e=!!(S||k||j);return document.body.style.overflow=e?`hidden`:``,()=>{document.body.style.overflow=``}},[S,k,j]);let z=(0,d.useMemo)(()=>[...p,...L],[L]),B=(0,d.useMemo)(()=>{let t=e.trim().toLowerCase();return z.filter(e=>n===`saved`&&!F.includes(e.id)||n!==`all`&&n!==`saved`&&e.category!==n?!1:!t||`${e.title} ${e.plain} ${e.tool} ${e.body}`.toLowerCase().includes(t))},[z,n,e,F]),V=z.find(e=>e.id===S)??null;function H(e){I(e),localStorage.setItem(_,JSON.stringify(e))}function U(e){H(F.includes(e)?F.filter(t=>t!==e):[...F,e])}async function W(e){await C(e.body),P(e.id)}function G(){let e=new Blob([w(z)],{type:`text/markdown`}),t=URL.createObjectURL(e),n=document.createElement(`a`);n.href=t,n.download=`prompt-shelf.md`,n.click(),URL.revokeObjectURL(t)}return(0,g.jsxs)(`div`,{className:`min-h-dvh bg-paper text-ink`,children:[(0,g.jsx)(`header`,{className:`border-b border-line bg-paper`,children:(0,g.jsxs)(`div`,{className:`mx-auto flex max-w-5xl flex-col gap-6 px-4 py-6 sm:px-6`,children:[(0,g.jsxs)(`div`,{className:`flex items-start justify-between gap-4`,children:[(0,g.jsxs)(`div`,{children:[(0,g.jsx)(`p`,{className:`text-sm font-medium tracking-wide text-ember`,children:`Clear Brand Studio`}),(0,g.jsx)(`h1`,{className:`mt-1 font-display text-4xl font-semibold tracking-tight sm:text-5xl`,children:`Prompt Shelf`}),(0,g.jsx)(`p`,{className:`mt-2 max-w-xl text-base leading-relaxed text-muted`,children:`Tap a card. Press the orange Copy button. Paste it into the tool named on the card. Change anything inside [square brackets].`})]}),(0,g.jsxs)(`button`,{type:`button`,onClick:G,className:`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-line bg-card px-4 text-sm font-medium`,children:[(0,g.jsx)(o,{className:`size-4`,"aria-hidden":!0}),`Save for Git`]})]}),(0,g.jsx)(`ol`,{className:`grid gap-3 sm:grid-cols-3`,children:[[`1`,`Pick a card`],[`2`,`Press Copy`],[`3`,`Paste it`]].map(([e,t])=>(0,g.jsxs)(`li`,{className:`flex items-center gap-3 rounded-2xl border border-line bg-card px-4 py-3`,children:[(0,g.jsx)(`span`,{className:`flex size-9 items-center justify-center rounded-full bg-ember font-medium text-ember-ink`,children:e}),(0,g.jsx)(`span`,{className:`font-medium`,children:t})]},e))}),(0,g.jsxs)(`label`,{className:`block`,children:[(0,g.jsx)(`span`,{className:`sr-only`,children:`Search prompts`}),(0,g.jsxs)(`span`,{className:`flex min-h-14 items-center gap-3 rounded-2xl border border-line bg-card px-4 focus-within:border-ember`,children:[(0,g.jsx)(c,{className:`size-5 text-muted`,"aria-hidden":!0}),(0,g.jsx)(`input`,{value:e,onChange:e=>t(e.target.value),placeholder:`What do you need? Try facebook, grill, food, website`,className:`w-full bg-transparent py-3 text-base outline-none placeholder:text-muted`}),e?(0,g.jsx)(`button`,{type:`button`,onClick:()=>t(``),className:`min-h-11 min-w-11 text-muted`,"aria-label":`Clear search`,children:(0,g.jsx)(u,{className:`mx-auto size-4`})}):null]})]}),(0,g.jsxs)(`div`,{className:`flex flex-wrap gap-2`,children:[(0,g.jsxs)(E,{active:n===`all`,onClick:()=>r(`all`),children:[`All `,z.length]}),(0,g.jsxs)(E,{active:n===`saved`,onClick:()=>r(`saved`),children:[`Saved `,F.length]}),f.map(e=>(0,g.jsx)(E,{active:n===e.id,onClick:()=>r(e.id),children:e.label},e.id))]})]})}),(0,g.jsxs)(`main`,{className:`mx-auto max-w-5xl px-4 py-6 sm:px-6`,children:[(0,g.jsxs)(`div`,{className:`mb-5 flex flex-wrap items-end justify-between gap-3`,children:[(0,g.jsxs)(`div`,{children:[(0,g.jsx)(`h2`,{className:`font-display text-2xl font-semibold`,children:n===`all`?`Every prompt`:n===`saved`?`Saved on this browser`:m(n).label}),(0,g.jsx)(`p`,{className:`mt-1 text-sm text-muted`,children:n===`all`?`New ones you add stay on this browser until you download them for the repo.`:n===`saved`?`Stars stay on this browser only.`:m(n).blurb})]}),(0,g.jsxs)(`div`,{className:`flex gap-2`,children:[(0,g.jsx)(`button`,{type:`button`,onClick:()=>A(!0),className:`min-h-11 rounded-full border border-line bg-card px-4 text-sm font-medium`,children:`I am not sure`}),(0,g.jsxs)(`button`,{type:`button`,onClick:()=>M(!0),className:`inline-flex min-h-11 items-center gap-2 rounded-full bg-ember px-4 text-sm font-medium text-ember-ink`,children:[(0,g.jsx)(s,{className:`size-4`,"aria-hidden":!0}),`Add one we learned`]})]})]}),n===`all`&&!e?(0,g.jsx)(`div`,{className:`mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4`,children:f.map(e=>(0,g.jsxs)(`button`,{type:`button`,onClick:()=>r(e.id),className:`rounded-2xl border border-line bg-card p-4 text-left hover:border-ember`,children:[(0,g.jsx)(`p`,{className:`text-xs font-medium tracking-wide text-ember`,children:e.kid}),(0,g.jsx)(`p`,{className:`mt-1 font-display text-xl font-semibold`,children:e.label}),(0,g.jsx)(`p`,{className:`mt-1 text-sm leading-relaxed text-muted`,children:e.blurb})]},e.id))}):null,B.length===0?(0,g.jsxs)(`div`,{className:`rounded-2xl border border-line bg-card px-5 py-10 text-center`,children:[(0,g.jsx)(`p`,{className:`font-display text-2xl font-semibold`,children:`Nothing matched.`}),(0,g.jsx)(`p`,{className:`mt-2 text-muted`,children:`Try a simpler word, like facebook, video, or grill.`}),(0,g.jsx)(`button`,{type:`button`,onClick:()=>{t(``),A(!0)},className:`mt-5 min-h-11 rounded-full bg-ember px-5 font-medium text-ember-ink`,children:`Help me pick`})]}):(0,g.jsx)(`ul`,{className:`flex flex-col gap-3`,children:B.map(e=>(0,g.jsx)(`li`,{children:(0,g.jsx)(`article`,{className:`rounded-2xl border border-line bg-card p-4 sm:p-5`,children:(0,g.jsxs)(`div`,{className:`flex flex-col gap-4 sm:flex-row sm:items-start`,children:[(0,g.jsxs)(`button`,{type:`button`,onClick:()=>T(e.id),className:`min-w-0 flex-1 text-left`,children:[(0,g.jsxs)(`p`,{className:`text-xs font-medium tracking-wide text-ember`,children:[m(e.category).label,` · `,e.tool]}),(0,g.jsx)(`h3`,{className:`mt-1 font-display text-2xl font-semibold leading-tight`,children:e.title}),(0,g.jsx)(`p`,{className:`mt-2 text-base leading-relaxed text-muted`,children:e.plain})]}),(0,g.jsxs)(`div`,{className:`flex shrink-0 gap-2`,children:[(0,g.jsx)(`button`,{type:`button`,onClick:()=>U(e.id),"aria-pressed":F.includes(e.id),"aria-label":F.includes(e.id)?`Unsave`:`Save`,className:`inline-flex min-h-12 min-w-12 items-center justify-center rounded-full border border-line`,children:(0,g.jsx)(l,{className:`size-5 ${F.includes(e.id)?`fill-ember text-ember`:`text-ink`}`})}),(0,g.jsxs)(`button`,{type:`button`,onClick:()=>W(e),className:`inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-ember px-5 font-medium text-ember-ink sm:flex-none`,children:[N===e.id?(0,g.jsx)(i,{className:`size-4`}):(0,g.jsx)(a,{className:`size-4`}),N===e.id?`Copied`:`Copy`]})]})]})})},e.id))})]}),N&&!V?(0,g.jsx)(`div`,{className:`fixed inset-x-0 bottom-4 z-30 mx-auto w-[min(100%-2rem,28rem)] rounded-2xl bg-ink px-4 py-3 text-center text-sm text-ember-ink`,children:`Copied. Paste it now. Change the [brackets] first if you see any.`}):null,V?(0,g.jsxs)(D,{title:V.title,onClose:()=>T(null),children:[(0,g.jsxs)(`p`,{className:`text-sm font-medium text-ember`,children:[m(V.category).label,` · Paste into `,V.tool]}),(0,g.jsx)(`h2`,{className:`mt-2 font-display text-3xl font-semibold leading-tight`,children:V.title}),(0,g.jsx)(`p`,{className:`mt-3 text-lg leading-relaxed`,children:V.plain}),(0,g.jsx)(`h3`,{className:`mt-6 text-sm font-medium tracking-wide text-muted`,children:`Do this`}),(0,g.jsx)(`ol`,{className:`mt-2 flex flex-col gap-2`,children:V.steps.map((e,t)=>(0,g.jsxs)(`li`,{className:`flex gap-3 rounded-2xl bg-ember-soft px-4 py-3`,children:[(0,g.jsx)(`span`,{className:`font-medium text-ember`,children:t+1}),(0,g.jsx)(`span`,{children:e})]},e))}),h(V.body).length>0?(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(`h3`,{className:`mt-6 text-sm font-medium tracking-wide text-muted`,children:`Change these words`}),(0,g.jsx)(`ul`,{className:`mt-2 flex flex-col gap-2`,children:h(V.body).map(e=>(0,g.jsx)(`li`,{className:`rounded-xl border border-line bg-card px-3 py-2 font-medium`,children:e},e))})]}):(0,g.jsx)(`p`,{className:`mt-6 text-sm text-muted`,children:`No blanks. You can paste this as it is.`}),(0,g.jsx)(`h3`,{className:`mt-6 text-sm font-medium tracking-wide text-muted`,children:`The prompt`}),(0,g.jsx)(`pre`,{className:`mt-2 overflow-x-auto whitespace-pre-wrap rounded-2xl border border-line bg-card p-4 font-sans text-sm leading-relaxed`,children:V.body}),(0,g.jsxs)(`div`,{className:`sticky bottom-0 mt-5 flex gap-2 bg-paper py-3`,children:[(0,g.jsx)(`button`,{type:`button`,onClick:()=>U(V.id),className:`min-h-14 min-w-14 rounded-full border border-line bg-card`,"aria-label":F.includes(V.id)?`Unsave`:`Save`,children:(0,g.jsx)(l,{className:`mx-auto size-5 ${F.includes(V.id)?`fill-ember text-ember`:``}`})}),(0,g.jsxs)(`button`,{type:`button`,onClick:()=>W(V),className:`inline-flex min-h-14 flex-1 items-center justify-center gap-2 rounded-full bg-ember px-5 text-base font-medium text-ember-ink`,children:[N===V.id?(0,g.jsx)(i,{className:`size-5`}):(0,g.jsx)(a,{className:`size-5`}),N===V.id?`Copied. Go paste it.`:`Copy this prompt`]})]})]}):null,k?(0,g.jsxs)(D,{title:`What do you want to make?`,onClose:()=>A(!1),children:[(0,g.jsx)(`p`,{className:`text-lg leading-relaxed`,children:`Tap one. You will see only those prompts.`}),(0,g.jsx)(`div`,{className:`mt-4 grid gap-3`,children:y.map(e=>(0,g.jsxs)(`button`,{type:`button`,onClick:()=>{r(e.cat),t(``),A(!1)},className:`rounded-2xl border border-line bg-card px-4 py-4 text-left hover:border-ember`,children:[(0,g.jsx)(`span`,{className:`block font-display text-2xl font-semibold`,children:e.label}),(0,g.jsx)(`span`,{className:`mt-1 block text-sm text-muted`,children:e.detail})]},e.cat))})]}):null,j?(0,g.jsx)(O,{onClose:()=>M(!1),onSave:e=>{let t=[e,...L];R(t),localStorage.setItem(v,JSON.stringify(t)),M(!1),T(e.id),r(`all`)}}):null]})}function E({active:e,onClick:t,children:n}){return(0,g.jsx)(`button`,{type:`button`,onClick:t,"aria-pressed":e,className:`min-h-11 rounded-full px-4 text-sm font-medium ${e?`bg-ember text-ember-ink`:`border border-line bg-card text-ink`}`,children:n})}function D({title:e,onClose:t,children:n}){return(0,d.useEffect)(()=>{function e(e){e.key===`Escape`&&t()}return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[t]),(0,g.jsx)(`div`,{className:`fixed inset-0 z-40 flex items-end justify-center bg-ink/40 sm:items-center sm:p-6`,children:(0,g.jsxs)(`div`,{role:`dialog`,"aria-modal":`true`,"aria-label":e,className:`max-h-[100dvh] w-full overflow-y-auto bg-paper px-4 py-4 sm:max-h-[90dvh] sm:max-w-2xl sm:rounded-3xl sm:border sm:border-line sm:px-6`,children:[(0,g.jsx)(`div`,{className:`mb-2 flex justify-end`,children:(0,g.jsxs)(`button`,{type:`button`,onClick:t,className:`inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-card px-4 text-sm font-medium`,children:[(0,g.jsx)(u,{className:`size-4`,"aria-hidden":!0}),`Close`]})}),n]})})}function O({onClose:e,onSave:t}){let[n,r]=(0,d.useState)(``),[i,a]=(0,d.useState)(``),[o,s]=(0,d.useState)(`Grok Bot`),[c,l]=(0,d.useState)(`grokbot`),[u,p]=(0,d.useState)(``),[m,h]=(0,d.useState)(``);return(0,g.jsxs)(D,{title:`Add a prompt`,onClose:e,children:[(0,g.jsx)(`h2`,{className:`font-display text-3xl font-semibold`,children:`Add one we learned`}),(0,g.jsx)(`p`,{className:`mt-2 text-muted`,children:`It stays on this browser. Use Save for Git when you want it in the private repo.`}),(0,g.jsxs)(`form`,{className:`mt-5 flex flex-col gap-4`,onSubmit:e=>{e.preventDefault(),!n.trim()||!u.trim()?h(`Add a name and the prompt. Those two are required.`):t({id:`custom-${Date.now()}`,title:n.trim(),plain:i.trim()||`A prompt we added ourselves.`,tool:o.trim()||`Any`,category:c,steps:[`Read what this prompt is for.`,`Change any words in [brackets].`,`Press Copy and paste it into the tool.`],body:u.trim()})},children:[(0,g.jsx)(k,{label:`Name`,value:n,onChange:r,placeholder:`Grill the menu page`}),(0,g.jsx)(k,{label:`What it is for, in one sentence`,value:i,onChange:a,placeholder:`Use this when the page sounds like a robot.`}),(0,g.jsxs)(`label`,{className:`block text-sm font-medium`,children:[`Where to paste it`,(0,g.jsx)(`input`,{value:o,onChange:e=>s(e.target.value),className:`mt-1 min-h-12 w-full rounded-2xl border border-line bg-card px-3 text-base font-normal outline-none focus:border-ember`})]}),(0,g.jsxs)(`label`,{className:`block text-sm font-medium`,children:[`Shelf`,(0,g.jsx)(`select`,{value:c,onChange:e=>l(e.target.value),className:`mt-1 min-h-12 w-full rounded-2xl border border-line bg-card px-3 text-base font-normal outline-none focus:border-ember`,children:f.map(e=>(0,g.jsx)(`option`,{value:e.id,children:e.label},e.id))})]}),(0,g.jsxs)(`label`,{className:`block text-sm font-medium`,children:[`The prompt`,(0,g.jsx)(`textarea`,{value:u,onChange:e=>p(e.target.value),rows:8,placeholder:`Paste the prompt. Put words to change inside [BRACKETS].`,className:`mt-1 w-full rounded-2xl border border-line bg-card px-3 py-3 font-sans text-base font-normal leading-relaxed outline-none focus:border-ember`})]}),m?(0,g.jsx)(`p`,{className:`text-sm font-medium text-ember`,children:m}):null,(0,g.jsx)(`button`,{type:`submit`,className:`min-h-14 rounded-full bg-ember text-base font-medium text-ember-ink`,children:`Put it on the shelf`})]})]})}function k({label:e,value:t,onChange:n,placeholder:r}){return(0,g.jsxs)(`label`,{className:`block text-sm font-medium`,children:[e,(0,g.jsx)(`input`,{value:t,onChange:e=>n(e.target.value),placeholder:r,className:`mt-1 min-h-12 w-full rounded-2xl border border-line bg-card px-3 text-base font-normal outline-none placeholder:text-muted focus:border-ember`})]})}function A(){return(0,g.jsx)(T,{})}export{A as component};