import { shopsenseGallery } from "@/lib/projectImages";

const aiProjects = [
  {
    title: "Image Forgery Detection",
    desc: "A web app that analyzes uploaded images with deep learning to flag signs of digital tampering.",
    stack: "Deep Learning · Python model · React frontend",
  },
  {
    title: "Mental Health Support Chatbot",
    desc: "An NLP-powered conversational assistant designed to offer supportive, empathetic responses for mental wellbeing.",
    stack: "NLP · Machine Learning · Node backend",
  },
];

const webProjects = [
  {
    title: "Real Estate Web App",
    desc: "A property listing platform for browsing homes, with search, filters, and detailed listing pages for buyers and renters.",
    stack: "React · Next JS · Node JS · MongoDB",
    fullWidth: false,
  },
  {
    title: "Music Player App",
    desc: "A clean, responsive web music player for browsing and playing tracks.",
    stack: "HTML · CSS · JavaScript",
  },
  {
    title: "Cars Shopping Website",
    desc: "A car marketplace concept with listings, filtering, and product pages.",
    stack: "HTML · CSS · JavaScript",
  },
  {
    title: "Restaurant Website",
    desc: "A menu-driven restaurant site built around clear navigation and a polished front-of-house feel.",
    stack: "HTML · CSS · JavaScript",
    fullWidth: true,
  },
];

export default function Projects() {
  return (
    <section id="projects">
      <div className="wrap">
        <div className="sec-head">
          <span className="sec-num">04</span>
          <h2 className="sec-title">Projects</h2>
          <div className="sec-line"></div>
        </div>

        <div className="proj-sub">AI-integrated</div>
        <div className="proj-grid">
          <div className="proj-card ai featured" style={{ gridColumn: "1 / -1" }}>
            <div className="proj-top">
              <h3>Smart E-Commerce Webapp</h3>
              <span className="badge ai">AI</span>
            </div>
            <p>
              A full e-commerce platform (ShopSense) with AI-driven product
              features layered into browsing, trade-ins, and pricing —
              including AI visual search, a condition-based trade-in
              estimator, and an admin dashboard that suggests dynamic price
              changes from live demand data.
            </p>
            <div className="proj-gallery">
              {shopsenseGallery.map((img) => (
                <img key={img.alt} src={img.src} alt={img.alt} />
              ))}
            </div>
            <div className="import-line">
              <span>stack:</span> React · Node · Express · MongoDB
            </div>
          </div>

          {aiProjects.map((p) => (
            <div className="proj-card ai" key={p.title}>
              <div className="proj-top">
                <h3>{p.title}</h3>
                <span className="badge ai">AI</span>
              </div>
              <p>{p.desc}</p>
              <div className="import-line">
                <span>stack:</span> {p.stack}
              </div>
            </div>
          ))}
        </div>

        <div className="proj-sub">Web projects</div>
        <div className="proj-grid">
          {webProjects.map((p) => (
            <div
              className="proj-card"
              key={p.title}
              style={p.fullWidth ? { gridColumn: "1 / -1" } : undefined}
            >
              <div className="proj-top">
                <h3>{p.title}</h3>
                <span className="badge web">Web</span>
              </div>
              <p>{p.desc}</p>
              <div className="import-line">
                <span>stack:</span> {p.stack}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
