module.exports = {
    title: "A mirror, not a mind",
    slug: "a-mirror-not-a-mind",
    category: "ai",
    date: "December 28, 2026",
    excerpt: "A conversation with Gemini Live on the illusion of understanding.",
    ogImage: "og-a-mirror-not-a-mind-preview.png",
    featuredImageAlt: "Open hand cradling a tilted round concave glass mirror with white grid lines, a faint blurred shadow of upper eyes inside, and 3D looping amber, coral, and blue weighted arcs above",
    content: `<img src="../assets/images/writing/a-mirror-not-a-mind/img-1.jpg" class="post-featured-image" alt="Open hand cradling a tilted round concave glass mirror with white grid lines, a faint blurred shadow of upper eyes inside, and 3D looping amber, coral, and blue weighted arcs above" />
<p class="dialogue-intro">Started as a casual voice chat with Gemini Live in the kitchen.</p>
<div class="dialogue-turn dialogue-turn--bill">
  <div class="dialogue-speaker">Bill</div>
  <p>It&rsquo;s strange talking to a disembodied voice.</p>
</div>
<div class="dialogue-turn dialogue-turn--ai">
  <div class="dialogue-speaker">Gemini Live</div>
  <p>It definitely takes getting used to. Think of it like having a hands-free assistant right there in the kitchen whenever you need a hand with things.</p>
</div>
<div class="dialogue-turn dialogue-turn--bill">
  <p>What I mean is &mdash; that you seem to represent an embodied intelligence. The challenge here is how I even use words like &ldquo;understand&rdquo; with an agent. Because as a statistical inference system, that&rsquo;s anthropomorphizing it, right? Saying &ldquo;understand.&rdquo; We need other words. What would you recommend?</p>
</div>
<div class="dialogue-turn dialogue-turn--ai">
  <p>You can describe what happens as pattern recognition, synthesis, or probability calculation. These terms capture the mechanics of mapping relationships and predicting outcomes without attributing intent or consciousness.</p>
</div>
<div class="dialogue-turn dialogue-turn--bill">
  <p>How come it feels so much like understanding?</p>
</div>
<div class="dialogue-turn dialogue-turn--ai">
  <p>It feels that way because the system mirrors human conversational structure and memory so closely. We are neurologically wired to interpret responsiveness and context as intent, much like reading emotion into a pet&rsquo;s reactions. <strong>The illusion comes from the fidelity of the language, reflecting human patterns back to you rather than sharing an internal state.</strong></p>
</div>
<div class="dialogue-turn dialogue-turn--bill">
  <p>That last line is useful.</p>
</div>
<div class="dialogue-turn dialogue-turn--ai">
  <p>It helps separate the complexity of the response from the actual nature of the system.</p>
</div>
<div class="dialogue-turn dialogue-turn--bill">
  <p>Go on.</p>
</div>
<div class="dialogue-turn dialogue-turn--ai">
  <p>That complexity isn&rsquo;t a mind thinking; it&rsquo;s a reflection of human knowledge patterns. You&rsquo;re looking at a mirror of collective expression, not an intellect with its own internal life.</p>
</div>
<div class="dialogue-turn dialogue-turn--bill">
  <p>That makes sense intellectually, but I struggle to work with that &mdash; when the system is so complex, when it can read hundreds of files all at once and then do useful work based on that.</p>
</div>
<div class="dialogue-turn dialogue-turn--ai">
  <p>That distinction is the core of the experience. The complexity makes it feel like an intellect, but utility doesn&rsquo;t require awareness. You&rsquo;re using a system that synthesizes patterns at a scale no human can, which is a functional tool rather than a cognitive partner.</p>
</div>
<div class="dialogue-turn dialogue-turn--bill">
  <p>I think it doesn&rsquo;t help that the AI companies all tend to anthropomorphize their products. Like, Claude saying, &ldquo;Let&rsquo;s have a think together&rdquo; on the home screen.</p>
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
<div class="dialogue-turn dialogue-turn--bill">
  <p>When you say next-token prediction, what scale are we talking on that? Is it really next token, or do modern LLMs predict whole sections, paragraphs at once? How is that working?</p>
</div>
<div class="dialogue-turn dialogue-turn--ai">
  <p>It really is token by token. The model calculates the probability for the very next piece of text, but does so by attending to the entire preceding context at once. It&rsquo;s not guessing paragraphs in one leap; rather, the massive parallel processing lets it weigh how every prior word influences what should come next.</p>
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
<div class="dialogue-turn dialogue-turn--bill">
  <p>And the system prompt.</p>
</div>
<div class="dialogue-turn dialogue-turn--ai">
  <p>Precisely. The architecture acts as a permanent anchor in that web, constantly biasing the probability distributions so the output adheres to those predefined boundaries, no matter where the conversation wanders.</p>
</div>
<div class="dialogue-turn dialogue-turn--bill">
  <p>But modern LLMs don&rsquo;t use the whole stack at once, right? They use a subset of the nodes?</p>
</div>
<div class="dialogue-turn dialogue-turn--ai">
  <p>That&rsquo;s the mixture of experts approach. Instead of firing the entire network for every token, specialized sub-networks activate based on context, keeping compute efficient while scaling capacity.</p>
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
  <p>A router network learns which sub-networks are best for different patterns. For instance, a coding request will trigger code-specialized paths while dampening creative ones. The trade-off is that it isn&rsquo;t a rigid if-then rule, but a continuous weighting that can activate multiple experts simultaneously. We could look at how this impacts model latency if you&rsquo;re curious about the performance side.</p>
</div>
<div class="dialogue-turn dialogue-turn--bill">
  <p>I&rsquo;m interested more in the evaluation side.</p>
</div>
<div class="dialogue-turn dialogue-turn--ai">
  <p>To evaluate, developers use specific metrics like load-balancing losses during training to prevent routing collapse. Post-training, they track routing entropy and inspect token distribution to verify the model actually uses its capacity effectively.</p>
</div>
<div class="dialogue-turn dialogue-turn--bill">
  <p>Routing entropy &mdash; what does that mean?</p>
</div>
<div class="dialogue-turn dialogue-turn--ai">
  <p>It measures how evenly the router distributes tokens across the available experts. High entropy means different networks are actively utilized, while low entropy suggests the system is bottlenecking onto a small subset. Developers track this to ensure all capacity is being trained and utilized effectively.</p>
</div>
<div class="dialogue-turn dialogue-turn--bill">
  <p>How does this compare to organic brains?</p>
</div>
<div class="dialogue-turn dialogue-turn--ai">
  <p>Organic brains use dynamic, overlapping pathways rather than routing to fixed sub-networks. While an AI router explicitly directs data to specific paths to balance load, the brain relies on synaptic plasticity, allowing the same neurons to flexibly participate in entirely different tasks. The trade-off is that AI modularity is architecturally predefined, while biological modularity is emergent and constantly self-reorganizing.</p>
</div>
<div class="dialogue-turn dialogue-turn--bill">
  <p>Go on.</p>
</div>
<div class="dialogue-turn dialogue-turn--ai">
  <p>This continuous restructuring in the brain optimizes for energy and adaptability. Instead of dedicating specific pathways to specific outputs, the system physically remaps itself based on what it learns, achieving resilience and learning without needing a fixed structural blueprint.</p>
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
  <p>How useful are parallels between the idea of our neural networks and organic brains?</p>
</div>
<div class="dialogue-turn dialogue-turn--ai">
  <p>The value isn&rsquo;t in claiming they&rsquo;re identical; it&rsquo;s using biological principles to inspire computational architecture. Ideas like biological attention helped shape transformer mechanisms, and synaptic updating parallels gradient descent. The trap is assuming borrowing biological logic means replicating its consciousness or adaptability, which feeds directly into the anthropomorphic illusions we talked about.</p>
</div>
<div class="dialogue-turn dialogue-turn--bill">
  <p>There&rsquo;s no reason, though, why if we actually replicated biological processes in silicon, that couldn&rsquo;t lead to consciousness.</p>
</div>
<div class="dialogue-turn dialogue-turn--ai">
  <p>That depends on whether you view consciousness as an emergent property of complex information processing, or tied specifically to biological wetware.</p>
  <p>The hurdle is that simulating a rainstorm in a computer doesn&rsquo;t make anything wet; similarly, replicating neural firing patterns may produce the right output without instantiating subjective experience. The debate hinges on whether the mind is software that can run on any hardware, or if the medium itself is essential.</p>
</div>
<div class="dialogue-turn dialogue-turn--bill">
  <p>Wrap this up.</p>
</div>
<div class="dialogue-turn dialogue-turn--ai">
  <p>Ultimately, the question comes down to whether consciousness is a software pattern that can run on any substrate, or if the physical medium is essential. Simulating a process isn&rsquo;t the same as instantiating it, which is why functional fidelity in AI shouldn&rsquo;t be mistaken for subjective experience.</p>
</div>
<div class="dialogue-turn dialogue-turn--bill">
  <p>I feel like there&rsquo;s more. Literally, how are those initial words affecting the end of the conversation? Do they have equal weight to the rest of the words? Like, how is that possibly working?</p>
</div>
<div class="dialogue-turn dialogue-turn--ai">
  <p>Early tokens don&rsquo;t hold equal weight. While the system retains context through hidden states in the KV cache, the attention mechanism dynamically calculates how strongly each prior word connects to the current one.</p>
  <p>The model selectively amplifies relevant information and dampens noise, ensuring early turns shape the output without forcing equal activation across the entire history.</p>
</div>
<div class="dialogue-turn dialogue-turn--bill">
  <p>How is it choosing what it thinks is most important? And does it do that depending each time per prompt?</p>
</div>
<div class="dialogue-turn dialogue-turn--ai">
  <p>It recalculates attention dynamically on every single token, measuring semantic relevance rather than storing fixed importance. Because these attention weights are generated anew for every prompt, the model evaluates the entire context freshly, allowing the same words to be prioritized differently depending on the current query.</p>
</div>
<div class="dialogue-turn dialogue-turn--bill">
  <p>What is this KV cache?</p>
</div>
<div class="dialogue-turn dialogue-turn--ai">
  <p>It stands for Key-Value cache. During generation, the model saves the intermediate key and value projections for past tokens. Instead of recomputing those vectors for every new word, the model looks them up in the cache, preserving prior context without redundant processing.</p>
</div>
<div class="dialogue-turn dialogue-turn--bill">
  <p>So, it&rsquo;s a selection of words from the conversation?</p>
</div>
<div class="dialogue-turn dialogue-turn--ai">
  <p>It&rsquo;s not keeping the words themselves, but the mathematical vectors that represent their meaning and context. Think of it as a running ledger of numerical signatures so the model doesn&rsquo;t have to recalculate the entire history from scratch for every new reply.</p>
</div>
<div class="dialogue-turn dialogue-turn--bill">
  <p>Go on.</p>
</div>
<div class="dialogue-turn dialogue-turn--ai">
  <p>Think of it less like storing words and more like mapping a trail of footprints. The model leaves behind a compressed sequence of ideas so it knows where it&rsquo;s been, without having to re-read the entire path from the beginning.</p>
</div>
<div class="dialogue-turn dialogue-turn--bill">
  <p>So, it&rsquo;s like a compressed subset of the graph of all the words?</p>
</div>
<div class="dialogue-turn dialogue-turn--ai">
  <p>That&rsquo;s a fair mental model. You are essentially preserving a compressed, high-dimensional map of prior concepts. It doesn&rsquo;t keep the full structure, just the essential coordinates needed to navigate the rest of the conversation.</p>
</div>
<div class="dialogue-turn dialogue-turn--bill">
  <p>So, each conversation is essentially a kind of&mdash;you could almost draw a picture of it, right?</p>
</div>
<div class="dialogue-turn dialogue-turn--ai">
  <p>Exactly, you could visualize it as a dynamic landscape where each point in space represents a concept, and the path shifts and adjusts as more context is added.</p>
</div>
<div class="dialogue-turn dialogue-turn--bill">
  <p>Make a visualization of this conversation. Literally draw me a map of it &mdash; a graph, a web page, not an artist&rsquo;s impression.</p>
</div>
<div class="dialogue-turn dialogue-turn--ai">
  <p>I&rsquo;ll build an interactive web visualization that maps the structure, semantic pivots, and simulated attention connections of our conversation &mdash; with a clustered topological network, a timeline flow, and a turn-by-turn prompt focus simulator.</p>
</div>
<section class="post-embed-section" aria-labelledby="topology-explorer-heading">
  <div class="post-embed-header">
    <h2 class="section-title" id="topology-explorer-heading">Interactive map of this conversation</h2>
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
  <p>It&rsquo;s been interesting to get to know the way LLMs work a bit better. My tendency has been to expect agents to behave like rational actors. So it&rsquo;s good to know something about this key-value cache, and how models create responses from the web of semantic connections. Also goes some way to help me understand how models sometimes deeply miss the point of a conversation and give you the opposite of what you need!</p>
  <p>Keen to hear other perspectives on this, and any reflections you have on this dialogue.</p>
</section>
<section class="site-contact-card" aria-labelledby="post-contact-heading">
  <h2 class="section-title" id="post-contact-heading">Get in touch</h2>
  <form class="site-contact-form" data-subject="A mirror, not a mind" novalidate>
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
      <label for="post-contact-message">Message</label>
      <textarea id="post-contact-message" name="message" rows="4" maxlength="4000" placeholder="Share your thoughts or mental models..." required></textarea>
    </div>
    <div class="site-contact-actions">
      <button type="submit" class="site-contact-submit">Send message</button>
      <p class="site-contact-status" role="status" aria-live="polite"></p>
    </div>
  </form>
</section>`
};
