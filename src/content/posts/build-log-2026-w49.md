---
title: "Build Log 2026-W49: one ranking for search across two devices"
description: "Why Matrix can't merge search results from two devices by score, how the asking device now ranks them itself, what that costs per question, and what else moved."
date: 2026-12-06
type: build-log
project: matrix
tags: [matrix, reranking, search, devices, windows, wordpress]
draft: false
---

[Matrix LLM](/projects/matrix/) can pair devices, for example my Mac and my Windows PC, and search the document collections of both with one question. Until this week, when you picked collections from this device and from a paired one together, the results came back taking turns: one passage from here, one from there, one from here. That's fair, but it isn't a ranking. The third-best passage from the PC could end up above the best one from the Mac.

The obvious fix doesn't work. Each device sorts its own hits with a reranker, a small model that reads the question together with each passage and scores how well they fit. Those scores are not on one scale. A local reranker gives raw logits, a remote endpoint gives values between 0 and 1, and two different rerankers don't mean the same thing by the same number anyway. Sorting the merged list by score would compare numbers that don't belong together, so Matrix never does that.

Now the asking device does the reading itself (in plain Ask searches and in tables, when a reranker is set; the agentic search still takes turns on purpose). It takes the top candidates from every place, alternating, 20 in total, and its own reranker reads them together and puts them in one order. The rest follows behind, still alternating. The order of the places is fixed; which collection you ticked first changes nothing.

The price, measured on 2026-12-05 on my Mac (M4 Pro, Metal) with the bge reranker in Q8, 12 questions over two collections that use different embedding models: the joint pass takes 1.00 s on average (median 1.04 s, max 1.27 s). That's what each question, or each row of a table, now takes longer. For comparison, the reranker reading 20 passages from one place took 0.69 s. Reading 20 from each place would have cost 2.11 s and gone against a limit I measured earlier: 20 candidates for the reranker beat 30, 40, 50 and 120.

It's in iOS 1.0.11, macOS 0.2.18 and Windows 0.2.18, uploaded to the stores on 2026-12-06.

What else moved:

- **Where a model computes:** if a paired device has the same model file, the model now shows up once in the picker, with a menu next to it: "This device only", "Only on PC" (for each paired device) or "On both devices". In iOS 1.0.10, macOS and Windows 0.2.17, uploaded 2026-12-05.
- **Tables and the knowledge graph share one load distribution** across devices: one queue per run, each request goes to the device expected to finish first. On the way I found that a member nobody had measured, such as a hosted API, was assumed to read 1,000 tokens/s, while a device that reported no reading speed was charged nothing for reading. Now both are treated alike.
- **Image encoder on Windows runs on the graphics card** (DirectML). Matrix tries the first image on the CPU and on every adapter and keeps the fastest one whose vectors match the CPU's. On my PC: RX 7900 XTX 3.57× faster than the CPU, the built-in Radeon 0.21×.
- **A 32-bit overflow:** shrinking images for the slide comparison summed brightness per cell in 32 bits. From about 130 × 130 pixels per cell, say a 4K image down to 16 × 16, the sum overflowed and release builds computed wrong grey values. The app passes in at most 1920 pixels per side, so it stayed just below. Now it's right for any size.
- **[Invisible Anti-Spam for WordPress](/projects/gdpr-recaptcha/) 6.4.0** (2026-11-18): the invisible check starts as soon as the page is built, not after all images have loaded; a retry with a valid token after a blocked attempt is no longer locked out for 36 h.
