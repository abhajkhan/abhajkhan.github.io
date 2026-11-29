import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const NotFound = () => (
  <section className="not-found-page" aria-labelledby="not-found-title">
    <h1 className="not-found-code" id="not-found-title">404</h1>
    <p>That page wandered off for a chai break.</p>
    <Button asChild className="button-primary">
      <Link to="/"><ArrowLeft aria-hidden="true" /> Back home</Link>
    </Button>
  </section>
);

export default NotFound;
