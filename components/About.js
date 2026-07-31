export default function About() {
  return (
    <section id="about">
      <div className="wrap">
        <div className="sec-head">
          <span className="sec-num">01</span>
          <h2 className="sec-title">About</h2>
          <div className="sec-line"></div>
        </div>
        <div className="about-text" style={{ maxWidth: 680 }}>
          <p>
            I&apos;m <strong>Ali Shozab</strong>, a Computer Science
            undergraduate who likes taking a product from a blank Next.js
            project to something that actually reasons about its data —
            search, detects, predicts, or talks back.
          </p>
          <p>
            My work sits at the intersection of{" "}
            <strong>full-stack development</strong> and{" "}
            <strong>applied AI</strong>: I build the interface, the API, the
            database schema, and the model that sits between them. Recent
            work spans e-commerce personalization, image forensics,
            conversational mental health support, and property listing
            platforms.
          </p>
          <p>
            Outside of AI-driven builds, I&apos;ve shipped smaller focused
            apps — a music player, a car marketplace, a restaurant site —
            that keep my fundamentals in HTML, CSS, and JavaScript sharp.
          </p>
        </div>
      </div>
    </section>
  );
}
