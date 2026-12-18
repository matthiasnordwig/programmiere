// English texts of the Matrix sales pages: the reference for every other language file (same keys, same placeholders,
// tags and links; scripts/matrix-i18n.test.mjs checks it). Guide for translators: HANDBUCH.md "Neue Sprache".
// - Text may contain HTML (<a>, <code>, <strong>, <em>, <span>); keep every tag and every href exactly, translate only
//   the words. Links to the Matrix pages are written as English addresses; each language page points them to its own
//   language by itself.
// - {name} is filled in by the page (email address, Paddle links, dates, prices, ...): keep it as it is.
// - Legal texts (refunds, privacy, termsWebsite, terms) are lists of blocks in reading order: h2/h3 = heading,
//   p = paragraph, ul/ol = list items; keep the order and the number of blocks, keep `id` values.
// - terms (App Store terms for Germany, Austria, Switzerland) exist only in German: their source is de.ts, and the English
//   address shows the German original. Translate terms from the German text.
import de from './de.ts';

export default {
  common: {
    languages: 'Language', // label of the language switcher
    // Hint shown to visitors whose browser prefers this language, on a page in another language.
    hint: 'This page is available in English.',
    hintOpen: 'Read in English',
    hintClose: 'Close',
    // On every translated legal text, at the top. {original} is the address of the binding original.
    translationNotice: 'This is a translation for your convenience. Only the <a href="{original}">original</a> in English or German is binding.',
    lastUpdated: 'last updated {date}', // after "Matrix LLM ·" at the top of legal texts
  },

  // Footer row and link row of the sales pages.
  shop: {
    label: 'Matrix LLM:',
    nav: 'Matrix: buying and legal', // aria-label of the link row
    pricing: 'Pricing',
    terms: 'Terms',
    refunds: 'Refunds',
    privacy: 'Privacy',
    cancel: 'Cancel subscription', // the German "Verträge hier kündigen" is added after it in every language
  },

  // Plans of the evidence reports (prices come from src/data/matrix-shop.ts).
  plans: {
    once: 'once',
    perYear: 'per year',
    offerName: 'Evidence report: {name}', // search engine data only
    single: { name: 'Single report', line: 'One case. Files added up to 30 days after the purchase are covered; issue the report again at any time.' },
    personal: { name: 'Personal', line: 'Reports for all your cases, on up to 3 devices that create reports.' },
    family: { name: 'Family', line: 'Reports for all your cases, with one purchase key for up to 18 devices that create reports, shared within your family.' },
  },

  // Product page /projects/matrix/
  matrix: {
    title: 'Matrix LLM: ask your documents, offline',
    description: 'Matrix LLM answers questions about your own PDFs, Word and Excel files and shows the passage each answer is based on. Free on the Apple App Store and in the Microsoft Store; timestamp reports for your files are paid. The models run on the device.',
    jsonldDescription: 'Ask your own documents on iPhone, iPad, Mac and Windows, offline. Every answer comes with the exact passage it is based on. Timestamp your files for free; evidence reports are paid.',
    who: { ai: 'AI', rules: 'rules' }, // small badges: the model decides / deterministic code does
    hero: {
      kicker: 'Matrix LLM · iPhone, iPad, Mac and Windows',
      h1: 'Ask your documents on your Mac, PC or iPhone, offline.',
      lead: 'Add contracts, regulations or reports and ask in plain words. Every answer shows the exact passage it is based on. The models run on the device, so your documents stay there.',
      note: 'Free to download for iPhone, iPad, Mac and Windows. The interface is in 22 languages. Timestamp reports for your files are paid: <a href="/projects/matrix/pricing/">pricing</a>.',
      imgAlt: "Matrix on an iPhone: a question about a sample contract, answered by Apple's on-device model, with the cited passage underneath.",
      caption: "On the iPhone, Apple's model answers from a sample contract and quotes the passage.",
    },
    videoCaption: 'A short walk through Matrix: add documents, ask a question, check the cited passage.',
    plugin: {
      kicker: 'Also in Claude Code',
      h2: 'The same engine as a Claude Code plugin.',
      lead: 'On 442 pages of EU regulations and a report, Claude Code needed 5.6× fewer input tokens and 2.5× fewer output tokens per question, and 20 instead of 48 seconds.',
      link: 'About the plugin',
    },
    assistant: {
      kicker: 'The assistant',
      h2: 'You can ask it to operate the app.',
      lead: 'You don\'t need to know what a vector or a knowledge graph is. Ask in plain words: "Create a collection called Contracts", "Check all supplier contracts for notice periods", "Switch to the Paper style". The assistant uses the same tools an AI agent gets and shows every step.',
      cards: {
        asks: { h: 'Asks before it acts', p: 'Anything that changes something first appears as a card: what it will do and how much work it is, for example "About 40 model requests". It runs only after you tap Run.' },
        noDelete: { h: 'Cannot delete', p: 'Deleting is not one of its tools. The settings it may change come from a fixed list, never keys or endpoints.' },
        result: { h: 'Shows the result', p: 'After a step it opens the result: the collection, the table run, the term in the graph, the document.' },
        help: { h: 'Built-in help', p: '"How do I add files?" is answered by any model from a built-in guide, with a "Show me" link to the right place.' },
        stops: { h: 'Stops after two failures', p: 'If the same action fails twice, it stops and says what went wrong and what you can do.' },
        limit: { h: 'The limit', p: "Working the app needs a model that can call tools. On Apple devices, Apple's on-device model answers the help questions, not the app tasks." },
      },
    },
    start: {
      kicker: 'The first five minutes',
      h2: 'From download to the first answer with sources.',
      steps: {
        model: { h: 'Pick a model', p: "On Apple devices that offer it, Apple's model needs no download. Otherwise, and on Windows, one tap loads a local model. The search model downloads in the background; after that everything works offline. On Windows, the search model and, if you want one, a language model come from Hugging Face once, after you agree." },
        sample: { h: 'Try a sample collection', p: 'Three ready-made sets: a German sample contract, the official accident file of the US Airways flight that landed on the Hudson, and Wikipedia articles on the Panama Papers.' },
        own: { h: 'Add your own files', p: "PDF, Word, Excel, PowerPoint, e-mails, e-books, ZIP archives, photos and scans (with text recognition: Apple's built-in on Apple devices, a model that downloads on first use on Windows). On Apple devices you can also share a file to Matrix from any other app; on Windows, drop files onto the window." },
        attach: { h: 'Ask about a file right away', p: 'Attach it to a question with the paper clip. Afterwards keep it as a collection or discard it.' },
        cite: { h: 'Tap a citation', p: 'It opens the exact passage; in PDFs, on its page.' },
      },
    },
    principle: {
      kicker: 'The principle',
      h2: 'The model reads. Everything that can be checked is plain code.',
      lead: 'The language model is used only where language has to be understood. Splitting documents, following references, verifying quotes, correcting sources and logging every step is done by ordinary code. It is reproducible, and no AI judgement is involved.',
      legend: 'On this page, {ai} means the model decides, {rules} means deterministic code does.', // {ai}, {rules}: the badges of `who`
      cards: {
        sources: { h: 'Every answer shows its sources', p: 'Down to the verbatim quote in the original. You can click it and check it.' },
        local: { h: 'Your data stays local', p: 'It runs with local models on the device or inside your own network. Nothing has to leave.' },
        logged: { h: 'Everything is logged', p: 'Every search, every hit and every automatic correction is logged and can be replayed.' },
      },
    },
    ask: {
      kicker: 'Ask a question',
      h2: 'It searches before it answers.',
      lead: 'You ask once, and the model searches the documents itself. Plain code sets its limits and checks the result.',
      steps: {
        prepare: { h: 'Prepare the documents', p: 'They are split along their real structure: articles, sections. Each piece gets an embedding, a vector that stands for its meaning, so search works on meaning and not only on words. References such as "pursuant to Art. 92(1)" are linked to their target.' },
        search: { h: 'Search, read, search again', p: 'The model writes its own search queries, opens passages, follows references and searches again with the terms it found, until it has enough evidence or its budget is used up.' },
        guard: { h: 'Guard rails', p: 'A search budget caps the cost. Watchdogs stop it from going in circles. An answer given without any search is thrown away.' },
        answer: { h: 'Answer only from what it found', p: 'Every statement is tagged with its source number: [1], [2], [3].' },
        check: { h: 'Check the answer', p: 'The checks in the next section run on every answer. Then everything is shown with clickable sources and a full log.' },
      },
      shotAlt: 'Matrix on a Mac: a question about a sample contract, a two-sentence answer with quotes, and six source passages, the cited one marked.',
      shotCaption: 'On a Mac, Qwen3.6 35B runs on the device and answers from the sample contract: six sources, the cited one marked. The Prompt Inspector shows exactly what the model saw.',
    },
    checks: {
      kicker: 'Citation checks',
      h2: 'It checks every citation.',
      lead: 'After every answer, a series of plain-code checks goes over each citation.',
      steps: {
        exists: { h: 'Does the source exist?', p: 'Every [n] is checked against the list of sources that were actually retrieved.' },
        quote: { h: 'Is the quote really there?', p: 'Quoted words are searched for in the original. If they are not found, the answer gets a warning sign.' },
        says: { h: 'Does that source say it?', p: 'Two independent signals: shared key terms (legal references count three times) and closeness in meaning.' },
        fix: { h: 'Fix only when both agree', p: 'Only then is the marker moved to the right source and labelled "→ 3". Otherwise there is just a hint. The answer text itself is never rewritten.' },
      },
    },
    tables: {
      kicker: 'Tables',
      h2: 'The same question for every row, as a table.',
      lead: 'Pick a collection or upload your own list and ask the same question for every row. Each answer has to fit the columns you define: text, number, date or choice.',
      shotAlt: 'Matrix Tables on a Mac: passages of a sample contract in rows, with answer columns Topic, Key point, Applies to and Date filled by the model.',
      shotCaption: "Key facts of the sample contract, one row per passage. The tinted columns are the model's answers; the columns were suggested from the prompt.",
      cards: {
        validated: { h: 'Answers are validated', p: 'Missing or wrongly typed fields are shown in the cell.' },
        rows: { h: 'Lists become rows', p: 'Five items in one answer become five rows, each still linked to its source passage.' },
        redo: { h: 'Redo single rows', p: 'Run single rows again with a stronger model. Duplicates are merged. Export to Excel.' },
      },
      uses: 'Typical uses: a list of every obligation in a regulation with addressee, deadline and evidence · the same check across hundreds of contracts · a first screening of a customer list.',
    },
    graph: {
      kicker: 'The knowledge graph',
      h2: 'Who relates to what, with a quote for every link.',
      lead: 'The model reads every passage and extracts things and their relations: who is responsible for what, what mitigates which risk, who owns whom. Every link carries a verbatim quote from the original.',
      shotAlt: 'Close-up of the Matrix knowledge graph: entities such as risk analysis, human-rights training and water use, connected by relations like MITIGATES and APPLIES_TO.',
      shotCaption: 'Zoomed in: entities and typed relations such as MITIGATES, OWNS, APPLIES_TO.',
      cards: {
        quotes: { h: 'Quotes are verified', p: 'A link whose quote can\'t be found is repaired first, not silently dropped. If the quote says the opposite ("must not…"), the link is flagged.' },
        merged: { h: 'Duplicates merged', p: '"BaFin" and "Federal Financial Supervisory Authority" become one node. Every merge is logged and can be undone by hand.' },
        vocabulary: { h: 'Your own vocabulary', p: 'The raw labels stay as they are. A switchable "lens" maps them onto your own vocabulary, without extracting again.' },
        topics: { h: 'Topics and summaries', p: 'The graph is split into clusters, each with a short summary, which works as a table of contents for the whole collection. Export to PowerPoint.' },
        retried: { h: 'Failures are retried', p: 'Passages that fail go to quarantine and are retried. Every finding goes to a review queue.' },
        quality: { h: 'Quality depends on the model', p: 'A local 30B-class model gives a fast first map, good for orientation but not proof. A frontier model gets close to "audit-ready".' },
      },
    },
    platforms: {
      kicker: 'Platforms',
      h2: 'One core for Mac, Windows, iPhone and browser.',
      lead: 'Everything important is in a single core written in Rust. The apps on top are thin.',
      cards: {
        iphone: { h: 'iPhone and iPad', p: 'Fully offline: search runs on the Neural Engine, chat runs with a local model on the GPU. Files come in through the share menu of any app.' },
        mac: { h: 'Mac', p: 'The same app. In addition, Claude Code and other AI agents can use the running app through MCP (Model Context Protocol, the standard way for agents to call tools).' },
        windows: { h: 'Windows', p: 'The same app for 64-bit PCs. Local models run on the graphics card through Vulkan (AMD, NVIDIA, Intel), otherwise on the CPU. The MCP access for agents is there as well, off by default. It needs 8 GB of memory, 16 GB are recommended.' },
        browser: { h: 'Browser', p: 'A Linux container in your own network. Users install nothing.' },
      },
    },
    // Labels of the drawing next to "Platforms"; keep them short, they sit in small boxes.
    flow: {
      title: 'How Matrix answers a question',
      desc: 'Documents go into a phone. On the device they are split, embedded and searched; the answer comes back with the exact source sentence and its location.',
      pages: 'thousands of pages',
      offline: 'airplane mode',
      split: 'split',
      embed: 'embed',
      search: 'search & read',
      answer: 'answer',
      exact: 'exact sentence + where it is',
    },
    models: {
      kicker: 'Any model',
      h2: 'Use any model, or only local ones.',
      lead: 'All model connections are managed in one place, and each is assigned to the task it does well.',
      cards: {
        device: { h: 'On the device', p: "Models from Hugging Face, searched and loaded inside the app, on every platform. On Apple devices also Apple's built-in model, without a download." },
        search: { h: 'Search models', p: 'Embedding and re-ranking models for search, also offline.' },
        gateway: { h: 'Company gateway', p: 'OpenAI-compatible or Azure endpoints behind your own infrastructure.' },
        cloud: { h: 'Cloud providers', p: 'Direct providers where that is allowed, chosen deliberately, case by case.' },
        limits: { h: 'Limits per model', p: 'Requests per minute, token budgets, parallel requests, so gateways and budgets are not overloaded.' },
        supported: { h: 'Only what the model supports', p: 'Tool use and reasoning are switched on only for models that support them.' },
      },
    },
    failures: {
      kicker: 'When things fail',
      h2: 'Tested against real outages.',
      cards: {
        balancing: { h: 'Load balancing', p: 'Several endpoints work as one pool. Throttled ones are routed around before a fallback model takes over.' },
        streaming: { h: 'Streaming on slow gateways', p: "When a proxy gets slow, the app switches to streaming so the connection doesn't time out." },
        retries: { h: 'Retries', p: 'Temporary errors are retried with growing waits. Cases that keep failing are skipped instead of stopping the run.' },
        fallback: { h: 'Fallback model', p: 'If a model returns unusable output, a backup model takes over, only for that one passage.' },
        background: { h: 'Background jobs', p: 'Long runs continue in the background with visible progress, and the app stays usable.' },
        temperature: { h: 'Temperature', p: "On iPhone and Mac, local models watch the device's temperature and slow down instead of overheating." },
      },
    },
    numbers: {
      kicker: 'By the numbers',
      h2: 'What I measured.',
      items: {
        recall: { value: '25 of 30', text: 'test questions with the right passage among the first five hits, on 1,592 pages in four languages (14 as the very first hit)' },
        speed: { value: '56 ms', text: 'for one search over 5,950 passages and 408 chart pages on a Mac' },
        entities: { value: '4,385', text: 'entities extracted from a single annual report, each relation backed by a quote' },
        languages: { value: '22', text: 'interface languages; questions and documents can be in different languages' },
      },
      note: 'I track search quality with fixed sets of test questions and the passages each one should find. Quality is judged on those, not by impression.',
      link: 'How Matrix was built with Claude Code', // the linked page is in English only
    },
    stamps: {
      kicker: 'Timestamp proofs',
      h2: 'Show later that a file existed exactly like this.',
      lead: 'Matrix stamps your files with the open OpenTimestamps method, on your device, free of charge. You pay only for the report of a case: a PDF with the proof files.',
      proves: 'The report proves that each file existed exactly like this no later than the date and time shown, and anyone can check that without Matrix. It does not prove who made a file, whether its content is true, or that a court will accept it.',
      cards: {
        checksum: { h: 'Only a checksum leaves', p: 'The app computes checksums of your files on the device and sends a single 32-byte value made from them to public timestamp calendars, which write it into the Bitcoin blockchain. No file, name or content is sent.' },
        checked: { h: 'Checked by the app', p: "When the confirmation arrives, the app checks the Bitcoin block itself instead of trusting the calendars. The date comes from the checked blocks, never from the device's clock." },
        without: { h: 'Checkable without me', p: 'The report comes with an <code>.ots</code> proof file per file. Anyone can check it with the free OpenTimestamps tool or on opentimestamps.org, even if Matrix no longer exists.' },
        free: { h: 'Free', p: 'Stamping, the status of each file, checking proofs in the app and a watermarked preview of the report.' },
        // {plans}: "Single report €14.99 · Personal €49.99 per year · …"; {salesNote}: salesNote below while buying here is not open yet
        paid: { h: 'Paid', p: '{plans}. In the App Store versions through Apple; in versions outside the App Store, such as Windows, through Paddle on this website{salesNote}.' },
        not: { h: 'What it is not', p: 'Not a qualified electronic timestamp under the EU eIDAS Regulation, and no legal advice. A proof counts from the stamp, not from when the file was made.' },
      },
      salesNote: ' (opens with an app update)', // inserted at {salesNote}, with its leading space
      link: 'Pricing and how buying works',
    },
    status: {
      kicker: 'Where it stands',
      h2: 'Free to download. Evidence reports are paid.',
      lead: 'For iPhone, iPad, Mac and Windows, free on the Apple App Store and in the Microsoft Store. Asking and tables work with the model on the device. For the knowledge graph, a local model gives a quick first map and a stronger model a more reliable one. The checks run either way and show where the output can be trusted.',
      write: 'Write to me',
      winget: 'On Windows 10 (version 1809) or later: <code>winget install {winId}</code>.',
      mac: 'On a Mac with Apple silicon, also outside the App Store: <a href="{dmgUrl}">download Matrix {dmgVersion}</a> (DMG, macOS {dmgMacos} or later, <a href="{dmgSha}">SHA-256</a>). This version buys reports on this website, through Paddle.', // {dmg…}: address, version and minimum macOS of the disk image (site.ts)
      legal: 'What the app stores and when anything leaves your device: <a href="/projects/matrix/privacy/">privacy policy</a>. Buying reports: <a href="/projects/matrix/pricing/">pricing</a>, <a href="/projects/matrix/terms/website/">terms</a>, <a href="/projects/matrix/refunds/">refunds</a>.',
    },
  },

  // Pricing page /projects/matrix/pricing/
  pricing: {
    title: 'Matrix LLM: pricing of evidence reports',
    description: 'Matrix stamps your files for free. A report for a case costs {single} once, or comes with a yearly subscription: Personal {personal}, Family {family}. Sold through Paddle.', // {…}: prices
    kicker: 'Timestamp proofs', // after "Matrix LLM ·"
    h1: 'Pricing of evidence reports',
    lead: 'Matrix stamps your files with the open OpenTimestamps method, on your device, free of charge. You pay for the report of a case: a PDF with the proof files.',
    proves: 'The report proves that each file existed exactly like this no later than the date and time shown, and anyone can check that without Matrix. It does not prove who made a file, whether its content is true, or that a court will accept it.',
    priceNote: 'Prices for Germany, including VAT. The checkout shows the price for your country, including sales tax, in your currency where Paddle offers it. Subscriptions run for one year and renew automatically until you cancel them; Paddle tells you before a price increase.',
    closedNote: 'Buying on this website opens with an update of the Matrix app. Until then, reports are bought in Matrix from the Apple App Store (iPhone, iPad, Mac).', // shown while buying here is not open yet
    get: {
      kicker: 'What you get',
      h2: 'Free to stamp and check. The report is what you buy.',
      cards: {
        free: { h: 'Free', p: 'Stamping, the status of each file, checking proofs in the app, and a preview of the report with a watermark.' },
        report: { h: 'The report', p: 'A PDF/A with the proof files, as often as you like after the purchase: either the full package (ZIP with the PDF, your original files and a check command per file) or the PDF alone with the proofs embedded.' },
        without: { h: 'Checkable without me', p: 'Anyone can check a proof with the file and its <code>.ots</code> file: with the free OpenTimestamps tool, on opentimestamps.org, or in Matrix itself.' },
        single: { h: 'Single report', p: 'Covers the files in the case at the purchase and those added up to 30 days after it. The same report can be issued again at any time, also in another language or with fewer files. It does not expire.' },
        subscriptions: { h: 'Personal and Family', p: 'Reports for all your cases while the subscription runs. Personal: up to 3 devices that create reports. Family: one purchase key for up to 18 such devices, shared within your family. Pairing, search, stamping and issuing existing reports again work on any number of devices.' },
        places: { h: 'Device places', p: 'A place becomes free when a device has not been in touch for 30 days, or at once when you release it in the app, once every 30 days. After a subscription ends, reports made under it can still be issued again, but not extended.' },
      },
    },
    how: {
      kicker: 'How buying works',
      h2: 'Bought in the app, paid at Paddle.',
      steps: {
        start: { h: 'Start in the app', p: 'On a case for a single report, or at the top of the Cases tab for a subscription. The app opens the checkout on this website.' },
        pay: { h: 'Pay at Paddle', p: 'Paddle handles payment, invoice, sales tax and renewals. Your card or account details go to Paddle only.' },
        key: { h: 'Keep your purchase key', p: 'The app receives the purchase and shows a purchase key. There is no account: the key restores the purchase on a new installation.' },
      },
    },
    where: {
      kicker: 'Which version buys where',
      h2: 'This website, or the App Store.',
      p1: "Buying on this website is for Matrix versions that do not come from the Apple App Store, such as Matrix for Windows{salesNote}. Matrix from the Apple App Store (iPhone, iPad and Mac) offers reports as in-app purchases through Apple, with Apple's terms.",
      salesNote: ' (it opens with an app update; until then the app says that paid reports are coming soon)', // inserted at {salesNote}
      p2: "A Personal or Family subscription bought here also covers an iPhone, iPad or App Store Mac that is paired with one of your devices that has the subscription. Each such device takes one of the subscription's places.",
    },
    seller: {
      kicker: 'Who sells',
      h2: 'Paddle is the seller.',
      // Paddle requires this sentence in English, word for word; other languages keep it and may add a translation.
      mor: 'Our order process is conducted by our online reseller Paddle.com. Paddle.com is the Merchant of Record for all our orders.',
      p1: 'Paddle sells to you under its <a href="{paddleBuyerTerms}">buyer terms</a>. I, {author}, make Matrix and am responsible for what it does; my <a href="/projects/matrix/terms/website/">terms for purchases on this website</a> cover the app and the report.',
      cancelH: 'Cancel or get a refund',
      cancel: 'Cancel a subscription at any time at <a href="{paddlePortal}">paddle.net</a> (or with the link in Paddle\'s confirmation email); it then ends after the year you paid for. Within 14 days of any payment, renewals included, you get a full refund without giving a reason: ask at paddle.net, and if Paddle declines, I refund it myself through Paddle (<a href="/projects/matrix/refunds/">refund policy</a>).',
      questions: 'Questions: <a href="mailto:{email}?subject=Matrix%20purchase">{email}</a>.',
    },
  },

  // Checkout page /projects/matrix/buy/ (opened by the app; not indexed)
  buy: {
    title: 'Matrix LLM: buy',
    description: 'Checkout for Matrix evidence reports.',
    meta: 'checkout', // after "Matrix LLM ·"
    h1: 'Buy evidence reports',
    preparing: 'Preparing the checkout…',
    again: 'Open the checkout again',
    sandbox: 'Sandbox: test payments only, nothing is charged.',
    small: "Our order process is conducted by our online reseller Paddle.com. Paddle.com is the Merchant of Record for all our orders. This page loads Paddle's checkout, which may set Paddle's own cookies; see the <a href=\"/projects/matrix/privacy/\">privacy policy</a>.",
    // Status line while the page works
    unavailable: 'Purchases are not available right now.',
    incomplete: 'This link is incomplete. Start the purchase again from Matrix.',
    opening: 'The checkout opens in a moment.',
    confirming: 'Payment received. Confirming…',
    received: 'Payment received. Go back to Matrix: it unlocks by itself.',
    closed: 'The checkout was closed. Nothing was charged.',
    // Heading once the product is known
    products: { single: 'Evidence report for one case', personal: 'Evidence reports: Personal, yearly', family: 'Evidence reports: Family, yearly' },
  },

  // Refund policy /projects/matrix/refunds/
  refunds: {
    title: 'Matrix LLM: refund policy',
    description: 'Refunds for Matrix LLM evidence reports and subscriptions bought on programmiere.de: within 14 days of any payment, renewals included, without a reason, requested at paddle.net.',
    h1: 'Refund policy: Matrix LLM',
    lede: 'If a purchase on this website was not what you wanted, you get your money back: within 14 days of any payment, renewals included, without giving a reason.',
    body: [
      { h2: 'Who refunds' },
      { p: 'Purchases on this website are sold by Paddle.com, our reseller and Merchant of Record. Paddle carries out refunds, under its <a href="{paddleRefundPolicy}">refund policy</a> and <a href="{paddleBuyerTerms}">buyer terms</a>. This page says what I promise on top of them; where Paddle\'s policy and this page differ, the rule better for you applies.' },
      { h2: '14 days, no reason needed' },
      { p: 'Within 14 days of a payment (a single report, a new subscription or a yearly renewal) you get a full refund without giving a reason. Ask at Paddle first. If Paddle declines, write to me: I then refund the payment myself through Paddle. The only exception is evidence of fraud or refund abuse. Your statutory rights, including a statutory right of withdrawal and your rights for defects, are not affected.' },
      { h2: 'How to ask' },
      { ol: [
        'Go to <a href="{paddlePortal}">paddle.net</a>, choose <em>Look up my purchase</em> and find your order with the email address you used at checkout (or use the link in Paddle\'s receipt).',
        'Choose <em>Request refund</em>.',
      ] },
      { p: "In the EU, Paddle's customer portal also has a button to withdraw from the purchase during the 14 days after it; you reach the portal with the <em>Manage subscription</em> or <em>Manage transaction</em> link in Paddle's confirmation email. Paddle pays refunds to the payment method you used, where possible, within 14 days. If something goes wrong, write to me at <a href=\"mailto:{email}?subject=Matrix%20refund\">{email}</a>." },
      { h2: 'What a refund changes in the app' },
      { ul: [
        'Single report: the case counts as unpaid again. Report files you already saved stay with you.',
        'Subscription: the refunded year no longer unlocks reports; cases paid with it count as unpaid again. A refund alone may not stop the next renewal: to be sure, also cancel the subscription.',
      ] },
      { h2: 'Cancelling a subscription' },
      { p: 'Cancelling is not the same as a refund: it stops the next renewal. Cancel at any time at <a href="{paddlePortal}">paddle.net</a> (<em>Cancel subscription</em>) or with the link in Paddle\'s confirmation email; the subscription ends after the year you paid for.' },
      { h2: 'Purchases in the App Store' },
      { p: 'Purchases made in the Apple App Store are refunded by Apple, under Apple\'s rules (<a href="https://reportaproblem.apple.com/">reportaproblem.apple.com</a>), not through Paddle.' },
    ],
  },

  // Privacy policy /projects/matrix/privacy/ (address in the store listings)
  privacy: {
    title: 'Matrix LLM: privacy policy',
    description: 'What the Matrix LLM app for iPhone, iPad, Mac and Windows stores, where, and when anything leaves your device; what the purchase server and Paddle receive when you buy on this website.',
    h1: 'Privacy policy: Matrix LLM',
    lede: 'Matrix LLM works on your own device. I, the developer, receive nothing from the app: no documents, no questions, no usage data, no crash reports. There is no account, no telemetry, no tracking and no advertising. The one exception is a purchase on this website: then the app talks to my purchase server about that purchase, and only about it (see <a href="#purchases">Purchases</a>).',
    body: [
      { p: 'This policy covers the Matrix LLM app on iPhone, iPad, Mac and Windows and its web version, and the purchase server and checkout page on this website. The Matrix plugin for Claude Code has <a href="https://github.com/matthiasnordwig/matrix-mcp/blob/main/PRIVACY.md">its own privacy policy</a>.' },
      { h2: 'Who is responsible' },
      { p: 'Matthias Nordwig, <a href="mailto:{email}">{email}</a>. The postal address is in the <a href="/impressum/">legal notice</a>. I am the controller for my purchase server. For what you enter at the checkout, Paddle is the controller as the seller (see <a href="#purchases">Purchases</a>).' },
      { h2: 'What the app stores, and where' },
      { ul: [
        'Your collections: the documents you add, the passages cut from them, the search index, answers, tables and knowledge graphs.',
        'Your settings, including the addresses and keys of model services you add yourself.',
        'Downloaded models: the search model, optionally a language model, speech models for voice and video notes, and on Windows the text recognition models.',
        'What you capture in the app (a scanned document, a photo, a voice or video note). Camera and microphone record only after you tap to start, and the result is added to the collection you chose like any other file. Speech is turned into text on your device, never at a service.',
        'The place of what you capture. <em>Save the place with captures</em> (Settings → General) is on by default and can be turned off at any time. Before the first capture the app explains why and then asks the system for permission once; if you decline, captures are saved without a place. The position is stored with the capture, together with the nearest town, which the app looks up on your device. The place stays on your devices and is never sent to me. It leaves them only together with the passages it belongs to, when you use a model service you added (3), Claude or another AI agent that searches your collections (5, 6), or your own paired devices (7).',
      ] },
      { p: "All of it stays in the app's data folder on your device. The app has no cloud sync of its own; a device backup you set up yourself, such as iCloud Backup or Time Machine, may include the folder." },
      { p: "Keys for model services are stored encrypted in the app's database. The key that decrypts them is a file in the same folder, so this protects a copy of the database on its own, not the whole folder." },
      { h2: 'When data leaves your device' },
      { p: 'Only in the cases below. Almost all of them start with something you do; the place list and the text recognition download on Windows and images in answers do not ask separately.' },
      { ol: [
        '<strong>Model downloads from Hugging Face.</strong> On first start the app asks before it downloads its search model and, if you want one, a language model from huggingface.co. If you search for other models in the app, your search words go to Hugging Face. No document content, account or token is sent. Hugging Face sees the request and your IP address, under <a href="https://huggingface.co/privacy">its privacy policy</a>. The speech models for voice and video notes, downloaded when you choose to, come from huggingface.co and, for one small file, from github.com, on the same terms. When the first document with a position is added, the app downloads the GeoNames place list once from download.geonames.org; only the download request is sent, no position.',
        "<strong>Text recognition models on Windows.</strong> The first time the Windows app reads text from an image or a scanned page, it downloads three small text recognition files (about 13 MB) from huggingface.co, without asking separately. Only the download request is sent. On iPhone, iPad and Mac the app uses Apple's built-in text recognition and downloads nothing for it.",
        "<strong>Model services you add.</strong> If you connect a service such as OpenAI, Azure OpenAI, Anthropic, Google Gemini, another OpenAI-compatible service, Ollama or a server of your own, the app sends that service what the task needs: your question and the passages found for it, each with when, where and with what device it was recorded, where known; for tables, summaries and the knowledge graph, the text of the passages being processed; page images if you use a model that reads images. A search model or reranker that runs at a service receives the text it has to process, for a search model all text of the documents you index. Each key is sent only to the service you entered it for. What happens there is governed by that service's privacy policy.",
        "<strong>Apple Intelligence.</strong> Apple's model runs on your device. Where Apple offers Private Cloud Compute and you choose that option, requests are processed on Apple's servers under Apple's terms.",
        '<strong>Access for AI agents (Mac and Windows, off by default).</strong> If you turn it on, programs on the same computer that have its access key can use your collections: by default they can search and read them; adding files or changing graphs and tables needs further switches. The passages they find carry when, where and with what device they were recorded, where known. It listens only on your own computer. An extra option, also off by default, opens it to devices on your local network: only private network addresses are accepted and the access key is still required, but the connection is not encrypted, so use it only on a network you trust.',
        "<strong>Claude Code as the app's model.</strong> If you connect Claude Code (or another agent) as a model, the app's model requests, with their passages, go to that agent and from there to the model service it uses, under your own account with that service.",
        "<strong>Your own devices (off by default).</strong> If you pair your devices in the app, they exchange the collections you make available to them, questions and the passages for them, and model requests, directly over your own network and encrypted. Nothing goes through a server of mine. For a timestamp report, a paired device may fetch the proof data of the files you chose from your other device, and their originals if you choose the full package, without a tap there. Each of your devices is told when this happens, and the source device keeps a log; you can turn this right off per device. For a subscription, your paired devices also exchange the list of devices that create reports (name, device ID, last use, and a salted hash of the computer's identifier, so a copied data folder counts as its own device).",
        "<strong>Links and images.</strong> Links in the app, including links in a model's answer, open in your browser. If a model writes an image address from the web into an answer, the app may load that image when it shows the answer.",
        '<strong>Sharing and export.</strong> Files leave the app when you share or save them yourself.',
        '<strong>Timestamp proofs (only after you turn them on).</strong> To show later that a file existed exactly like this no later than a certain time, the app computes checksums of your files and of their details (path, device, place, other details) on your device, mixes them with random values and combines them into a single value of 32 bytes. Only this value is sent, to public OpenTimestamps calendars, which write it into the Bitcoin blockchain. Later the app asks them for the confirmation and asks public Bitcoin block explorers for the block headers it checks. No file, file name, path or content is sent, and the value reveals none of them. The calendars receive your IP address, the time and the 32-byte value; the block explorers receive your IP address, the time and the number of the block the app asks about. The requests carry no identifier of the app or of you. I run none of these services. The app currently uses the calendars alice.btc.calendar.opentimestamps.org, bob.btc.calendar.opentimestamps.org, finney.calendar.eternitywall.com and btc.calendar.catallaxy.com and the block explorers blockstream.info and mempool.space. If one of them stops working, an app update may replace it with another public service of the same kind; I then update this list, and the same data goes out as before. Nothing is sent before you confirm the explanation with <em>Turn on</em>; you can turn the proofs off at any time in Settings → General, and then no request for them leaves the device. Proofs that exist stay on your device.',
        "<strong>Purchase server (only for purchases on this website).</strong> The app asks my purchase server at <code>https://programmiere.de/matrix-kauf/</code> when you start a purchase on this website (whether buying is available, then waiting for the receipt), when you restore a purchase or enter a purchase key, when a subscription's device place needs renewing (when the place receipt has less than 7 days left), when you view or release device places or open Paddle's customer portal from the app, and at most once a day whether a purchase was refunded. A device with the purchase key can also fetch a place for a paired iPhone, iPad or App Store Mac; it then sends that device's name and hashed identifier. What the app sends and what the server keeps is under <a href=\"#purchase-server\">Purchases</a>. Unless you start a purchase on this website or enter a purchase key, the app never contacts this server; the App Store versions never contact it.",
      ] },
      { p: 'Nothing else is sent. The app has no update check of its own; updates come through the Apple App Store or Microsoft Store.' },
      { h2: 'Purchases', id: 'purchases' },
      { h3: 'In the App Store' },
      { p: "In the App Store versions (iPhone, iPad, Mac), reports are bought from Apple. Payment, subscription and refunds are handled by Apple under Apple's terms and privacy policy; I receive no name, address or payment data. The app keeps Apple's signed receipt (product, purchase date, transaction identifiers, the case it belongs to) in the case and in the report package, so the purchase can be checked without a server. When you hand a report package to someone, the receipt goes with it. The terms of use for users in Germany, Austria and Switzerland are <a href=\"/projects/matrix/terms/\">here</a> (German); everywhere else Apple's <a href=\"https://www.apple.com/legal/internet-services/itunes/dev/stdeula/\">standard licence agreement</a> applies." },
      { h3: 'On this website, through Paddle' },
      // {salesNote}: privacy.salesNote while buying here is not open yet
      { p: 'Matrix versions that do not come from the Apple App Store, such as Matrix for Windows, buy reports on this website (<a href="/projects/matrix/terms/website/">terms</a>){salesNote}. The seller is Paddle.com, our reseller and Merchant of Record: Paddle.com Market Ltd in London, United Kingdom (in the USA Paddle.com Inc., in Canada Paddle.com (Canada) Ltd). What you enter at the checkout (such as email address, country, postcode and payment details) goes directly to Paddle, which processes it as controller under its <a href="{paddlePrivacy}">privacy policy</a> to sell, bill, collect tax and prevent fraud. The United Kingdom has an adequacy decision of the European Commission (renewed in December 2025). In its seller dashboard Paddle shows me each order and the customer it belongs to, with the email address and the billing address details given at checkout (at least the country); I use them only to answer your questions, handle refunds and meet my legal duties, and I do not copy them to my purchase server. The legal basis is the performance of the contract with you and my legal duties (Art. 6(1)(b) and (c) GDPR).' },
      { p: "<strong>Checkout page.</strong> The checkout page <code>/projects/matrix/buy/</code>, which the app opens in your browser, first asks my purchase server whether buying is available. Then it loads Paddle's checkout script (Paddle.js) and Paddle's checkout window from Paddle's servers: Paddle receives your IP address, browser details and what you enter, and may set its own cookies, for the checkout and fraud prevention, under its privacy policy. After the payment the page sends my purchase server the transaction number and a hash of your purchase key, so that the purchase is recorded even if Paddle's message is late. The legal basis is the performance of the purchase you started (Art. 6(1)(b) GDPR). All other pages of this website set no cookies and load nothing from other servers." },
      { id: 'purchase-server', p: '<strong>Purchase server.</strong> After the payment Paddle tells my purchase server (<code>https://programmiere.de/matrix-kauf/</code>, run by me on a server in Germany at the hosting provider webspace-verkauf.de) that the purchase happened, and the app fetches its receipt there. The server stores only:' },
      { ul: [
        "Paddle's identifiers of the transaction (<code>txn_…</code>), the subscription (<code>sub_…</code>), the customer (<code>ctm_…</code>) and of adjustments such as refunds or chargebacks, the product, its state and its dates (purchase, subscription period, refund);",
        'for a single report, the identifier of the case (a random number made by the app, which says nothing about its content);',
        'a hash of the purchase key, never the key itself;',
        'for a subscription, its list of devices: a doubly hashed device identifier, the device name the app sends, when the device was added and last seen, and when a place was last released at once;',
        "the identifiers of Paddle's messages it has already processed, so that none is counted twice.",
      ] },
      { p: 'It does not store your email address, name, postal address, country, payment details or IP address. For a request limit against misuse, the server counts requests per minute under a hash of the IP address (for IPv6, of its network part) made with a key that changes every day; the IP address itself is never stored, and each count is deleted after its minute. Like for every page of this website, the hosting provider\'s web server logs each request, including those to the purchase server, with IP address, time, requested address and browser details. At the daily rotation of these logs, at the latest after one day, the last part of each IP address is erased (for example 203.0.113.0); the logs are deleted after about seven days. The hosting software also builds access statistics from them.' },
      { p: "Retention: purchase data is kept as long as it is needed to issue receipts. Single reports do not expire, so there is no fixed period; on request by email I delete them, after which the receipt can no longer be issued again. Device entries are deleted 90 days after a device was last in touch, processed message identifiers after 90 days. The legal basis is the performance of the purchase contract (Art. 6(1)(b) GDPR); for the request limit it is my legitimate interest in a secure server (Art. 6(1)(f) GDPR). The hosting provider (Webspace-Verkauf.de ISP e.K.) processes the data on my behalf. I pass purchase data on only where the law requires it, for example to tax authorities. The server accepts only encrypted connections (HTTPS); its database lies outside the website's folders, and its file permissions let only my account on the server read it." },
      { id: 'customer-portal', p: "<strong>Purchase key and Paddle's customer portal.</strong> The purchase key is all the app needs to fetch receipts and, for a subscription, to open Paddle's customer portal without signing in; there Paddle shows your payments and invoices and lets you change the payment method or cancel the subscription. Anyone who has the key can do the same, on up to 18 devices with a Family subscription. Keep the key like a password and share it only with people you would also let see your invoices." },
      { h2: 'AI-generated answers and reporting them' },
      { p: "Answers, summaries, tables and graph relations are written by a language model and can be wrong. Every answer shows the passages it is based on. Matrix provides no models of its own; it runs the model you chose. To report an inappropriate or harmful answer, use <em>Report answer</em> next to it. It names the model and its provider and opens the provider's report page in your browser; nothing is sent until you submit a report there. Matrix itself sends nothing, also not to me. The reported answer is hidden on your device and can be shown again." },
      { h2: 'Deleting your data' },
      { p: 'Deleting a collection in the app deletes its data. Removing the app from an iPhone or iPad, or uninstalling the Microsoft Store version on Windows, removes the data folder. On a Mac, moving the app to the Trash does not: its data stays in <code>~/Library/Containers/de.programmiere.matrixllm</code> until you delete that folder.' },
      { p: "To have your entries on the purchase server deleted, write to me with your purchase key or Paddle's order number." },
      { h2: 'Your rights' },
      { p: 'Unless you bought on this website, the app sends me nothing, and I hold no data about you from it that I could show, correct or delete. For a purchase on this website I hold the purchase server data above. Under the GDPR you have the right of access, rectification, erasure, restriction of processing, data portability and objection, and you can withdraw a consent at any time. I answer within one month. You can also complain to a data protection supervisory authority, for example where you live or the one responsible for me (the Hessian Commissioner for Data Protection and Freedom of Information). Data held by Paddle or by a service you connected is a matter for them. Questions go to the address above.' },
      { h2: 'Children' },
      { p: 'The app is not directed at children.' },
      { h2: 'Changes' },
      { p: 'Changes to this policy are published at this address with a new date.' },
    ],
    salesNote: '; this opens with an app update', // inserted at {salesNote} in "On this website, through Paddle"
  },

  // Terms for purchases on this website /projects/matrix/terms/website/ (English and German binding)
  termsWebsite: {
    title: 'Matrix LLM: terms for purchases on this website',
    description: 'Terms of sale and use for Matrix LLM evidence reports and subscriptions bought on programmiere.de. Paddle.com is the reseller and Merchant of Record.',
    h1: 'Terms for purchases on this website: Matrix LLM',
    lede: 'These terms apply when you buy an evidence report or a subscription for Matrix LLM on programmiere.de, and to using Matrix with such a purchase. They apply in every country.',
    body: [
      { p: 'Purchases in the Apple App Store are made with Apple under Apple\'s terms; for users in Germany, Austria and Switzerland my <a href="/projects/matrix/terms/">terms of use for the App Store</a> (German) apply there.' },
      { h2: '1. Who you contract with' },
      { p: 'Matrix LLM is made by me, Matthias Nordwig, an individual developer in Germany (“I”). My postal address is in the <a href="/impressum/">legal notice</a>; email <a href="mailto:{email}">{email}</a>.' },
      // The first two sentences are Paddle's required wording (in English word for word; other languages translate it and may quote the English, as de.ts does).
      { p: '<strong>Our order process is conducted by our online reseller Paddle.com. Paddle.com is the Merchant of Record for all our orders.</strong> Paddle sells the purchase to you and handles payment, invoices, sales tax, renewals, cancellation and refunds under its <a href="{paddleBuyerTerms}">buyer terms</a>. The licence to use Matrix and your purchase in it is between you and me and is set out here. Where Paddle\'s terms and these terms differ on payment, cancellation or refunds, the rule better for you applies.' },
      { h2: '2. Accepting these terms' },
      { p: 'By completing a purchase on this website, or by using Matrix with such a purchase, you accept these terms. If you do not accept them, do not buy or use the purchase.' },
      { h2: '3. What you buy' },
      { p: 'The app is free. It reads and searches your documents on your device and can stamp your files with timestamps: after you agree, it computes checksums (SHA-256) of your files on the device and sends only a 32-byte value made from them to public servers (“calendars”) of the open OpenTimestamps method, which write it into the Bitcoin blockchain. The app checks the confirmation itself. Stamping, the status of your files and checking proofs in the app are free and can be turned off at any time.' },
      { p: 'What you pay for is the evidence report of a case: a PDF with the proof files in the open OpenTimestamps format (<code>.ots</code>), optionally as a package with the original files and instructions for checking.' },
      { p: '<strong>What the report proves:</strong> each file it lists existed exactly like this (bit for bit) no later than the time stated (date and time). The time comes from the confirming Bitcoin block: it is the later of the block time and the median of the block times of the 11 following blocks, rounded up to the full minute, in the time zone chosen when the report is created, which the report names; the block time in UTC is shown next to it. Anyone can check this without the app and without me, for example with the free tool “ots verify” and a Bitcoin node, or on opentimestamps.org.' },
      { p: '<strong>What it does not prove:</strong> that a file is genuine or its content true; who made it; when it was really created; that no other version existed or that the case is complete; that a court, authority or contracting party will accept the report. Path, device, place and capture time are statements of your device; proven is only that the device had stored them like this by the time stated. A proof counts from the stamp, not from when the file was made. The timestamp is not a qualified electronic timestamp under the eIDAS Regulation (EU) No 910/2014.' },
      { p: '<strong>Single report</strong> (one-time payment): for one case. It covers the files in the case at the purchase and those added up to 30 days after the purchase date. Files added later need a new purchase or a running subscription. You can issue the same report again at any time, without a time limit, also in another language offered or with fewer files.' },
      { p: '<strong>Personal</strong> (yearly subscription): reports for all your cases while it runs, on up to 3 devices that create reports. Pairing, search across paired devices, stamping and issuing existing reports again work on any number of devices. Every device counts, whatever the platform. My purchase server keeps the list of places: a device frees its place when it has not been in touch for 30 days, or at once when you release it in the app; releasing at once is possible once every 30 days per subscription.' },
      { p: '<strong>Family</strong> (yearly subscription): like Personal, with one purchase key for up to 18 devices that create reports, to share within your family. For private use only.' },
      { p: "<strong>Purchase key:</strong> after the payment the app shows a purchase key. There is no account; the key restores your purchase on a new installation. Keep it safe and share a Family key only within your family; anyone with the key can use the purchase's places and, for a subscription, open Paddle's customer portal, which shows its payments and invoices and lets them cancel it." },
      // {salesNote}: termsWebsite.salesNote while buying here is not open yet
      { p: '<strong>Which versions:</strong> purchases on this website are made from, and work in, Matrix versions that do not come from the Apple App Store, such as Matrix for Windows{salesNote}. A Personal or Family subscription also covers an iPhone, iPad or Mac with the App Store version that is paired with one of your devices that has the subscription; each such device takes one place. The App Store versions themselves sell only through Apple.' },
      { p: '<strong>End of a subscription or a place:</strong> reports created under the subscription can still be issued again, but not extended. After a refund the case concerned counts as unpaid again; files you already saved stay with you.' },
      { p: 'I keep no account for you and store neither your files nor your reports. You keep the original files and reports yourself.' },
      { h2: '4. Prices, payment, renewal, cancellation' },
      { p: 'Prices are shown on the <a href="/projects/matrix/pricing/">pricing page</a> and at the checkout and include sales tax. Paddle takes the payment. Subscriptions run for one year and renew automatically until you cancel; Paddle tells you before a price increase and, where the law requires it, asks for your consent. You can cancel at any time at <a href="{paddlePortal}">paddle.net</a> or with the link in Paddle\'s confirmation email; the subscription then ends at the end of the year you paid for, and you are not charged again.' },
      { h2: '5. Refunds and withdrawal' },
      { p: 'Within 14 days of any payment, renewals included, you get a full refund without giving a reason: ask at <a href="{paddlePortal}">paddle.net</a>; if Paddle declines, I refund the payment myself through Paddle. The only exception is evidence of fraud or refund abuse. Details are in the <a href="/projects/matrix/refunds/">refund policy</a>. Your statutory rights, including a statutory right of withdrawal, are not affected.' },
      { h2: '6. Licence and ownership' },
      { p: 'I grant you a non-exclusive, non-transferable right to use Matrix and your purchase on devices you own or control, within the limits of your plan. Matrix, its code, design and name remain mine; you may not resell, rent out or sublicense the app or a purchase key. Open-source parts are under their own licences; the app lists them under “Licenses and data sources”.' },
      { p: 'Your files, your documents and the reports made from them are yours. I claim no rights in them.' },
      { h2: '7. Acceptable use' },
      { p: "You may not use Matrix, this website or my purchase server for anything unlawful; for fraud or spam; to infringe other people's intellectual property or privacy; or to interfere with security, such as spreading malware, probing, attacking, overloading or scraping the purchase server, or getting around the purchase check or the device limits." },
      { h2: '8. AI features' },
      { p: "<strong>How it works.</strong> Matrix answers questions and writes summaries, tables and graph relations with a language model. In most cases the model runs on your own device (a local model, or Apple's model on Apple devices); you can also connect a model service of your own choice or an AI agent such as Claude Code, which then works under its own terms. I provide and host no model, and I do not see your documents, questions or answers." },
      { p: '<strong>Prohibited uses.</strong> You may not use the AI features to create, process or spread illegal content; sexual content involving minors; non-consensual sexual content or deepfakes of real people; hate speech, harassment or threats; malware; collections of personal data meant to expose or harm people (doxxing); content meant to deceive, defraud or impersonate others. You may not try to get around the safety limits of a model or a model service (jailbreaking).' },
      { p: '<strong>Your responsibility.</strong> You are responsible for what you put in (documents, questions, instructions), for having the rights to it, and for how you use the answers. Check an answer before you rely on it.' },
      { p: "<strong>Rights in outputs, and reporting.</strong> I claim no rights in the answers you get; you may use them, as far as the model you used and the law allow, but an answer may contain or resemble other people's material, and you must respect their rights. If you believe that Matrix or this website infringes your rights, or you want to report content, write to <a href=\"mailto:{email}\">{email}</a>; I will look into it and remove infringing material of mine. To report a harmful answer of a model, use <em>Report answer</em> next to it; it opens the provider's report page." },
      { p: '<strong>Moderation.</strong> Because the models run on your device or at a service you chose, I do not see or host content I could moderate. I may change or remove features, model presets or download sources to prevent misuse, and suspend or revoke purchase keys under section 10.' },
      { p: '<strong>Answers can be wrong.</strong> Answers can be wrong, incomplete or out of date, even when they cite a source; the cited passage is shown so that you can check it. Matrix gives no legal, medical, financial, tax or other professional advice; in regulated work use it only with review by a person who is qualified. The evidence report itself is built by plain code from checksums and Bitcoin blocks, not written by a language model.' },
      { h2: '9. Availability and third-party services' },
      { p: 'I do not promise that Matrix, this website or my purchase server will be available at all times or free of errors. The public timestamp calendars and block explorers the app asks are not mine; I cannot promise that they stay reachable. Finished proofs depend on none of these servers. If my purchase server is unreachable, reports you already have stay valid and checkable; a new purchase or a new device place may have to wait until it is back. Model services you set up yourself are used under their own terms.' },
      { h2: '10. Suspension and termination' },
      { p: 'I may suspend or revoke a purchase key if it is used in material breach of these terms, if a payment is not made or is reversed (for example a chargeback), if there is a risk of fraud or to security, or after repeated or serious violations. Where I can, I tell you first. Reports already issued stay checkable. You can stop using Matrix at any time and cancel a subscription as described in section 4.' },
      { h2: '11. Your duties, no legal advice' },
      { p: 'Stamp and report only files you are allowed to use. A report can contain data of other people, such as photos, names or places; you choose what goes into it. Whether and how you use a report is your decision; how it is weighed is decided by whoever you present it to, for example a court. Matrix and I give no legal advice and do not check your individual case.' },
      { h2: '12. Defects' },
      { p: 'Your statutory rights in case of defects remain, in Germany in particular the rights for digital products under §§ 327 ff. BGB (cure, termination, price reduction, refund). Please write to me first about a defect: I will fix it or, if I cannot, arrange a refund through Paddle. For damages, section 13 applies.' },
      { h2: '13. Liability' },
      { p: '(1) I am liable without limitation for intent and gross negligence, for injury to life, body or health, under the German Product Liability Act, in each case also for people I engage to perform my obligations, for guarantees I have given, and wherever the law requires liability that cannot be excluded.' },
      { p: '(2) For slight negligence I am liable only if I breach an essential contractual obligation, that is, an obligation whose fulfilment makes the proper performance of the contract possible in the first place and on which you may regularly rely; this includes that a purchased report and its proof files are created as described in section 3. In that case my liability is limited to the damage that was foreseeable and typical for this contract when it was made.' },
      { p: '(3) Otherwise my liability for slight negligence is excluded. Section 12 sentence 1 remains unaffected.' },
      { h2: '14. Applicable law, disputes' },
      { p: 'German law applies, excluding the UN Convention on Contracts for the International Sale of Goods. If you are a consumer, you keep the protection of the mandatory rules of the country where you have your habitual residence; for consumers with their habitual residence in Switzerland the choice of German law does not apply where Art. 120 of the Swiss Private International Law Act excludes it, and Swiss law applies instead. No place of jurisdiction is agreed; the statutory rules apply. I am neither willing nor obliged to take part in dispute resolution proceedings before a consumer arbitration board.' },
      { h2: '15. Changes' },
      { p: 'For a purchase, the version of these terms valid at the time of the purchase applies; for a subscription, also to its renewals, unless you agree to a new version. The current version is always at this address.' },
      { h2: '16. Contact' },
      { p: '<a href="mailto:{email}">{email}</a>. Postal address: <a href="/impressum/">legal notice</a>. Orders, invoices, payment, cancellation and refunds: <a href="{paddlePortal}">paddle.net</a>.' },
    ],
    salesNote: ' (buying here opens with an app update)', // inserted at {salesNote} in "Which versions"
  },

  // App Store terms for Germany, Austria and Switzerland /projects/matrix/terms/: the German original from de.ts.
  // Translators: write your translation of de.ts `terms` here (same blocks).
  terms: de.terms,
};
