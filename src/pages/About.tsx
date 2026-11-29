
import { ArrowUpRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const portraitUrl = "/__l5e/assets-v1/963f964a-739c-4b25-a686-30db644e6e69/abhaj-full-portrait.jpg";

const capabilities = [
  "Web apps that feel easy to use",
  "Backends and APIs that keep things moving",
  "Small details with a little personality",
];

const About = () => (
  <section className="about-page" aria-labelledby="about-title">
    <p className="section-kicker"><Sparkles aria-hidden="true" size={15} /> A little context</p>

    <div className="about-grid">
      <div>
        <h1 className="page-heading" id="about-title">More than <em>the code.</em></h1>
        <p className="page-intro">
          I’m Abhaj Khan, a full-stack developer from Kerala, India. I like making the digital parts of an idea feel clear, thoughtful, and easy to use.
        </p>
        <div className="about-copy">
          <p>
            I enjoy the whole path: understanding a problem, shaping a friendly interface, and wiring up the backend so everything works together. I build across <strong>React, Next.js, Django, and .NET</strong>—choosing the right tools for the job, not the other way around.
          </p>
          <p>
            I’m happiest when the details feel considered and the finished product makes someone’s day a little simpler. Good work starts with curiosity, and usually a cup of chai.
          </p>
        </div>
        <Button asChild variant="outline" className="rounded-full px-5">
          <Link to="/contact">Let’s talk <ArrowUpRight aria-hidden="true" /></Link>
        </Button>
      </div>

      <figure className="about-portrait-wrap">
        <div className="about-portrait-backdrop" aria-hidden="true" />
        <span className="about-doodle" aria-hidden="true">✳</span>
        <img
          className="about-portrait"
          src={portraitUrl}
          alt="Full-body cartoon illustration of Abhaj in a pink patterned shirt"
        />
        <figcaption className="about-note">
          <strong>Abhaj</strong>
          Curious by default. Chai nearby.
        </figcaption>
      </figure>
    </div>

    <div className="about-capabilities">
      <h2 className="capability-heading">What I like to make</h2>
      <div className="capability-list">
        {capabilities.map((capability, index) => (
          <div className="capability-item" key={capability}>
            <span className="capability-number">0{index + 1}</span>
            <span>{capability}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default About;
