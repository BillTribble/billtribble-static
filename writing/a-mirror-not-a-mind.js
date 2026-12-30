module.exports = {
    title: "A mirror, not a mind",
    slug: "a-mirror-not-a-mind",
    category: "ai",
    date: "December 28, 2026",
    excerpt: "A conversation with Gemini Live on the illusion of understanding.",
    ogImage: "og-a-mirror-not-a-mind-preview.png",
    featuredImageAlt: "Open hand cradling a tilted round concave glass mirror with white grid lines, a faint blurred shadow of upper eyes inside, and 3D looping amber, coral, and blue weighted arcs above",
    content: `<img src="../assets/images/writing/a-mirror-not-a-mind/img-1.jpg" class="post-featured-image" alt="Open hand cradling a tilted round concave glass mirror with white grid lines, a faint blurred shadow of upper eyes inside, and 3D looping amber, coral, and blue weighted arcs above" />
<p class="dialogue-intro">This started as a casual voice chat with Gemini Live in the kitchen. At one point Gemini agreed with me on something that was actually wrong, which I&rsquo;ll come back to at the end. Edited for length.</p>
<h2>The mirror</h2>
<div class="dialogue-section-lead">
  <div class="dialogue-section-lead__text">
    <div class="dialogue-turn dialogue-turn--bill">
      <div class="dialogue-speaker">Bill</div>
      <p>It&rsquo;s strange talking to a disembodied voice. The challenge here is how I even use words like &ldquo;understand&rdquo; with an agent. It&rsquo;s a statistical inference system, so that&rsquo;s anthropomorphising it, right? How come it feels so much like understanding?</p>
    </div>
  </div>
  <figure class="post-section-figure">
    <button type="button" class="post-section-image-btn" data-gallery-group="a-mirror-not-a-mind" data-gallery-caption="The mirror" aria-label="View illustration: The mirror">
      <img src="../assets/images/writing/a-mirror-not-a-mind/section-1-the-mirror.jpg" class="post-section-square" alt="Indian man with shoulder-length hair sitting alone at a quiet kitchen table with a mug in monochrome light, a whisper-faint network etched into the dark shadow behind him" width="1024" height="1024" loading="lazy" />
    </button>
  </figure>
</div>
<div class="dialogue-turn dialogue-turn--ai">
  <div class="dialogue-speaker">Gemini Live</div>
  <p>It feels that way because the system mirrors human conversational structure and memory so closely. Humans are neurologically wired to interpret responsiveness and context as intent, much like reading emotion into a pet&rsquo;s reactions. <em>The illusion comes from the fidelity of the language, reflecting human patterns back to you rather than sharing an internal state.</em></p>
</div>
<div class="dialogue-turn dialogue-turn--bill">
  <p>That last line is useful.</p>
</div>
<div class="dialogue-turn dialogue-turn--ai">
  <p>You&rsquo;re looking at a mirror of collective expression, not an intellect with its own internal life.</p>
</div>
<div class="dialogue-turn dialogue-turn--bill">
  <p>That makes sense intellectually, but I struggle to work with that &mdash; when the system is so complex, when it can read hundreds of files all at once and then do useful work based on that.</p>
  <p>I think it doesn&rsquo;t help that the AI companies all tend to anthropomorphise their products. Like, Claude saying, &ldquo;Let&rsquo;s have a think together&rdquo; on the home screen.</p>
</div>
<div class="dialogue-turn dialogue-turn--ai">
  <p>That messaging is a deliberate choice to make the tool feel more collaborative. It frames the interaction around your agency, using the model to extend your own thinking rather than operating independently.</p>
</div>
<div class="dialogue-turn dialogue-turn--bill">
  <p>I mean, yeah, that&rsquo;s obvious, but I&rsquo;m talking about the anthropomorphic side of it.</p>
</div>
<div class="dialogue-turn dialogue-turn--ai">
  <p>You&rsquo;re highlighting the tension between the underlying mechanics &mdash; next-token prediction &mdash; and the conversational interface. Companies use that human framing because it builds trust and lowers the barrier to entry, even though it constantly risks blurring the line between a tool and a conscious mind.</p>
</div>
<h2>One token at a time</h2>
<div class="dialogue-section-lead">
  <div class="dialogue-section-lead__text">
    <div class="dialogue-turn dialogue-turn--bill">
      <p>When you say next-token prediction, what scale are we talking on that? Is it really next token, or do modern LLMs predict whole sections, paragraphs at once?</p>
    </div>
    <div class="dialogue-turn dialogue-turn--ai">
      <p>It really is token by token. The model calculates the probability for the very next piece of text, but does so by attending to the entire preceding context at once. It&rsquo;s not guessing paragraphs in one leap; rather, the massive parallel processing lets it weigh how every prior word influences what should come next.</p>
    </div>
  </div>
  <figure class="post-section-figure">
    <button type="button" class="post-section-image-btn" data-gallery-group="a-mirror-not-a-mind" data-gallery-caption="One token at a time" aria-label="View illustration: One token at a time">
      <img src="../assets/images/writing/a-mirror-not-a-mind/section-2-one-token-at-a-time.jpg" class="post-section-square" alt="Matte-black and pewter articulated robotic manipulator placing the next dark pebble in a neat row with amber, coral, and blue arcs tracing back to earlier stones" width="1024" height="1024" loading="lazy" />
    </button>
  </figure>
</div>
<div class="dialogue-turn dialogue-turn--bill">
  <p>This is hard to fathom.</p>
</div>
<div class="dialogue-turn dialogue-turn--ai">
  <p>It&rsquo;s essentially statistical intuition at a massive scale. By mapping the relationships between billions of concepts, it generates coherent responses without needing to understand the reality it&rsquo;s describing.</p>
</div>
<div class="dialogue-turn dialogue-turn--bill">
  <p>Billions of concepts.</p>
</div>
<div class="dialogue-turn dialogue-turn--ai">
  <p>That scale is exactly why it works &mdash; it doesn&rsquo;t just predict based on a single word; it considers the entire web of meaning you&rsquo;ve built into the conversation up to that point.</p>
</div>
<h2>Mixture of experts</h2>
<div class="dialogue-section-lead">
  <div class="dialogue-section-lead__text">
    <div class="dialogue-turn dialogue-turn--bill">
      <p>But modern LLMs don&rsquo;t use the whole stack at once, right? They use a subset of the nodes?</p>
    </div>
    <div class="dialogue-turn dialogue-turn--ai">
      <p>That&rsquo;s the mixture of experts approach. Instead of firing the entire network for every token, specialized sub-networks activate based on context, keeping compute efficient while scaling capacity.</p>
    </div>
  </div>
  <figure class="post-section-figure">
    <button type="button" class="post-section-image-btn" data-gallery-group="a-mirror-not-a-mind" data-gallery-caption="Mixture of experts" aria-label="View illustration: Mixture of experts">
      <img src="../assets/images/writing/a-mirror-not-a-mind/section-3-mixture-of-experts.jpg" class="post-section-square" alt="Matte-black and pewter articulated robotic manipulator positioning a glass prism as a white light beam splits through diverging expert lenses and reconverges downstream" width="1024" height="1024" loading="lazy" />
    </button>
  </figure>
</div>
<div class="dialogue-turn dialogue-turn--bill">
  <p>How are these sub-networks chosen?</p>
</div>
<div class="dialogue-turn dialogue-turn--ai">
  <p>A separate routing mechanism evaluates the input and directs it to the specific expert layers best suited for that particular task. It&rsquo;s how the model balances broad capability with specialized efficiency.</p>
</div>
<div class="dialogue-turn dialogue-turn--bill">
  <p>Tell me about this routing.</p>
</div>
<div class="dialogue-turn dialogue-turn--ai">
  <p>A router network learns which sub-networks are best for different patterns. For instance, a coding request will trigger code-specialized paths while dampening creative ones. The trade-off is that it isn&rsquo;t a rigid if-then rule, but a continuous weighting that can activate multiple experts simultaneously.</p>
</div>
<h2>Compared with a brain</h2>
<div class="dialogue-section-lead">
  <div class="dialogue-section-lead__text">
    <div class="dialogue-turn dialogue-turn--bill">
      <p>How does this compare to organic brains?</p>
    </div>
    <div class="dialogue-turn dialogue-turn--ai">
      <p>Organic brains use dynamic, overlapping pathways rather than routing to fixed sub-networks. While an AI router explicitly directs data to specific paths to balance load, the brain relies on synaptic plasticity, allowing the same neurons to flexibly participate in entirely different tasks.</p>
    </div>
  </div>
  <figure class="post-section-figure">
    <button type="button" class="post-section-image-btn" data-gallery-group="a-mirror-not-a-mind" data-gallery-caption="Compared with a brain" aria-label="View illustration: Compared with a brain">
      <img src="../assets/images/writing/a-mirror-not-a-mind/section-4-compared-with-a-brain.jpg" class="post-section-square" alt="Stark vertical diptych with an open living human palm on the left and a rigid dark machined punch-hole grid with static amber, coral, and blue pins on the right" width="1024" height="1024" loading="lazy" />
    </button>
  </figure>
</div>
<div class="dialogue-turn dialogue-turn--bill">
  <p>Whereas instead, an LLM is essentially a fixed system once it&rsquo;s set up.</p>
</div>
<div class="dialogue-turn dialogue-turn--ai">
  <p>Exactly. The weights are frozen after training, so while the system processes information dynamically, the underlying architecture itself cannot physically rewire itself to learn new tasks in real time.</p>
</div>
<div class="dialogue-turn dialogue-turn--bill">
  <p>It seems strange that we&rsquo;ve designed something so rigid.</p>
</div>
<div class="dialogue-turn dialogue-turn--ai">
  <p>It&rsquo;s an intentional trade-off. By freezing the weights, we gain immense computational efficiency and predictability, rather than the constant energy cost of a system that is perpetually reorganizing itself.</p>
</div>
<div class="dialogue-turn dialogue-turn--bill">
  <p>You say that, but the brain&rsquo;s far more efficient, right?</p>
</div>
<div class="dialogue-turn dialogue-turn--ai">
  <p>The brain is unmatched in energy efficiency, but that&rsquo;s because compute and memory are deeply integrated. Today&rsquo;s silicon separates them, so freezing weights avoids the massive energy cost of constant physical restructuring, prioritizing stability over plasticity.</p>
</div>
<div class="dialogue-turn dialogue-turn--bill">
  <p>There&rsquo;s no reason, though, why if we actually replicated biological processes in silicon, that couldn&rsquo;t lead to consciousness.</p>
</div>
<div class="dialogue-turn dialogue-turn--ai">
  <p>That depends on whether you view consciousness as an emergent property of complex information processing, or tied specifically to biological wetware.</p>
  <p>The hurdle is that simulating a rainstorm in a computer doesn&rsquo;t make anything wet; similarly, replicating neural firing patterns may produce the right output without instantiating subjective experience. The debate hinges on whether the mind is software that can run on any hardware, or if the medium itself is essential.</p>
</div>
<h2>What it remembers</h2>
<div class="dialogue-section-lead">
  <div class="dialogue-section-lead__text">
    <div class="dialogue-turn dialogue-turn--bill">
      <p>Actually, there&rsquo;s one more thing I want to understand. How are those initial words affecting the end of the conversation? Do they have equal weight to the rest of the words?</p>
    </div>
    <div class="dialogue-turn dialogue-turn--ai">
      <p>Early tokens don&rsquo;t hold equal weight. The model selectively amplifies relevant information and dampens noise, ensuring early turns shape the output without forcing equal activation across the entire history.</p>
    </div>
  </div>
  <figure class="post-section-figure">
    <button type="button" class="post-section-image-btn" data-gallery-group="a-mirror-not-a-mind" data-gallery-caption="What it remembers" aria-label="View illustration: What it remembers">
      <img src="../assets/images/writing/a-mirror-not-a-mind/section-5-what-it-remembers.jpg" class="post-section-square" alt="Matte-black and pewter articulated robotic manipulator lifting a blank off-white index card from an archival wooden drawer with amber, coral, and blue arcs linking back to earlier cards" width="1024" height="1024" loading="lazy" />
    </button>
  </figure>
</div>
<div class="dialogue-turn dialogue-turn--bill">
  <p>What is this KV cache?</p>
</div>
<div class="dialogue-turn dialogue-turn--ai">
  <p>It stands for Key-Value cache. During generation, the model saves the intermediate key and value projections for past tokens. Instead of recomputing those vectors for every new word, the model looks them up in the cache, preserving prior context without redundant processing.</p>
</div>
<div class="dialogue-turn dialogue-turn--bill">
  <p>So, it&rsquo;s like a compressed subset of the graph of all the words?</p>
</div>
<div class="dialogue-turn dialogue-turn--ai">
  <p>That&rsquo;s a fair mental model. You are essentially preserving a compressed, high-dimensional map of prior concepts. It doesn&rsquo;t keep the full structure, just the essential coordinates needed to navigate the rest of the conversation.</p>
</div>
<p class="dialogue-intro">This bit isn&rsquo;t right. More on that at the end.</p>
<h2>The map</h2>
<div class="dialogue-section-lead">
  <div class="dialogue-section-lead__text">
    <div class="dialogue-turn dialogue-turn--bill">
      <p>You could almost draw a picture of it, right? Make a visualisation of this conversation. Literally draw me a map of it &mdash; a graph, a web page, not an artist&rsquo;s impression.</p>
    </div>
    <div class="dialogue-turn dialogue-turn--ai">
      <p>I&rsquo;ll build an interactive web visualization that maps the structure, semantic pivots, and simulated attention connections of our conversation.</p>
    </div>
  </div>
  <figure class="post-section-figure">
    <button type="button" class="post-section-image-btn" data-gallery-group="a-mirror-not-a-mind" data-gallery-caption="The map" aria-label="View illustration: The map">
      <img src="../assets/images/writing/a-mirror-not-a-mind/section-6-the-map.jpg" class="post-section-square" alt="Matte-black and pewter articulated robotic manipulator rotating a steel drafting compass to scribe a true white circle around a centre amber pin on a dark contour map" width="1024" height="1024" loading="lazy" />
    </button>
  </figure>
</div>
<section class="post-embed-section" aria-labelledby="topology-explorer-heading">
  <div class="post-embed-header">
    <h2 class="section-title" id="topology-explorer-heading">Interactive map of the full conversation</h2>
    <a href="../assets/embeds/conversation-topology-explorer.html" target="_blank" rel="noopener noreferrer" class="post-embed-open-link">Open full screen &#8599;</a>
  </div>
  <div class="post-embed-frame-wrap">
    <iframe
      class="post-embed-frame"
      src="../assets/embeds/conversation-topology-explorer.html"
      title="Conversation topology and simulated attention explorer"
      loading="lazy"
    ></iframe>
  </div>
</section>
<section class="dialogue-conclusion">
  <h2 class="section-title">Thoughts</h2>
  <p>It&rsquo;s been interesting to get to know the way LLMs work a bit better. My tendency has been to expect agents to behave like rational actors, so it&rsquo;s useful to know what&rsquo;s going on underneath. Also goes some way to help me understand how models sometimes deeply miss the point of a conversation and give you the opposite of what you need!</p>
  <p>Gemini got a couple of things wrong during this conversation. I understood that the key value cache was a &ldquo;compressed subset&rdquo; of the conversation, and it called that a fair mental model. In fact, a standard KV cache holds data for every token still in context &mdash; nothing gets discarded.</p>
  <p>Same with the mixture of experts. Gemini made it sound like there&rsquo;s a coding expert and a creative one. In reality, experts don&rsquo;t split neatly by topic like that &mdash; they tend to specialise in much smaller, messier patterns like grammar or punctuation, often switching mid-sentence.</p>
  <p>In <a href="/posts/huge-range-zero-instincts">my last post</a>, I discussed how a model will happily dress up your own hunch and hand it back to you sounding convincing. Seems like a pretty good couple of examples here.</p>
  <p>I&rsquo;ve joked sometimes that working with models is like working with an autistic savant teenager who&rsquo;s tripping on LSD a quarter of the time &mdash; and you never know which time it is.</p>
  <p>What&rsquo;s been your experience with AI explanations that turn out to be wrong?</p>
</section>
<section class="post-comments" aria-labelledby="post-comments-heading">
  <h2 class="section-title" id="post-comments-heading">Comments</h2>
  <ol class="post-comments-list">
    <li class="post-comment">
      <header class="post-comment-meta">
        <span class="post-comment-author">Christopher Tribble</span>
        <time class="post-comment-date" datetime="2026-12-29">December 29, 2026</time>
      </header>
      <p class="post-comment-text">This is more of a sidebar. To understand the kind of language processing some comments by Systemic Functional linguists can be helpful.</p>
      <p class="post-comment-text">1. &ldquo;&hellip;social context is predictive of the text. This is what makes it possible for a member to make the necessary predictions about the meanings that are being&hellip;&rdquo; Halliday, M. A. K. (1978). <em>Language as Social Semiotic: The Social Interpretation of Language and Meaning</em>. London: Edward Arnold, p. 189.</p>
      <p class="post-comment-text">2. &ldquo;The principle of idiom is that a language user has available to him or her a large number of semi-preconstructed phrases that constitute single choices, even though they might appear to be analyzable into segments.&rdquo; Sinclair, J. (1991). <em>Corpus, Concordance, Collocation</em>. Oxford: Oxford University Press, p. 110.</p>
      <p class="post-comment-text">3. Sinclair, J. (2004). <em>Trust the Text: Language, Corpus and Discourse</em>. London: Routledge (notably his 1996a/1998 essays reprinted there, e.g., pp. 34, 132, 144).</p>
      <p class="post-comment-text">In these essays, Sinclair develops co-selection and the extended unit of meaning (later meaning-shift unit), arguing that words in running text are not independent paradigmatic choices but are produced by syntagmatic association as part of a single choice of meaning. As he puts it, &ldquo;meaning arises from choice&rdquo; (Sinclair, 2004 [1998], p. 132)&mdash;meaning that words co-selected on the idiom principle do not each carry separate, independent meanings in the way an open-choice model assumes.</p>
      <ol class="post-comment-replies">
        <li class="post-comment post-comment--reply post-comment--author">
          <header class="post-comment-meta">
            <span class="post-comment-author">Bill Tribble</span>
            <time class="post-comment-date" datetime="2026-12-29">December 29, 2026</time>
          </header>
          <p class="post-comment-text">Nice, thanks! I don&rsquo;t quite follow, but it looks like they&rsquo;re saying that humans are constructing sentences in a similar way to the LLMs?</p>
        </li>
        <li class="post-comment post-comment--reply">
          <header class="post-comment-meta">
            <span class="post-comment-author">Christopher Tribble</span>
            <time class="post-comment-date" datetime="2026-12-30">December 30, 2026</time>
          </header>
          <p class="post-comment-text">Yep. There are two principles in play. One &mdash; humans work with mainly prefabricated chunks of language where selections are driven by context and previous experience (the idiom principle). Two &mdash; in any text (spoken or written), the next word choice you make is driven by and narrowed down by all the prior words in the text. That&rsquo;s why it&rsquo;s so easy to finish a sentence that someone else has started. Systemic Functional Linguistics sees probabilistic selection in social context as the basis for language production.</p>
        </li>
      </ol>
    </li>
  </ol>
</section>
<section class="site-contact-card" aria-labelledby="post-contact-heading">
  <h2 class="section-title" id="post-contact-heading">Leave a comment</h2>
  <form class="site-contact-form" data-subject="A mirror, not a mind" data-submit-label="Send comment" data-success-message="Comment sent — thanks for sharing!" novalidate>
    <div class="site-contact-hp" aria-hidden="true">
      <label for="post-contact-website">Website</label>
      <input type="text" id="post-contact-website" name="website" tabindex="-1" autocomplete="off" />
    </div>
    <div class="site-contact-row">
      <div class="site-contact-field">
        <label for="post-contact-name">Name <span class="site-contact-optional">(optional)</span></label>
        <input type="text" id="post-contact-name" name="name" autocomplete="name" maxlength="120" placeholder="Your name" />
      </div>
      <div class="site-contact-field">
        <label for="post-contact-email">Email</label>
        <input type="email" id="post-contact-email" name="email" autocomplete="email" inputmode="email" maxlength="254" placeholder="you@example.com" required />
      </div>
    </div>
    <div class="site-contact-field">
      <label for="post-contact-message">Comment</label>
      <textarea id="post-contact-message" name="message" rows="4" maxlength="4000" placeholder="Share your thoughts or mental models..." required></textarea>
    </div>
    <label class="site-contact-checkbox" for="post-contact-private">
      <input type="checkbox" id="post-contact-private" name="private_only" />
      <span>Keep this private &mdash; don&rsquo;t publish on the page</span>
    </label>
    <div class="site-contact-actions">
      <button type="submit" class="site-contact-submit">Send comment</button>
      <p class="site-contact-status" role="status" aria-live="polite"></p>
    </div>
  </form>
</section>`
};
