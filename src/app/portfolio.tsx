import Link from "next/link";
import Image from "next/image";
import ContactForm from "../components/contact-form";
import SiteNav from "../components/site-nav";

export default function Portfolio() {
  return <main>
    <section className="hero">
      <SiteNav />
      <div className="hero-grid shell">
        <div className="hero-main">
        <div className="hero-kicker"><span className="status-dot" /> Leo Helzberg · Boulder, Colorado</div>
        <h1 className="editorial-title"><em className="title-integrated">AI</em><span className="title-ai">in the work</span><span className="title-result">I actually do.</span></h1>
        <Link href="/using-ai" className="explore-link">Read the guides &amp; experiments <span aria-hidden="true">↗</span></Link><Link href="/about" className="explore-link" style={{ marginLeft: 24 }}>About Leo <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="hero-art"><div className="mascot-orbit"><Image src="/brand/fred-lavender-dog.png" alt="Fred, a pixel dog with lavender ears and a cream face" width={1379} height={1141} priority unoptimized /></div><span className="art-caption">Fred Loves AI.</span></div>
        <div className="hero-bottom"><span className="hero-note" aria-hidden="true">Leo Helzberg<br />Boulder, Colorado</span><p>I’m Leo Helzberg. I’m interested in what changes when AI can work with the tools and information a task actually depends on. The goal is simple: spend less time on tedious work and more time on the parts of life I care about.</p></div>
      </div>
    </section>
    <section id="integration" className="focus section">
      <div className="shell"><div className="section-grid focus-heading"><div className="eyebrow light">A practical idea</div><div><h2>Having the tools<br />is only the beginning.</h2><p className="focus-line">I borrow the term “superintelligence” from Jensen Huang, NVIDIA’s founder. “Artificial” means made by people; it doesn’t mean a fake human brain. I use “superintelligence” for systems that can process huge amounts of information quickly and handle certain complex tasks with extraordinary power. They can work through information at a speed and scale no person could match alone. But excelling at some forms of intelligence is not the same as being more human. Intelligence is only one part of humanity, alongside lived experience, relationships, values, judgment, and care.<br /><br />I connect AI to the tools and information I use every day so it can help finish the work. The more relevant context it has, the more useful it can be.</p></div></div>
      <div className="integration-grid">
        <article><span className="integration-number">01</span><h3>Start with the real task.</h3><p>Research, email, contracts, and administration each need different context. The useful question is what would make this particular task easier to finish.</p></article>
        <article><span className="integration-number">02</span><h3>More data, more possibility.</h3><p>My instinct is to give AI as much relevant information as we can. More records, history, and detail give it a fuller picture to work from and more chances to connect things that might otherwise stay separate.</p></article>
        <article><span className="integration-number">03</span><h3>Humanity is in charge.</h3><p>AI can process huge amounts of information quickly and take on complex tasks with remarkable power. But intelligence is only one part of being human. Humanity is in charge: people bring lived experience, values, care, and the judgment to decide what matters and take responsibility for what happens next.</p></article>
      </div><p className="integration-closing">The aim is practical: connect the work, give the system the full picture, and leave human choices with people.</p></div>
    </section>
    <section id="experience" className="experience section">
      <div className="shell section-grid">
        <div className="eyebrow">Experience</div>
        <div><div className="experience-intro"><h2>Where I’ve<br />put it to work.</h2></div>
          <p className="focus-line">I’ve applied AI in my own business, nonprofit operations, marketing, and client writing. My own business is <a href="https://leohelzberg.com">Leo Helzberg Custom Jewelry</a>, where I make one-of-one pieces.</p>
          <Link className="text-link" href="/about#experience">See my work experience ↗</Link>
        </div>
      </div>
    </section>
    <section className="about section" id="about"><div className="shell section-grid"><div className="eyebrow">About me</div><div className="about-copy"><p className="statement">Economics at CU Boulder.<br /><span className="muted">Curiosity everywhere else.</span></p><div className="about-details"><p>I’m obsessed with AI integration. I keep trying these tools on different tasks to find out where they help and where they get in the way.</p><p>I started using ChatGPT the week it opened. Since then, I’ve tried AI across platforms, in my personal life and at work. Here’s how I got into it and what keeps me coming back. <Link className="text-link" href="/about">More about me ↗</Link></p><p>I write about AI, economics, identity, and life in Boulder at <a href="https://letterstofred.com">Letters to Fred</a>.</p></div></div></div></section>
    <section className="focus section" id="questions"><div className="shell section-grid"><div className="eyebrow">Free practical guides</div><div><h2>Questions worth asking.</h2><p className="focus-line">Already use AI? Here are the ideas and workflows I keep coming back to. New to it? Start here. No paid courses or generic prompt packs.</p><div className="home-guide-links"><Link href="/using-ai#best-ai">What’s actually the best AI? <span aria-hidden="true">↗</span></Link><Link href="/using-ai#agents">Three ways AI can work with your tools <span aria-hidden="true">↗</span></Link><Link href="/using-ai#subscriptions">Can AI replace some of my subscriptions? <span aria-hidden="true">↗</span></Link><Link href="/using-ai#trust">Can I trust AI to do things for me? <span aria-hidden="true">↗</span></Link></div><Link href="/using-ai" className="text-link" style={{marginTop:28}}>Explore the four questions ↗</Link></div></div></section>
    <section id="contact" className="contact"><div className="shell contact-inner contact-layout"><div><p className="contact-kicker">Get in touch with Leo</p><h2>Let’s<br /><em>talk.</em></h2><p className="contact-copy">Want to grab coffee or talk over Zoom? I like comparing notes about how AI fits into real work, especially the business side. I’ve spent a lot of time trying these tools, and I always leave a conversation with something new to think about.</p><a href="https://www.linkedin.com/in/leo-helzberg" target="_blank" rel="noreferrer" className="text-link contact-social">Find me on LinkedIn ↗</a></div><ContactForm /></div></section>
    <footer className="footer"><div className="shell footer-inner"><span>Fred Loves AI.</span><span>Leo Helzberg</span><span>Boulder, Colorado</span><span>More from Leo: <a href="https://letterstofred.com">Letters to Fred</a> · <a href="https://leohelzberg.com">Leo Helzberg Custom Jewelry</a> · <a href="https://boulderbestfriend.com">Boulder Best Friend</a></span></div></footer>
  </main>;
}
