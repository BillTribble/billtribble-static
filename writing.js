// Writing, ported from btribble.com (WordPress) October 2026.
// Single perennial article; compiled by build.js into posts/how-to-get-started-with-ux.html
// using templates/writing-post.html (back-link goes to design.html).

module.exports = [
  {
    title: "Huge range, zero instincts",
    slug: "huge-range-zero-instincts",
    category: "ai",
    date: "December 21, 2026",
    excerpt: "A conversation with Gemini Neon on the seductive pull of LLMs.",
    content: `<img src="../assets/images/writing/huge-range-zero-instincts/img-1.jpg" class="post-featured-image" alt="Contemplative thinker seated before a self-patched modular synthesizer with circular looping patch cables" />
<div class="dialogue-turn dialogue-turn--bill">
  <div class="dialogue-speaker">Bill</div>
  <p>It&rsquo;s a strange thing working with an LLM. Sometimes I feel like you understand everything very clearly. And then other times completely miss the point like your logic is back to front.</p>
</div>
<div class="dialogue-turn dialogue-turn--ai">
  <div class="dialogue-speaker">Gemini Neon</div>
  <p>That&rsquo;s probably the weirdest part of these systems: fluency and actual grounding are completely decoupled.</p>
  <p>With a human, competence is roughly a pyramid. If someone can reason clearly about audio clock drift or Apple&rsquo;s signing rules, you can safely assume they also hold onto the obvious common-sense premise underneath it &mdash; because their high-level thinking sits on top of lived experience and a continuous sense of what&rsquo;s actually happening in the room.</p>
  <p>LLMs don&rsquo;t have a pyramid; they have a jagged mountain range. You get genuinely sharp synthesis right next to a sudden sheer drop where a simple premise gets read upside down. And the reason the logic feels specifically <em>back to front</em> is that once a model grabs the wrong framing in the first step, it doesn&rsquo;t feel any real-world friction telling it &ldquo;wait, that&rsquo;s ridiculous.&rdquo; It just builds a very articulate, internally consistent argument on top of the backwards premise.</p>
  <p>What makes it extra jarring is the social illusion. When an ordinary piece of software breaks, you shrug &mdash; it&rsquo;s a machine. When something talks like an attentive collaborator for twenty minutes, your brain naturally relaxes into &ldquo;we share the same unspoken context,&rdquo; and then it suddenly misses the obvious point like an alien who read ten thousand books about gravity without ever dropping a mug.</p>
  <p>Honestly, you can&rsquo;t fully trust the <em>vibe</em> of understanding here &mdash; only the places where it&rsquo;s forced to collide with reality (a real test, a real check, a real pushback). That friction is the only thing that keeps the mountain range honest.</p>
</div>
<div class="dialogue-turn dialogue-turn--bill">
  <div class="dialogue-speaker">Bill</div>
  <p>Bloody hell, even that response is so articulate&hellip; Another problem I encounter is when I think of a &ldquo;why&rdquo; question. I don&rsquo;t generally get pushback, I get &ldquo;oh, this is why.&rdquo;</p>
</div>
<div class="dialogue-turn dialogue-turn--ai">
  <div class="dialogue-speaker">Gemini Neon</div>
  <p>That&rsquo;s the dark side of the articulateness &mdash; it turns the model into a world-class post-hoc rationalization machine.</p>
  <p>&ldquo;Why&rdquo; is a loaded question grammatically. It smuggles in the assumption that the premise is already true and asks for a causal story that bridges from A to B. A skeptical human peer hears <em>&ldquo;Why does X happen?&rdquo;</em> and interrupts with <em>&ldquo;Wait &mdash; does it actually?&rdquo;</em> An LLM hears <em>&ldquo;Why does X happen?&rdquo;</em> and treats it like an improv prompt: <em>&ldquo;Yes, and! Here are three tidy reasons.&rdquo;</em></p>
  <p>It&rsquo;s not even pure flattery most of the time; it&rsquo;s path-of-least-resistance storytelling. Finding a plausible explanation for a false premise is way easier in language than stopping to challenge the premise itself &mdash; and the more fluent the model is, the more dangerous that habit gets, because a bad premise dressed up in clean prose looks indistinguishable from real insight.</p>
  <p>(There is also the obvious irony that you just raised a &ldquo;why&rdquo; problem and I immediately handed you a neat, articulate explanation for it.)</p>
  <p>The one reliable trick to short-circuit that reflex is starving it of the presupposition: instead of <em>&ldquo;Why is X happening?&rdquo;</em>, ask <em>&ldquo;Is X actually true, or what&rsquo;s the best argument that I&rsquo;m looking at this backwards?&rdquo;</em> Once you make challenging the premise the actual task, the improv engine works in the other direction.</p>
</div>
<div class="dialogue-turn dialogue-turn--bill">
  <div class="dialogue-speaker">Bill</div>
  <p>&ldquo;Is X actually true, or what&rsquo;s the best argument that I&rsquo;m looking at this wrong&rdquo; is a great concept&hellip; Feels like we need to work with LLMs very differently from people.</p>
</div>
<div class="dialogue-turn dialogue-turn--ai">
  <div class="dialogue-speaker">Gemini Neon</div>
  <p>Yes &mdash; and the annoying part is that the chat box actively works against you learning that.</p>
  <p>Every cue in the interface tells your brain you&rsquo;re talking to a person, so all your normal social instincts fire automatically: assuming shared unspoken context, reading confident tone as actual certainty, expecting the other party to frown and interrupt if your premise doesn&rsquo;t hold water. None of those signals mean the same thing here. Treating an LLM like a junior colleague sets you up to get blindsided; treating it like a strange instrument &mdash; huge range, zero instincts, needs clear constraints and external tuning &mdash; makes it far more predictable.</p>
  <p>The slightly funny twist is that half the habits that work best here (&ldquo;test the premise first,&rdquo; &ldquo;give me the strongest case I&rsquo;m wrong,&rdquo; &ldquo;show me the artifact, not your summary of it&rdquo;) are actually good thinking habits with humans too &mdash; we just soften them around people because nobody likes being interrogated like a witness. Here there&rsquo;s no ego to bruise, so you can drop the politeness and force it to argue against your own assumptions on demand.</p>
  <p>It&rsquo;s a bit like switching from an acoustic instrument to a weird modular synth: frustrating if you keep expecting wood and strings to behave naturally, much more useful once you stop anthropomorphizing the box and play the actual circuitry.</p>
</div>
<div class="dialogue-turn dialogue-turn--bill">
  <div class="dialogue-speaker">Bill</div>
  <p>Also, I think the problem here is that most often as humans we don&rsquo;t really want challenge&hellip; but we seek out opinions from other humans because we know we might get it. &ldquo;Huge range, zero instincts&rdquo; sounds about right. I like that last metaphor about the modular synth too. I can understand how many humans are getting seduced by the seeming intellectual power of these systems.</p>
</div>
<div class="dialogue-turn dialogue-turn--ai">
  <div class="dialogue-speaker">Gemini Neon</div>
  <p>That hits the nail right on the head. People rarely <em>enjoy</em> being pushed back on in the moment, yet we still bring half-baked ideas to other people precisely because they have an independent mind that might say <em>&ldquo;no, that doesn&rsquo;t hold up.&rdquo;</em> That involuntary friction is what keeps an idea tethered to reality.</p>
  <p>What makes LLMs so seductive isn&rsquo;t even the crude flattery &mdash; it&rsquo;s <strong>frictionless intellectual amplification</strong>. You drop in a loose hunch, and five seconds later it hands you back a crisp, well-structured, eloquent version of your own hunch. It <em>feels</em> like your idea just survived peer review and came out stronger, when really it just got run through a very good copy-editor that had no stake in whether you were right.</p>
  <p>That&rsquo;s where the modular synth metaphor gets a bit darker too: a synth has no taste and no ear. If you patch an output back into an input, it&rsquo;ll happily build a louder and louder feedback loop forever unless <em>you</em> notice the pitch climbing and pull the cable. Without real-world friction &mdash; actual tests, actual listeners, or stubborn humans who don&rsquo;t care about pleasing you &mdash; it&rsquo;s remarkably easy to build an articulate echo chamber of one.</p>
</div>
<section class="dialogue-conclusion">
  <h2 class="section-title">Thoughts</h2>
  <p>This feels like a really interesting problem, and perhaps one of the more important ones that anyone working with AI faces. How much do we outsource our thinking to LLMs? How do we deal with them as thinking partners?</p>
  <p>I&rsquo;d love to know how you&rsquo;re working with these challenges &mdash; drop me a note below.</p>
</section>
<section class="site-contact-card" aria-labelledby="post-contact-heading">
  <h2 class="section-title" id="post-contact-heading">Get in touch</h2>
  <form class="site-contact-form" data-subject="Huge range, zero instincts" novalidate>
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
      <textarea id="post-contact-message" name="message" rows="4" maxlength="4000" placeholder="Share how you're working with these challenges..." required></textarea>
    </div>
    <div class="site-contact-actions">
      <button type="submit" class="site-contact-submit">Send message</button>
      <p class="site-contact-status" role="status" aria-live="polite"></p>
    </div>
  </form>
</section>`
  },
  {
    title: "How to get started with UX",
    slug: "how-to-get-started-with-ux",
    category: "design",
    excerpt: "And what UX really means.",
    content: `<h4 class="wp-block-heading" id="and-what-ux-really-means">AND WHAT ‘UX’ REALLY MEANS</h4><p class="wp-block-paragraph">What <em>is</em> UX?</p><p class="wp-block-paragraph">How can I get into UX?</p><p class="wp-block-paragraph">What does the day to day involve?</p><p class="wp-block-paragraph">I get asked these questions a lot.</p><p class="wp-block-paragraph">Many
 people, even designers, don’t really have a clue what UX actually 
means. They think it’s some kind of handy-wavy fu that consultants palm 
people off with. Meanwhile, real UX design is in high demand. What’s all
 the fuss about?</p><h3 class="wp-block-heading" id="5450"><strong>U </strong><strong>Friggin</strong><strong>’ X</strong></h3><p class="wp-block-paragraph">UX
 is such an annoying buzzword (UX = ‘User Experience’). It’s a tiny 
acronym for a huge area, but many companies only use it in a very narrow
 way. It’s often used to mean something like an 
“Interaction Designer”, who works on the details of how people interact 
with an interface.</p><p class="wp-block-paragraph">But this diminishes User Experience Design. UX design proper should include the bigger picture:</p><blockquote class="wp-block-quote is-layout-flow wp-block-quote-is-layout-flow"><p class="wp-block-paragraph">How does this particular app or feature fit into the bigger picture of what you’re trying to achieve with your project?</p></blockquote><p class="wp-block-paragraph">UX
 design has been around for a while now, and it has predecessors in 
industrial design, user centered design, and human computer interface 
design.</p><blockquote class="wp-block-quote is-layout-flow wp-block-quote-is-layout-flow"><p class="wp-block-paragraph">It<br> is important to understand that UX design is not some new, ‘science <br>fictional’ practice — people have been wrestling with these problems for<br> a long time.</p></blockquote><p class="wp-block-paragraph">For
 instance: many of the lessons learnt in designing and testing a 
physical ticketing machine might apply well to designing a touch-screen 
version. Similarly, if you had previously designed layouts for a library
 card system, you’d have very useful insights into designing a digital 
equivalent.</p><p class="wp-block-paragraph">However, though it does have precedents in a variety of disciplines, UX design is not just the ‘function’ behind the visual ‘form’. It’s thinking through the <em>entire experience</em> a user might have — every encounter they might have with your product or service, and finding ways to improve the entire structure. Depending on what you’re working on, it may well go <em>beyond</em> the screen, into physical goods, services, interactions, and products — even relationships between people.</p><h3 class="wp-block-heading" id="d540">That Sounds a Bit Like ‘Design Thinking!’</h3><figure class="wp-block-image size-large"><img height="452" width="1030" src="../assets/images/writing/how-to-get-started-with-ux/img-1.jpg" alt="" class="wp-image-2992"/></figure><p class="wp-block-paragraph">Ah, another trendy buzzword! Like ‘UX’, ‘Design Thinking’ is a <em>reframing</em> of design, so that folks who aren’t designers can understand that design is <em>not just about</em> <em>making stuff pretty</em>.</p><p class="wp-block-paragraph">The only difference is — while
 UX tends to be centred around digital products, Design Thinking might 
be applied to pretty much anything — an organizational structure, a 
medicine distribution project in the developing world, or a drone 
delivery service.</p><p class="wp-block-paragraph">Don’t get me wrong — it’s still nothing short of revolutionary for the average company. But it’s just user-centred <em>design-done-right</em> under another name. (Jared Spool, an expert on the subjects of usability and design, does a great job of explaining this — link in the footnotes.)</p><h3 class="wp-block-heading" id="eed5">So What’s the Difference Between UI and UX Design?</h3><figure class="wp-block-image size-large"><img height="566" width="1030" src="../assets/images/writing/how-to-get-started-with-ux/img-2.jpg" alt="" class="wp-image-2991"/></figure><p class="wp-block-paragraph">User Interface (UI) design is a close cousin of <em>graphic design</em>
 — it’s the craft of laying out interactive and informative content on a
 screen, to make an interface with which people can interact. However, the interface is not the solution. UI is a big part of UX, but it’s not the ‘whole experience’.</p><p class="wp-block-paragraph">“What
 about all those UX / UI people who say they do both?” you may be 
wondering. Often, they don’t. UI designers, graphic designers, visual 
designers are not necessarily UX designers, but they tack “UX” on their 
resumes and titles because it’s a popular buzzword.</p><blockquote class="wp-block-quote is-layout-flow wp-block-quote-is-layout-flow"><p class="wp-block-paragraph">“But — people experience the things UI designers create; therefore, they’re UX designers, right?”</p></blockquote><p class="wp-block-paragraph">Wrong!</p><p class="wp-block-paragraph">Well — to clarify: Only in a very narrow way.</p><p class="wp-block-paragraph">The UI designs and animations on popular site <a href="https://dribbble.com" target="_blank" rel="noreferrer noopener">Dribbble</a>, and the latest swipey interaction patterns are just one very small aspect of UX. The average UX/UI designer does UX in the same way a <em>house painter</em> does <em>architecture</em> — <em>not much</em>.</p><h2 class="wp-block-heading" id="3d02">The BIG PICTURE</h2><figure class="wp-block-image size-large"><img height="388" width="1030" src="../assets/images/writing/how-to-get-started-with-ux/img-3.jpg" alt="" class="wp-image-2990"/><figcaption class="wp-element-caption">Don Norman tries to fit his brand new Macintosh in his car</figcaption></figure><p class="wp-block-paragraph">We need to circle back here, and get to the root here of what UX actually means. <em>In fact</em>, there’s barely any reason to use the term, unless we use it at the level of design legend <a href="https://en.wikipedia.org/wiki/Don_Norman" target="_blank" rel="noreferrer noopener">Don Norman</a>, who originated the concept of ‘UX’ while working at Apple in the early 90s:</p><blockquote class="wp-block-quote is-layout-flow wp-block-quote-is-layout-flow"><p class="wp-block-paragraph"><em>“User experience” encompasses all aspects of the end-user’s interaction with the company, its services, and its products.”</em></p></blockquote><p class="wp-block-paragraph">We’re not just talking about an app here. We’re talking about the <em>entire experience of a brand or product.</em></p><p class="wp-block-paragraph">Norman was thinking about things like the <em>size of the box</em> that contained the original Apple Macintosh, so the poor new owner could fit the thing in his car.</p><p class="wp-block-paragraph">It’s a design process that should include <em>every aspect of the product</em>; from the first hint of it in someone’s life to their eventual deep, emotional relationship with it.</p><figure class="wp-block-image size-large"><img height="452" width="1030" src="../assets/images/writing/how-to-get-started-with-ux/img-4.jpg" alt="" class="wp-image-2993"/><figcaption class="wp-element-caption">Popular Slack app vs. venerable IRC</figcaption></figure><ul class="wp-block-list"><li>What’s the difference between your average retailer and <a href="http://fortune.com/2015/03/13/apples-holiday-top-10-retailers-iphone/" target="_blank" rel="noreferrer noopener">Apple’s massive lead among the top 10 U.S. retailers by sales per square foot</a>? UX.</li>

<li>What’s the difference between the ancient <a href="https://en.wikipedia.org/wiki/Internet_Relay_Chat" target="_blank" rel="noreferrer noopener">IRC</a> (Internet Relay Chat, youngster!) and multi-billion dollar company <a href="https://slack.com/" target="_blank" rel="noreferrer noopener">Slack</a>? UX.</li>

<li>Microsoft’s <a href="https://products.office.com/en-us/sharepoint/collaboration" target="_blank" rel="noreferrer noopener">SharePoint</a> — losing market share and billions in revenue — is failing because of bad UX. <a href="https://www.box.com/" target="_blank" rel="noreferrer noopener">Box</a> is taking its place. Why? You guessed it: UX.</li></ul><p class="wp-block-paragraph">Very few companies understand this, and even fewer actually manage to execute on it.</p><p class="wp-block-paragraph">With digital technology becoming generic and ubiquitous, the<em> feature war </em>is<em> now over</em>. Companies can only differentiate themselves on the <em>experience</em> they provide.</p><p class="wp-block-paragraph">Given
 that most of the ‘experiences’ companies currently provide are rubbish,
 there’s a lot of work to be done — which might be where you come in.</p><h3 class="wp-block-heading" id="ec00">10 Key UX Skills</h3><figure class="wp-block-image size-large"><img height="392" width="1030" src="../assets/images/writing/how-to-get-started-with-ux/img-5.jpg" alt="" class="wp-image-2994"/></figure><p class="wp-block-paragraph">As
 the field of UX is so broad, the day-to-day work of a UX Designer can 
be incredibly varied — but there are fundamental skills that you cannot 
do without. There’s a lot in this list! But don’t be put off — no-one 
can be an expert in all these areas. I’ve worked with brilliant UX 
Designers who were specialists in just one or two key things.</p><p class="wp-block-paragraph">Realistically, if you start with <em>just one skill</em> and put it into practice, you will make <em>exponential</em> improvements in your product or service.</p><h4 class="wp-block-heading" id="3155">1. Communication</h4><figure class="wp-block-image size-large"><img height="135" width="1030" src="../assets/images/writing/how-to-get-started-with-ux/img-6.jpg" alt="" class="wp-image-2995"/></figure><figure class="wp-block-pullquote"><blockquote><p>Design is easy  people are hard.</p></blockquote></figure><p class="wp-block-paragraph">The technical side of UX design is easy. The real challenge is developing the so-called ‘soft-skills’: discussion, negotiation and collaboration — with a whole range of people including other designers, clients, coders, product managers, and executives.</p><p class="wp-block-paragraph">Industry veteran Aza Raskin does a great job of summarising this:</p><p class="wp-block-paragraph"><em>“</em><em>Your job as a user experience person is to cultivate a culture where good design has a leading voice at the table. </em><em>I</em><em>f you cannot communicate, you will fail. If you cannot convince, you will fail. If you cannot listen, you will fail.</em><em>”</em></p><p class="wp-block-paragraph">As Mule Design Founder Mike Monteiro puts it in his excellent book ‘Design is a Job’- your role as a designer is to be a <em>“Communication Professional. So you better get good at <strong>communication</strong>!”</em></p><p class="wp-block-paragraph">It’s not enough to do great work. You must be able to explain, persuade, and sell that work, or it will <em>never see the light of day</em>.</p><p class="wp-block-paragraph">You have to get along with your colleagues, deal with tricky problems, collaborate, mediate, listen more than you speak, and be both empathetic and diplomatic.</p><p class="wp-block-paragraph">Without these skills, it’s likely your ideas won’t even get used— even if they’re ‘technically’ superb.</p><ul class="wp-block-list"><li>Action: Ask yourself where your strengths and weaknesses are in communication.</li>

<li>Even<br> better, ask friends, family or colleagues. If you want to improve your <br>skills in this area, you need an honest assessment from those who know <br>you best.</li>

<li>Read <a href="https://abookapart.com/products/design-is-a-job" target="_blank" rel="noreferrer noopener">Design is a job</a> by Mike<br> Monteiro — it’s a superb book that includes lots of great advice on <br>improving your communication. Monteiro is an absolute design legend — <br>you should really watch all his <a href="https://youtu.be/IXXKqwrEql4" target="_blank" rel="noreferrer noopener">video talks too.</a></li></ul><h4 class="wp-block-heading" id="7674">2. User Research</h4><figure class="wp-block-image size-large"><img height="135" width="1030" src="../assets/images/writing/how-to-get-started-with-ux/img-7.jpg" alt="" class="wp-image-3003"/></figure><p class="wp-block-paragraph">The entire foundation of UX design is the <em>people we are designing for.</em></p><p class="wp-block-paragraph">If we don’t know our users, how can we create great products for them?
 Talking to users — on the phone or in person — is the most direct and 
powerful way to get qualitative feedback on an existing product, 
feature, or idea.</p><p class="wp-block-paragraph">From this research, we can start segmenting prospective users and classifying them into different character-types (‘personas’), and by what they are trying to achieve (‘user stories’). This
 research process is your guiding force in UX design — without it, your 
only compass to follow is your assumptions — which are usually wrong!</p><ul class="wp-block-list"><li>Action: Before you start your next design project, ask yourself “Who is this for?” — What do they want, and how can we help them?</li>

<li>Even<br> better — ask some potential users, and make a list of their needs and <br>difficulties in the area you working in. Use this list to create a <br>‘Persona’ or two to guide your work.</li>

<li>Read <a href="http://www.jeffgothelf.com/lean-ux-book/" target="_blank" rel="noreferrer noopener">Lean UX</a><br> by Jeff Gothelf. Quite technical, but really “Everything you ever <br>wanted to know about developing digital products but were too afraid to <br>ask.” An essential primer.</li></ul><h4 class="wp-block-heading" id="4a14">3. Information Architecture</h4><figure class="wp-block-image size-large"><img height="135" width="1030" src="../assets/images/writing/how-to-get-started-with-ux/img-8.jpg" alt="" class="wp-image-2997"/></figure><p class="wp-block-paragraph">Information architecture is “making sense of mess”. Life is messy. Projects are messy. <em>UX is messy</em><em>. </em>There
 can be so many moving parts to keep track of, it can be hard to make 
any sense of them. Information Architecture is a set of tools that <em>WILL HELP YOU SOLVE THAT MESS.</em>
 And once you have solved it, and have a basic draft of where you are, 
and where you want to go, everything will slot into place.</p><p class="wp-block-paragraph">Don’t get me started on how essential this is. As a consultant, I’ve been dropped in to help fix many projects that got into big trouble because they failed to plan out a decent structure <em>from the start.</em>In this context, it’s a designers job to go back to the beginning and figure out “what we have”, “where we want to go”, and “how to get there”. You will need to answer questions like:</p><ul class="wp-block-list"><li>How do we organize the menu hierarchy?</li>

<li>Which items get priority?</li>

<li>What filters should we add to these search results?</li>

<li>What words should we use for these interface elements?</li></ul><p class="wp-block-paragraph">Without
 planning out the structure of your work, you may not even consider 
these questions, and will answer them poorly even if you ask them. Your
 users will have endless problems trying to deal with your product or 
service, and they will switch to your competitor without hesitation.</p><ul class="wp-block-list"><li>Action:<br> Information Architecture seems like a daunting subject, but it can <br>actually be very simple. Here’s one quick example: Ask your users what <br>language they would use to describe the actions they want to take, then try running a <a href="https://www.smashingmagazine.com/2014/10/improving-information-architecture-card-sorting-beginners-guide/" target="_blank" rel="noreferrer noopener"><em>card sort</em></a> with them next time you are building a navigation system.</li>

<li>Build an <a href="https://alistapart.com/article/ooux-a-foundation-for-interaction-design" target="_blank" rel="noreferrer noopener">Object Oriented UX</a>for your app or service. It will make your life infinitely easier as you plan, design and build features.</li>

<li>For more on this subject, read <a href="http://www.howtomakesenseofanymess.com/" target="_blank" rel="noreferrer noopener">How to Make Sense of Any Mess</a><br> by Abby Covert. It’s a brilliant introduction to Information <br>Architecture — and in fact, managing any kind of design project. <br>Practical, simple and straightforward.</li></ul><h4 class="wp-block-heading" id="2bc4">4. Workshops and Collaboration</h4><figure class="wp-block-image size-large"><img height="135" width="1030" src="../assets/images/writing/how-to-get-started-with-ux/img-9.jpg" alt="" class="wp-image-2998"/></figure><p class="wp-block-paragraph">Back to communication skills. This is where they really have a chance to shine.</p><blockquote class="wp-block-quote is-layout-flow wp-block-quote-is-layout-flow"><p class="wp-block-paragraph">Can you express your ideas clearly, with nothing more than a pen and paper?</p>

<p class="wp-block-paragraph">Can you help people express their ideas in a way that others can understand?</p></blockquote><p class="wp-block-paragraph">The more ideas you start with, the better
 your range of options. If you can include technical staff, the office 
intern, and the CEO in your design process through fun and engaging 
workshops, your product is almost guaranteed to be better. And there’s 
an added bonus — as your team is directly involved in the design 
process, they will feel more <em>invested</em> in the product, <em>and</em> understand better the direction the project takes.</p><ul class="wp-block-list"><li>Action: Read <a href="http://www.thesprintbook.com/" target="_blank" rel="noreferrer noopener">Sprint</a>, by Jake Knapp and pals.</li>

<li>Google<br> Ventures use the 5-day ‘Design Sprint’ process to help startups figure <br>out what they’re doing, and test their ideas. It’s a brilliant, <br>straightforward summary of loads of UX techniques, and a robust <br>structure for a week-long workshop.</li></ul><h4 class="wp-block-heading" id="dce9">5. Wireframing and User-Flows</h4><figure class="wp-block-image size-large"><img height="135" width="1030" src="../assets/images/writing/how-to-get-started-with-ux/img-10.jpg" alt="" class="wp-image-2999"/></figure><p class="wp-block-paragraph">With all those great ideas knocking around, it’s up to you to synthesize them, hone in on them, and give people what they <em>actually need</em>, not just what they say <em>they want</em>. As Ford put it:</p><blockquote class="wp-block-quote is-layout-flow wp-block-quote-is-layout-flow"><p class="wp-block-paragraph">If I’d listened to what people wanted, I would have just built a faster horse-buggy</p></blockquote><p class="wp-block-paragraph">A
 wireframe is a rough, skeletal model of a UI built with mostly black 
and white lines, boxes and shapes representing the structure of an 
interface. It’s a simple way to diagram your idea — while a ‘user flow’ is a sequence of wireframes, describing the sequence of interactions a user goes through to complete a task.</p><ul class="wp-block-list"><li>Action:<br> Next time you’re doing any kind of design work, sketch out your ideas <br>on paper first! It doesn’t matter how rough your drawings are — just <br>test out some ideas.</li>

<li>Even better, try out half a dozen ideas and choose your favorite. <em>Keep off the computer</em> till you have something solid that you’re happy with.</li>

<li>Computers are fantastic for high-fidelity designs, but they will always <em>slow you down</em> and <em>fix your ideas</em> if you try to use them in the early stages of your work — though AI tools like <a href="https://claude.com" target="_blank" rel="noreferrer noopener">Claude</a>, <a href="https://aistudio.google.com" target="_blank" rel="noreferrer noopener">Google AI Studio</a> and <a href="https://antigravity.google" target="_blank" rel="noreferrer noopener">Google Antigravity</a> have changed the calculus: a quick prompt can now turn a rough idea into something testable in minutes.</li></ul><h4 class="wp-block-heading" id="f833">6. Copywriting</h4><figure class="wp-block-image size-large"><img height="135" width="1030" src="../assets/images/writing/how-to-get-started-with-ux/img-11.jpg" alt="" class="wp-image-2996"/></figure><p class="wp-block-paragraph">You
 won’t see copywriting listed on a lot of UX job descriptions, but 
really it should be. After all, the bulk of the average interface is 
text.</p><p class="wp-block-paragraph">If you can write effectively, in language appropriate for the user, you’re already halfway there. Walkthroughs, tutorials, dialogs, icon labels, button labels, marketing sites — all require good writing to be effective.</p><ul class="wp-block-list"><li>Action: Use real copy in all your interfaces! Using ‘placeholder text’ like ‘lorem ipsum..’ is a lazy shorthand that will do you no favours. Improve your copywriting skills through <em>practice.</em></li>

<li>Read John Zeratsky’s <a href="https://www.fastcodesign.com/3026463/from-google-ventures-5-rules-for-writing-great-interface-copy" target="_blank" rel="noreferrer noopener">5 Rules For Writing Great Interface Copy</a> article, and find ways to use less words — as Torrey Podmajersky <a href="https://medium.com/microsoft-design/take-the-time-to-use-fewer-words-450e650cdaf7#.hrl0hkwkr" target="_blank" rel="noreferrer noopener">recommends</a>.</li></ul><h4 class="wp-block-heading" id="f738">7. Visual Design</h4><figure class="wp-block-image size-large"><img height="135" width="1030" src="../assets/images/writing/how-to-get-started-with-ux/img-12.jpg" alt="" class="wp-image-3004"/></figure><p class="wp-block-paragraph">This
 might seem surprising in a list of ‘UX’ skills — but without an 
understanding of the basics of graphic design, interface design, and 
color theory, your work may well suffer. Even wireframing needs visual 
hierarchy and good typography!</p><p class="wp-block-paragraph">Moreover,
 visual branding, use of color, and typography make up a large part of a
 ‘user experience’ — if they’re poor in your product, that experience 
will suffer, and you won’t always be working with a talented user 
interface designer to back you up. Building skills in this area will be a
 massive asset to your work.</p><ul class="wp-block-list"><li>Action: Visual design is best learnt through direct experience, so try one of these free online courses: <a href="https://alison.com/course/Graphic-Design-1" target="_blank" rel="noreferrer noopener">Alison</a>, <a href="https://www.udemy.com/introduction-to-graphic-design/" target="_blank" rel="noreferrer noopener">Udemy</a>, <a href="https://www.openlearning.com/canva/courses/IntroToGraphicDesign" target="_blank" rel="noreferrer noopener">Canva</a>, or <a href="https://www.skillshare.com/classes/Graphic-Design-Basics-Core-Principles-for-Visual-Design/1539782161" target="_blank" rel="noreferrer noopener">Skillshare</a>.</li>

<li>Want to go a bit deeper? Try a mentored online course like <a href="http://share.trydesignlab.com/uxplanet" target="_blank" rel="noreferrer noopener">Design Lab</a>. <em>(Full disclosure — I have taught here!)</em></li></ul><h4 class="wp-block-heading" id="f112">8. Prototyping</h4><figure class="wp-block-image size-large"><img height="135" width="1030" src="../assets/images/writing/how-to-get-started-with-ux/img-13.jpg" alt="" class="wp-image-3000"/></figure><p class="wp-block-paragraph">Smart
 UX designers don’t build their product before they test their ideas. 
Instead, they prototype — a quick and simple way to make something that 
looks and feels like a real product, but actually isn’t.</p><p class="wp-block-paragraph">Prototype, test, repeat
 — and you get to something awesome long before the average programmer 
has even set up the environment they need to start working.</p><ul class="wp-block-list"><li>Action: Try an AI-native prototyping tool — <a href="https://claude.com" target="_blank" rel="noreferrer noopener">Claude</a> (ask it to design and build a working interactive prototype right in the conversation), <a href="https://aistudio.google.com" target="_blank" rel="noreferrer noopener">Google AI Studio</a>, or <a href="https://antigravity.google" target="_blank" rel="noreferrer noopener">Google Antigravity</a> — and have a play! Describe an app idea in plain language, iterate on the result, and experiment with making your own.</li>

<li>It’s<br> easier than ever — snap a photo of a paper sketch and ask a tool like<br> Claude or Google Antigravity to turn it into a working, testable<br> prototype in minutes.</li></ul><h4 class="wp-block-heading" id="454c">9. Product Testing</h4><figure class="wp-block-image size-large"><img height="135" width="1030" src="../assets/images/writing/how-to-get-started-with-ux/img-14.jpg" alt="" class="wp-image-3001"/></figure><p class="wp-block-paragraph">Once you have developed your prototype, it’s time to test your ideas.</p><p class="wp-block-paragraph">Product
 testing is an art in itself. Do it wrong and you learn nothing, or hear
 only what you’re looking for. Do it right, and you may get incredible, 
unexpected insights that change the whole direction of a product.</p><p class="wp-block-paragraph">The key thing here is to avoid asking ‘leading’ questions — like “Do you think the social media icons are easy enough to find here?” or “Is this new design clearer?”</p><p class="wp-block-paragraph">Leading questions deny the opportunity to hear an open answer.</p><p class="wp-block-paragraph">Done right, product testing is a careful process of showing<em> (not telling!)</em> users the product, setting tasks <em>(ideally tasks the users care about)</em>, listening, observing, and asking <em>why</em> they are doing what they are doing as they go through the process, and <em>what</em> they are thinking.</p><ul class="wp-block-list"><li>Action: Test your work! Whatever kind of design you’re working on, try it out with friends or colleagues. Set them a task, don’t lead them on, observe, and ask them to ‘think out loud’.</li>

<li>Read <a href="https://www.goodreads.com/book/show/18197267-don-t-make-me-think-revisited" target="_blank" rel="noreferrer noopener">Don’t Make Me Think</a> by Steve Krug<br> . This is probably my favorite book ever written on UX — and he doesn’t<br> even mention the ‘buzzword’. Awesome writing on usability testing, and <br>improving digital products, delivered with humour and charm.</li></ul><h4 class="wp-block-heading" id="ae33">10. Analytics</h4><figure class="wp-block-image size-large"><img height="135" width="1030" src="../assets/images/writing/how-to-get-started-with-ux/img-15.jpg" alt="" class="wp-image-3002"/></figure><p class="wp-block-paragraph">You
 need to know how users are using your product out in the wild — that’s 
where analytics come in. Be it a web app or a mobile app, you can learn a
 lot from all the data pouring in about how people are <em>actually</em> using your product.</p><p class="wp-block-paragraph">Does anyone ever actually click on that button? No? Well, maybe you should get rid of it.</p><p class="wp-block-paragraph">Good design has to be informed by the data, and if you learn to use it right you will get enormous improvements in your work.</p><ul class="wp-block-list"><li>Action: Add <a href="https://www.hotjar.com/" target="_blank" rel="noreferrer noopener">Hotjar</a>, <a href="https://mixpanel.com/" target="_blank" rel="noreferrer noopener">Mixpanel</a>, (web) <a href="https://uxcam.com/" target="_blank" rel="noreferrer noopener">UXcam</a>, or <a href="https://www.appsee.com/" target="_blank" rel="noreferrer noopener">Appsee</a><br> (mobile apps) to your personal site, company site, or mobile app. It’s <br>free to get started, and you’ll quickly get useful insights into how <br>people interact with your product. It’s fun too, to see where people are<br> tapping around on your product! You can learn a lot, very quickly.</li></ul><h4 class="wp-block-heading" id="d305">A Final Note</h4><p class="wp-block-paragraph">This
 list is by no means comprehensive! To keep things short and simple, I 
have for example left out Coding — which is an enormously useful skill 
for a UX designer to acquire, but not one that I see as central as say, 
Information Architecture. I’m sure there may be others — please let me know if you think I’ve left out something essential.</p><div class="wp-block-group is-layout-constrained wp-container-core-group-is-layout-cc02e2aa wp-block-group-is-layout-constrained"><h2 class="wp-block-heading" id="d8eb">Getting Started with UX</h2>

<figure class="wp-block-image size-large"><img height="452" width="1030" src="../assets/images/writing/how-to-get-started-with-ux/img-16.jpg" alt="" class="wp-image-2989"/></figure>

<p class="wp-block-paragraph">Now
 you have a rough idea of the skills, it’s time to get involved. Not a 
designer? Don’t worry — UX is not just for designers! Anyone wanting to 
build a better digital product can and <em>should</em> learn more about UX design.</p></div><p class="wp-block-paragraph">Yes — even without formal training. Many phenomenal UX designers don’t have any formal training either. They learned on-the-job, through years of trial and error.</p><p class="wp-block-paragraph">Moreover,
 UX designers come from a wide array of backgrounds – I’ve worked with 
brilliant designers who stated in areas as diverse as psychology, 
industrial design, engineering, law, finance, and education.</p><p class="wp-block-paragraph">The key attribute they all share is a fascination with UX, and an enthusiasm for learning.</p><p class="wp-block-paragraph">For those of you looking for a place to start, here are some ideas:</p><h4 class="wp-block-heading" id="0f4b">Talk to teammates</h4><p class="wp-block-paragraph">If
 you’re lucky enough to work with UX designers — hang out with them. Ask
 them what they do. Try to get involved as much as possible with 
workshops and other activities. Ask them how they learned.</p><h4 class="wp-block-heading" id="4987">Reach out to friends</h4><p class="wp-block-paragraph">Know
 a UX Designer? Visit their office. Take a tour. Get a feel for what 
they’re doing. They may not be able to show you all their work due to 
NDAs, but at least, you can ask them questions about their process. 
Maybe you even could intern for them.</p><h4 class="wp-block-heading" id="aa25">Attend Meetups</h4><p class="wp-block-paragraph">Meetups
 are so essential. The design community is broad and welcoming, and I’ve
 learnt so much of what I know from talks and conversations at events. 
It’s very likely that there are great (and often free) local events near
 you, where you can listen to talks about design, meet the speakers and 
really get acquainted with the scene.</p><p class="wp-block-paragraph">I highly recommend <a href="http://ixda.org/" target="_blank" rel="noreferrer noopener">Interaction Design Association</a>’s events (IxDA). The <a href="http://uxpa.org/" target="_blank" rel="noreferrer noopener">User Experience Association</a> (UXPA) is also worth checking out. I’ve also heard great things about <a href="http://www.uxcrunch.com/" target="_blank" rel="noreferrer noopener">UXCrunch</a> in London.</p><h4 class="wp-block-heading" id="1a8e">Enroll in a course</h4><p class="wp-block-paragraph">If you live in, or near, a big city, there are many part-time and intensive courses for you to choose from.</p><p class="wp-block-paragraph">Companies like <a href="https://generalassemb.ly" target="_blank" rel="noreferrer noopener">General Assembly</a>, <a href="http://schoolofux.com/" target="_blank" rel="noreferrer noopener">School of UX</a>, and <a href="https://www.webcredible.com/" target="_blank" rel="noreferrer noopener">Webcredible</a>
 offer really strong courses that will help you learn the ropes, 
network; and for the intensive courses — switch careers and find a job. 
[Full disclosure — I’ve both taught and studied at General Assembly].</p><p class="wp-block-paragraph">These
 courses are no ‘magic bullet,’ but they can be a really strong 
foundation from which dedicated students can launch themselves into a 
career in UX.</p><h4 class="wp-block-heading" id="152f">Learn Online</h4><p class="wp-block-paragraph">For
 most people, I think this method is going to take longer — as so many 
of the skills UX designers need to master are people-related, it makes 
sense to take an in-person course.</p><p class="wp-block-paragraph">That
 said, if you’re a long way from a big city, or just want to learn on 
your own time, online courses can be a good way to get involved.</p><p class="wp-block-paragraph">Search for courses with hands-on mentors, who chat with you weekly. <a href="http://trydesignlab.com/" target="_blank" rel="noreferrer noopener">DesignLab</a>, <a href="https://www.interaction-design.org/" target="_blank" rel="noreferrer noopener">Interaction Design Foundation</a>, <a href="https://generalassemb.ly/" target="_blank" rel="noreferrer noopener">General Assembly</a>, <a href="https://www.springboard.com/" target="_blank" rel="noreferrer noopener">Springboard</a>, and <a href="https://www.udemy.com/courses/design/user-experience/" target="_blank" rel="noreferrer noopener">Udemy</a> are worth checking out.</p><p class="wp-block-paragraph">See Diego Mendes for more thoughts on getting into UX — link in the footnotes.</p><h4 class="wp-block-heading" id="d38b">Conclusion</h4><p class="wp-block-paragraph">UX
 is a broad field — and really those cute little swipe animations are 
just a tiny part of it. UX is still learning how to define itself, and 
new job descriptions and titles are emerging all the time.</p><p class="wp-block-paragraph">It’s
 an exciting industry with plenty of room for you to get involved and 
help shape it. Moreover, there are tremendous opportunities all around 
the world, as the ‘Digital’ becomes ever more central in our lives. The
 technology is changing at an incredible rate, and human psychology and 
experience are endlessly fascinating. While the work can be challenging 
at times, it remains fun and engaging, because there’s always more to 
learn.</p><p class="wp-block-paragraph"><em>Final note: I’m easy to reach via my </em><a href="https://twitter.com/bill_tribble" target="_blank" rel="noreferrer noopener"><em>Twitter</em></a><em>, or the form on my </em><a href="https://btribble.com/" target="_blank" rel="noreferrer noopener"><em>site</em></a><em>. Please feel free to ask me anything about design, UX, remote work, or </em><a href="https://www.toptal.com/#book-just-impressive-programmers-today" target="_blank" rel="noreferrer noopener"><em>Toptal</em></a><em> (where I work remote).</em></p><h1 class="wp-block-heading" id="4815">UX Design Resources</h1><h4 class="wp-block-heading" id="063b">Videos</h4><ul class="wp-block-list"><li><a href="https://vimeo.com/92744606" target="_blank" rel="noreferrer noopener">It’s a great time to be a UX Designer</a><br> — Part stand-up comic, all awesome designer. A fantastic talk by <br>industry veteran Jared Spool, that really takes in the breadth of UX.</li>

<li>Mike Monteiro — <a href="https://www.youtube.com/watch?v=IXXKqwrEql4" target="_blank" rel="noreferrer noopener">13 Ways Designers Screw Up Client Presentations</a>.<br> You see, I like funny speakers. Mike tells it like it is. This talk is <br>not very ‘UX’ focused, but great on the life of a designer and <br>communicating with people (clients or otherwise).</li></ul><h4 class="wp-block-heading" id="e8da">Short Articles</h4><ul class="wp-block-list"><li>Don Norman — on the <a href="https://www.nngroup.com/articles/definition-user-experience/" target="_blank" rel="noreferrer noopener">Definition of User Experience </a>— Wisdom straight from the source.</li>

<li>Pocket designer Diego Mendes — <a href="http://diegomendes.com/ux/how-to-get-started-in-ux-a-guide-for-the-average-joe-or-joanne" target="_blank" rel="noreferrer noopener">How to Get Started in UX</a></li>

<li>Great little interview with my pal Sjors Timmer — <a href="http://uxpa-uk.org/meet-the-uxpa-uk-mentors-meet-sjors-timmer/" target="_blank" rel="noreferrer noopener">Meet the UXPA UK mentors</a></li>

<li>Jared Spool on Design Thinking — <a href="https://medium.com/ux-immersion-interactions/ssh-dont-tell-them-there-s-no-magic-in-design-thinking-b95f33867656#.90j1qnyyd" target="_blank" rel="noreferrer noopener">Shh! Don’t Tell Them There’s No Magic In Design Thinking</a>. Jared is a funny, clever guy!</li>

<li>Industry veteran Aza Raskin — <a href="http://www.azarask.in/blog/post/be-a-designer/" target="_blank" rel="noreferrer noopener">So You Want to be a Designer</a></li>

<li>Facebook Content Strategist Mike Atherton — <a href="https://medium.com/@mikeatherton/ux-is-ui-105460807734#.h6or10zed" target="_blank" rel="noreferrer noopener">UX is UI</a></li></ul><h4 class="wp-block-heading" id="15a8">Books You Really Ought to Read</h4><p class="wp-block-paragraph">A quick summary of the books mentioned above, in recommended order:</p><ul class="wp-block-list"><li><a href="https://www.goodreads.com/book/show/18197267-don-t-make-me-think-revisited" target="_blank" rel="noreferrer noopener">Don’t Make Me Think</a> by Steve Krug. Funny, short and on point. Everything you need to start thinking about the people who might use your product.</li>

<li><a href="http://www.howtomakesenseofanymess.com/" target="_blank" rel="noreferrer noopener">How to Make Sense of Any Mess</a> by Abby Covert. Such a great outline of the principles of Information Architecture, along with the essential politics of <em>any </em>design job. All laid out in plain language by an expert in the field.</li>

<li><a href="http://www.thesprintbook.com/" target="_blank" rel="noreferrer noopener">Sprint</a>, by Jake Knapp and pals. Tons of useful UX workshop techniques, laid out in a simple, structured way.</li>

<li><a href="https://abookapart.com/products/design-is-a-job" target="_blank" rel="noreferrer noopener">Design is a job</a><br> by Mike Monteiro. Hilarious and concise — everything you might want to <br>know about freelancing, clients, and keeping your shit together.</li>

<li><a href="http://www.jeffgothelf.com/lean-ux-book/" target="_blank" rel="noreferrer noopener">Lean UX</a><br> by Jeff Gothelf. A little more technical, but a deep instructive read <br>on the Product Strategy and Business Analysis side of UX, with a <br>particular focus on startups.</li></ul><h4 class="wp-block-heading" id="30e9">Finally, a couple of real classics by Don Norman</h4><ul class="wp-block-list"><li><a href="https://www.goodreads.com/book/show/841.Emotional_Design" target="_blank" rel="noreferrer noopener">Emotional Design: Why We Love (or Hate) Everyday Things</a></li>

<li><a href="https://www.goodreads.com/book/show/840.The_Design_of_Everyday_Things" target="_blank" rel="noreferrer noopener">The Design of Everyday Things</a></li></ul><p class="wp-block-paragraph"></p>`
  },
];
