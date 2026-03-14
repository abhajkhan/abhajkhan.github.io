
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const BackLink = () => (
  <Link
    to="/"
    className="inline-flex items-center gap-2 font-mono text-sm text-foreground/70 hover:text-primary transition-colors mb-8 creative-link"
  >
    <ArrowLeft className="w-4 h-4" />
    back home
  </Link>
);

export default BackLink;
