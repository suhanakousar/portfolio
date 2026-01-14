import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useEffect } from 'react';
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { insertMessageSchema } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

// Extended schema with additional validation
const contactFormSchema = insertMessageSchema.extend({
  email: z.string().email("Please enter a valid email address"),
  name: z.string().min(2, "Name must be at least 2 characters").optional(),
  subject: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters")
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

const Contact: React.FC = () => {
  const controls = useAnimation();
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: false
  });
  const { toast } = useToast();
  
  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: ""
    }
  });
  
  const { mutate, isPending } = useMutation({
    mutationFn: async (data: ContactFormValues) => {
      const res = await apiRequest("POST", "/api/contact", data);
      return res.json();
    },
    onSuccess: () => {
      toast({
        title: "Message sent!",
        description: "Thank you for your message. I'll get back to you soon.",
      });
      form.reset();
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message || "Something went wrong. Please try again.",
        variant: "destructive"
      });
    }
  });
  
  const onSubmit = (data: ContactFormValues) => {
    mutate(data);
  };
  
  useEffect(() => {
    if (inView) {
      controls.start('visible');
    }
  }, [controls, inView]);
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };
  
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };
  
  return (
    <section id="contact" ref={ref} className="py-24 bg-gradient-to-b from-gray-900 to-background relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-20 w-40 h-40 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-10 w-32 h-32 bg-secondary/5 rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={controls}
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
          }}
        >
          <div className="relative mb-6 inline-block">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-lg blur opacity-25"></div>
            <div className="relative bg-background px-4 py-2 rounded-lg">
              <h2 className="font-mono text-lg font-semibold text-secondary">Get In Touch</h2>
            </div>
          </div>
          <h3 className="text-4xl md:text-5xl font-bold mb-6">Let's <span className="text-primary bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">Connect</span></h3>
          <p className="max-w-2xl mx-auto text-gray-300 text-lg">Have a question or want to work together? Feel free to reach out!</p>
        </motion.div>
        
        <div className="max-w-6xl xl:max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
            {/* Contact Form */}
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              animate={controls}
            >
              <motion.div 
                className="bg-gray-900/50 backdrop-blur-sm p-8 lg:p-10 xl:p-12 rounded-2xl border border-gray-800 h-full shadow-xl"
                variants={itemVariants}
              >
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
                    <i className="fas fa-paper-plane text-primary"></i>
                  </div>
                  <h4 className="text-2xl font-bold">Send a Message</h4>
                </div>
                
                <form className="space-y-5" onSubmit={form.handleSubmit(onSubmit)}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label htmlFor="name" className="block text-sm font-medium text-gray-300">Your Name</label>
                      <input 
                        type="text"
                        id="name"
                        className={`w-full px-4 py-3 bg-background/50 border ${form.formState.errors.name ? 'border-destructive' : 'border-gray-700'} rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all text-foreground placeholder:text-gray-500`}
                        placeholder="Enter your name"
                        {...form.register('name')}
                      />
                      {form.formState.errors.name && (
                        <p className="mt-1 text-xs text-destructive flex items-center gap-1">
                          <i className="fas fa-exclamation-circle"></i>
                          {form.formState.errors.name.message}
                        </p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="block text-sm font-medium text-gray-300">
                        Email Address <span className="text-destructive">*</span>
                      </label>
                      <input 
                        type="email"
                        id="email"
                        className={`w-full px-4 py-3 bg-background/50 border ${form.formState.errors.email ? 'border-destructive' : 'border-gray-700'} rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all text-foreground placeholder:text-gray-500`}
                        placeholder="your.email@example.com"
                        {...form.register('email')}
                      />
                      {form.formState.errors.email && (
                        <p className="mt-1 text-xs text-destructive flex items-center gap-1">
                          <i className="fas fa-exclamation-circle"></i>
                          {form.formState.errors.email.message}
                        </p>
                      )}
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-300">Subject</label>
                    <input 
                      type="text"
                      id="subject"
                      className={`w-full px-4 py-3 bg-background/50 border ${form.formState.errors.subject ? 'border-destructive' : 'border-gray-700'} rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all text-foreground placeholder:text-gray-500`}
                      placeholder="What's this about?"
                      {...form.register('subject')}
                    />
                    {form.formState.errors.subject && (
                      <p className="mt-1 text-xs text-destructive flex items-center gap-1">
                        <i className="fas fa-exclamation-circle"></i>
                        {form.formState.errors.subject.message}
                      </p>
                    )}
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="message" className="block text-sm font-medium text-gray-300">
                      Message <span className="text-destructive">*</span>
                    </label>
                    <textarea 
                      id="message"
                      rows={6}
                      className={`w-full px-4 py-3 bg-background/50 border ${form.formState.errors.message ? 'border-destructive' : 'border-gray-700'} rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all text-foreground placeholder:text-gray-500 resize-none`}
                      placeholder="Tell me about your project or inquiry..."
                      {...form.register('message')}
                    ></textarea>
                    {form.formState.errors.message && (
                      <p className="mt-1 text-xs text-destructive flex items-center gap-1">
                        <i className="fas fa-exclamation-circle"></i>
                        {form.formState.errors.message.message}
                      </p>
                    )}
                  </div>
                  
                  <motion.button 
                    type="submit"
                    className="w-full py-3.5 bg-gradient-to-r from-primary to-primary/80 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-primary/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    whileHover={{ scale: isPending ? 1 : 1.02 }}
                    whileTap={{ scale: isPending ? 1 : 0.98 }}
                    disabled={isPending}
                  >
                    {isPending ? (
                      <>
                        <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <i className="fas fa-paper-plane"></i>
                        <span>Send Message</span>
                      </>
                    )}
                  </motion.button>
                </form>
              </motion.div>
            </motion.div>
            
            {/* Contact Information */}
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              animate={controls}
            >
              <motion.div 
                className="bg-gray-900/50 backdrop-blur-sm p-8 lg:p-10 xl:p-12 rounded-2xl border border-gray-800 h-full shadow-xl flex flex-col"
                variants={itemVariants}
              >
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
                    <i className="fas fa-address-card text-primary"></i>
                  </div>
                  <h4 className="text-2xl font-bold">Contact Info</h4>
                </div>
                
                <div className="space-y-6 mb-8 flex-grow">
                  <motion.div 
                    className="flex items-start gap-4 p-4 rounded-lg bg-background/30 hover:bg-background/50 transition-colors"
                    whileHover={{ x: 5, scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="flex-shrink-0 w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                      <i className="fas fa-envelope text-primary text-lg"></i>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h6 className="font-semibold mb-1.5 text-gray-200">Email</h6>
                      <a 
                        href="mailto:suhanakousar2005@gmail.com" 
                        className="text-gray-300 hover:text-primary transition-colors break-all text-sm block"
                      >
                        suhanakousar2005@gmail.com
                      </a>
                    </div>
                  </motion.div>
                  
                  <motion.div 
                    className="flex items-start gap-4 p-4 rounded-lg bg-background/30 hover:bg-background/50 transition-colors"
                    whileHover={{ x: 5, scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="flex-shrink-0 w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                      <i className="fas fa-phone text-primary text-lg"></i>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h6 className="font-semibold mb-1.5 text-gray-200">Phone</h6>
                      <a 
                        href="tel:+918309784063" 
                        className="text-gray-300 hover:text-primary transition-colors text-sm block"
                      >
                        +91 8309784063
                      </a>
                    </div>
                  </motion.div>
                  
                  <motion.div 
                    className="flex items-start gap-4 p-4 rounded-lg bg-background/30 hover:bg-background/50 transition-colors"
                    whileHover={{ x: 5, scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="flex-shrink-0 w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                      <i className="fas fa-map-marker-alt text-primary text-lg"></i>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h6 className="font-semibold mb-1.5 text-gray-200">Location</h6>
                      <p className="text-gray-300 text-sm">Vijayawada, India</p>
                    </div>
                  </motion.div>
                </div>
                
                <div className="pt-6 border-t border-gray-800 mt-auto">
                  <h6 className="font-semibold mb-5 text-gray-200">Connect with me</h6>
                  <div className="flex gap-3">
                    <motion.a 
                      href="https://github.com/suhanakousar" 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 h-12 bg-background/50 hover:bg-primary/20 rounded-lg flex items-center justify-center transition-all border border-gray-700 hover:border-primary/50 group"
                      whileHover={{ y: -3, scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <i className="fab fa-github text-primary text-xl group-hover:scale-110 transition-transform"></i>
                    </motion.a>
                    <motion.a 
                      href="https://linkedin.com/in/suhanakousar" 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 h-12 bg-background/50 hover:bg-primary/20 rounded-lg flex items-center justify-center transition-all border border-gray-700 hover:border-primary/50 group"
                      whileHover={{ y: -3, scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <i className="fab fa-linkedin-in text-primary text-xl group-hover:scale-110 transition-transform"></i>
                    </motion.a>
                    <motion.a 
                      href="mailto:suhanakousar2005@gmail.com" 
                      className="flex-1 h-12 bg-background/50 hover:bg-primary/20 rounded-lg flex items-center justify-center transition-all border border-gray-700 hover:border-primary/50 group"
                      whileHover={{ y: -3, scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <i className="fas fa-envelope text-primary text-xl group-hover:scale-110 transition-transform"></i>
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
