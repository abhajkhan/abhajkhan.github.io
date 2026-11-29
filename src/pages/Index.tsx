
import { ArrowDownRight, ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const portraitUrl = "/__l5e/assets-v1/a63a2778-f1bc-4cb2-b96a-0ba193b1ae5b/abhaj-closeup.jpg";

const Index = () => (
  <section className="home-page" aria-labelledby="home-title">
    <div className="home-copy">
      <p className="home-kicker">
        <Sparkles aria-hidden="true" className="home-kicker-icon" />
        A developer with a curious streak
      </p>

      <h1 className="home-title" id="home-title">
        <span className="name-gradient">Abhaj Khan</span>
        <span className="home-title-line">Full-stack developer<br />with a soft spot for details.</span>
      </h1>

      <p className="home-description">
        I turn good ideas into thoughtful websites, useful tools, and digital experiences that feel a little more human.
      </p>

      <div className="home-actions">
        <Button asChild size="lg" className="button-primary">
          <Link to="/projects">See what I make <ArrowDownRight aria-hidden="true" /></Link>
        </Button>
        <Link className="home-about-link" to="/about">
          A little about me <ArrowRight aria-hidden="true" size={15} />
        </Link>
      </div>

      <div className="home-socials" aria-label="Social profiles">
        <span>Elsewhere:</span>
        <a href="https://github.com/abhajkhan" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href="https://linkedin.com/in/abhajkhan" target="_blank" rel="noopener noreferrer">LinkedIn</a>
      </div>
    </div>

    <figure className="portrait-stage">
      <div className="portrait-backdrop" aria-hidden="true" />
      <Sparkles aria-hidden="true" className="portrait-sparkle portrait-sparkle-one" />
      <Sparkles aria-hidden="true" className="portrait-sparkle portrait-sparkle-two" />
      <img
        className="home-portrait"
        src={portraitUrl}
        alt="Cartoon portrait of Abhaj wearing glasses and a pink patterned shirt"
      />
      <div className="portrait-sticker" aria-hidden="true">
        <Sparkles />
        <span>code<br />chai<br />repeat</span>
      </div>
      <figcaption className="portrait-caption">the friendly face behind the code</figcaption>
    </figure>
  </section>
);

export default Index;
