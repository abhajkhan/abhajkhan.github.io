
import { Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const ContactSection = () => {
  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="container px-6">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold">Get In Touch</h2>
            <p className="text-lg text-dark/60 max-w-2xl mx-auto">
              Have a project in mind or want to collaborate? I'd love to hear from you.
            </p>
          </div>
          
          <div className="glass-effect p-10 rounded-lg text-center space-y-8 animate-fade-up">
            <Mail className="h-16 w-16 mx-auto text-primary" />
            <div className="space-y-4">
              <h3 className="text-2xl font-bold">Let's Work Together</h3>
              <p className="text-lg text-dark/60 max-w-xl mx-auto">
                Feel free to reach out to me for collaborations, opportunities, or just to say hello!
              </p>
            </div>
            <div>
              <Link to="/contact">
                <Button size="lg">Contact Me</Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
