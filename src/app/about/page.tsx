import Link from "next/link";
import SiteNav from "../../components/site-nav";

export default function AboutPage() {
  return (
    <main className="about-page">
      <SiteNav />
      <div className="shell about-page-inner">
        <div className="eyebrow"><span>About</span> Leo Helzberg</div>
        <h1>Hi. I’m<br /><em>Leo Helzberg.</em></h1>
        <div className="about-page-copy">
          <p>I’m an economics student at the University of Colorado Boulder. I started using AI the week ChatGPT first opened and have kept experimenting with it in school, work, and my own projects.</p>
          <p>I use “superintelligence” to describe what AI systems can do in certain kinds of work: process huge amounts of information quickly and handle complex tasks. People still bring experience, relationships, values, judgment, and care.</p>
          <p>To me, integrated superintelligence means putting these tools to work like an executive assistant across my life. They’re more than chatbots I sit down and ask questions. My AI systems can draw on records and tools from school, work, and personal projects, then connect those details into a fuller picture. For me, no other tool can work with as much data about my life. The more relevant data my systems can use, the more useful information they can connect and the more possibilities they can help me see.</p>
          <p>I believe everyone has something to learn and something to teach. I’d be glad to compare notes over coffee or Zoom.</p>

          <h2 id="experience">Work experience</h2>
          <p><strong><a href="https://leohelzberg.com" target="_blank" rel="noreferrer">Leo Helzberg Custom Jewelry</a></strong><br />I run a custom jewelry business making one-of-one pieces. Alongside the design, I work through pricing, production, shipping, and changes with clients.</p>
          <p><strong><a href="https://www.hempkc.org/" target="_blank" rel="noreferrer">Helzberg Entrepreneurial Mentoring Program</a></strong><br />I built custom GPTs for recurring administrative tasks and explored using AI to support mentor-mentee matching. I also used AI to review large amounts of information and identify potential mentees more efficiently.</p>
          <p><strong><a href="https://www.ontheavenuemarketing.com/" target="_blank" rel="noreferrer">On The Avenue Marketing</a>, Boston</strong><br />I supported the CEO with deals and special projects, including reviewing contract details before they went out.</p>
          <p><strong>D’Oriente Jewelry, Thailand</strong><br />I lived in Bangkok while adapting client-facing marketing for the company’s American and European customers. The experience inspired me to start a jewelry business in a different, noncompeting market.</p>

          <p>In Boulder I also look after dogs through <a href="https://boulderbestfriend.com">Boulder Best Friend</a>. I write about AI, economics, identity, and life in Boulder at <a href="https://letterstofred.com">Letters to Fred</a>.</p>
          <div className="about-page-links"><Link href="/#contact">Get in touch</Link><a href="https://www.linkedin.com/in/leo-helzberg" target="_blank" rel="noreferrer">LinkedIn</a><Link href="/">Back to Fred Loves AI</Link></div>
        </div>
      </div>
      <footer className="guide-footer shell"><p>My other sites: <a href="https://letterstofred.com">Letters to Fred</a> · <a href="https://leohelzberg.com">Leo Helzberg Custom Jewelry</a> · <a href="https://boulderbestfriend.com">Boulder Best Friend</a></p></footer>
    </main>
  );
}
