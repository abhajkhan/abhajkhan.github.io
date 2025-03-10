
import { useState } from 'react';
import { Github, Linkedin, Mail, Phone, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      toast.success('Message sent successfully!');
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container px-6">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="space-y-4">
            <h1 className="text-3xl md:text-4xl font-bold">Get In Touch</h1>
            <p className="text-lg text-dark/70">
              Feel free to reach out to me for collaborations, opportunities, or just to say hello!
            </p>
          </div>

          <div className="grid md:grid-cols-5 gap-12">
            <div className="md:col-span-2 space-y-8">
              <div className="space-y-6">
                <h2 className="text-xl font-bold">Contact Information</h2>
                
                <div className="space-y-4">
                  <a href="tel:+919400415396" className="flex items-center gap-3 text-dark/70 hover:text-primary transition-colors">
                    <Phone className="h-5 w-5 text-primary" />
                    <span>+91 94004 15396</span>
                  </a>
                  
                  <a href="mailto:abhajkhan@outlook.in" className="flex items-center gap-3 text-dark/70 hover:text-primary transition-colors">
                    <Mail className="h-5 w-5 text-primary" />
                    <span>abhajkhan@outlook.in</span>
                  </a>
                </div>
              </div>
              
              <div className="space-y-6">
                <h2 className="text-xl font-bold">Find me on</h2>
                
                <div className="space-y-4">
                  <a 
                    href="https://github.com/abhajkhan"
                    target="_blank"
                    rel="noopener noreferrer" 
                    className="flex items-center gap-3 text-dark/70 hover:text-primary transition-colors"
                  >
                    <Github className="h-5 w-5 text-primary" />
                    <span>github.com/abhajkhan</span>
                  </a>
                  
                  <a 
                    href="https://linkedin.com/in/abhajkhan"
                    target="_blank"
                    rel="noopener noreferrer" 
                    className="flex items-center gap-3 text-dark/70 hover:text-primary transition-colors"
                  >
                    <Linkedin className="h-5 w-5 text-primary" />
                    <span>linkedin.com/in/abhajkhan</span>
                  </a>
                </div>
              </div>
            </div>
            
            <div className="md:col-span-3">
              <form onSubmit={handleSubmit} className="glass-effect p-8 rounded-lg space-y-6 animate-fade-up">
                <h2 className="text-xl font-bold mb-6">Send a Message</h2>
                
                <div className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-dark/70 mb-1">Name</label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-dark/70 mb-1">Email</label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-dark/70 mb-1">Subject</label>
                    <Input
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-dark/70 mb-1">Message</label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      className="w-full min-h-32"
                    />
                  </div>
                </div>
                
                <Button type="submit" disabled={isSubmitting} className="w-full">
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                  <Send className="ml-2 h-4 w-4" />
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
