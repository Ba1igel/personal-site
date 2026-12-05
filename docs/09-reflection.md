# 9. Reflection

**What vibe coding changed.** I write backend code in Go; a React frontend would normally take me days. With an agentic assistant, all five pages in three languages worked on the first day. The speed was real, but it moved my work elsewhere. I wrote fewer lines myself and spent much more time deciding, checking and correcting. The assistant could not know whether a page was true about me, readable on my phone, or safe on a public server. Those questions stayed mine.

**Where the AI was wrong.** The first version passed the TypeScript check and still had visible bugs:
- The form fields were invisible on the dark cards (DEF-01).
- On a 375 px phone the header broke the word "ENG" into two lines (DEF-02).
- The automated accessibility test found that the language links had a screen-reader name that did not match their visible text (DEF-04).
- The first CSS setup loaded the whole UI library, 691 kB, when the site needed 95 kB (DEF-03).

The most interesting mistake came from the second agent I used as a reviewer. The first agent wrote both a privacy statement (an IP hash is kept "for up to 10 minutes") and the PHP code. Only the independent review noticed that the code kept those hashes until the next message arrived, which could be weeks. The statement sounded responsible and was false. I learned that AI output can be consistent in style and inconsistent in meaning, and that the best defence is a second reader with a different task, plus tests that check behaviour, not appearance.

**What I accepted and rejected.** I did not take every suggestion:
- **Corrected:** I took the idea of R-1 but chose a different fix. Counters now live only for one 10-minute window and use a window-based code, and I rewrote the privacy text in all three languages to say exactly that.
- **Rejected R-4:** the reviewer suggested reading the visitor's IP from a forwarded header. Any client can fake that header, so the "fix" would have opened a hole to close a small inconvenience.
- **Rejected R-7:** mapping server errors back to form fields would add complexity for a case real visitors do not hit.

Rejecting a confident, well-written suggestion was harder than accepting one, and I think that skill matters more than prompting.

**Requirements and testing.** Requirements with IDs and Given/When/Then criteria felt like paperwork at first, but they made every test, finding and defect point to an ID. When the reviewer said "AC-11 is broken when the visitor opens the bare domain", I could write test T-23 first, see it fail on the old build, fix the code and see it pass.

**Ethics and privacy.** A personal website is still a product that collects data. I decided not to publish grades, my phone number, my address or any document numbers, and to keep my student ID out of the public repository. The AI was willing to "improve" my profile, so I set a rule: every claim must come from me or from a public repository. Project descriptions were written from each README. Where I had not given details, the text stayed general.

**What I would do differently.** I would deploy a "hello world" to the real hosting on day one, because the free hosting is the least predictable part, and I would run the reviewer after the first iteration, not at the end.

**Overall.** Vibe coding did not remove engineering work. It removed typing and made judgement the main job.
