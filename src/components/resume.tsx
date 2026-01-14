import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useEffect } from 'react';
import AIAssistant from './ai-assistant';

const Resume: React.FC = () => {
  const controls = useAnimation();
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: false
  });
  
  useEffect(() => {
    if (inView) {
      controls.start('visible');
    }
  }, [controls, inView]);
  
  const skills = [
    { name: "Python", percentage: 95 },
    { name: "C++", percentage: 90 },
    { name: "Java", percentage: 88 },
    { name: "JavaScript/React/Node.js", percentage: 92 },
    { name: "TensorFlow/PyTorch", percentage: 85 },
    { name: "AWS/Azure/Cloud", percentage: 88 },
    { name: "Docker/CI/CD", percentage: 90 },
    { name: "SQL/PostgreSQL/MySQL", percentage: 87 }
  ];
  
  const certifications = [
    { title: "Oracle APEX Developer Certified", issuer: "Oracle", year: "2024" },
    { title: "AWS Cloud Practitioner Essentials", issuer: "Amazon Web Services", year: "2024" },
    { title: "AICTE Internship on AI", issuer: "Microsoft & SAP", year: "2024" },
    { title: "Power BI Data Analyst", issuer: "Microsoft", year: "2024" },
    { title: "Project Delivery & Business Analysis", issuer: "Coursera / Microsoft", year: "2024" }
  ];
  
  const languages = [
    { language: "English", level: 5 },
    { language: "Hindi", level: 5 },
    { language: "Urdu", level: 4 }
  ];
  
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
    <section id="resume" ref={ref} className="py-24 bg-background">
      <div className="container mx-auto px-4 max-w-7xl">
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
              <h2 className="font-mono text-lg font-semibold text-secondary">My Resume</h2>
            </div>
          </div>
          <h3 className="text-4xl md:text-5xl font-bold mb-6">Professional <span className="text-primary bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">Experience</span></h3>
          <p className="max-w-2xl mx-auto text-gray-300 text-lg">A summary of my skills, experience, and education.</p>
        </motion.div>
        
        <div className="flex flex-col lg:flex-row gap-12">
          <motion.div 
            className="w-full lg:w-3/5"
            variants={containerVariants}
            initial="hidden"
            animate={controls}
          >
            <motion.div 
              className="bg-gray-900/50 backdrop-blur-sm p-8 rounded-xl border border-gray-800 h-full space-y-8"
              variants={itemVariants}
            >
              {/* Resume preview */}
              <div className="flex justify-between items-center mb-8">
                <h4 className="text-2xl font-bold">Suhana Kousar</h4>
                <div className="flex gap-3">
                  <motion.a 
                    href="https://linkedin.com/in/suhanakousar" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <i className="fab fa-linkedin"></i>
                    <span>LinkedIn</span>
                  </motion.a>
                  <motion.a 
                    href="https://github.com/suhanakousar" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 px-4 py-2 bg-background border border-gray-700 text-foreground rounded-lg hover:bg-gray-800 transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <i className="fab fa-github"></i>
                    <span>GitHub</span>
                  </motion.a>
                </div>
              </div>
              
              <div className="space-y-10">
                <motion.div variants={itemVariants}>
                  <h5 className="text-lg font-bold text-primary mb-4">Professional Summary</h5>
                  <p className="text-gray-300">Innovative and impact-driven Software Engineer and AI undergraduate with strong foundations in computer science, data systems, and scalable product development. Skilled in Python, C++, Java, and modern frameworks like React and TensorFlow. Passionate about designing high-performance, data-driven systems that enhance user experience at scale. Experienced in full-stack development, real-time communication systems, and cloud automation. Known for writing clean, testable code and collaborating effectively in dynamic environments.</p>
                </motion.div>
                
                <motion.div variants={itemVariants}>
                  <h5 className="text-lg font-bold text-primary mb-4">Work Experience</h5>
                  
                  <div className="space-y-6">
                    <motion.div 
                      className="bg-background p-5 rounded-lg border border-gray-800"
                      whileHover={{ x: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-3">
                        <h6 className="text-lg font-bold">Software Developer Intern</h6>
                        <span className="text-sm text-muted-foreground">Mar 2025 – June 2025</span>
                      </div>
                      <p className="text-primary mb-3 font-medium">Ceeras IT Services (Remote)</p>
                      <p className="text-gray-300 text-sm leading-relaxed">Developed and optimized Linux-based application stacks, improving runtime efficiency by 20%. Built Dockerized microservices and CI/CD pipelines with GitHub Actions. Integrated Prometheus and Grafana for real-time monitoring and system reliability.</p>
                    </motion.div>
                    
                    <motion.div 
                      className="bg-background p-5 rounded-lg border border-gray-800"
                      whileHover={{ x: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-3">
                        <h6 className="text-lg font-bold">Machine Learning Intern</h6>
                        <span className="text-sm text-muted-foreground">Jan 2025 – July 2025</span>
                      </div>
                      <p className="text-primary mb-3 font-medium">Shamgar Software Solutions (AICTE-Approved)</p>
                      <p className="text-gray-300 text-sm leading-relaxed">Automated ML model packaging and deployments using Docker and GitHub Actions for scalable delivery pipelines. Optimized model serving latency through caching and asynchronous APIs, significantly improving request throughput.</p>
                    </motion.div>
                    
                    <motion.div 
                      className="bg-background p-5 rounded-lg border border-gray-800"
                      whileHover={{ x: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-3">
                        <h6 className="text-lg font-bold">AI Intern</h6>
                        <span className="text-sm text-muted-foreground">Dec 2024 – Jan 2025</span>
                      </div>
                      <p className="text-primary mb-3 font-medium">TechSaksham (Microsoft & SAP - AICTE Certified)</p>
                      <p className="text-gray-300 text-sm leading-relaxed">Developed deployable ML services aligned with production-grade standards for scalability and monitoring. Collaborated with mentors to improve AI pipelines and performance testing methodologies.</p>
                    </motion.div>
                  </div>
                </motion.div>
                
                <motion.div variants={itemVariants}>
                  <h5 className="text-lg font-bold text-primary mb-4">Education</h5>
                  
                  <motion.div 
                    className="bg-background p-4 rounded-lg border border-gray-800"
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-2">
                      <h6 className="text-lg font-bold">B.Tech in Artificial Intelligence & Data Science</h6>
                      <span className="text-sm text-muted-foreground">2023 - Present</span>
                    </div>
                    <p className="text-primary mb-2">KL University, Vijayawada</p>
                    <p className="text-gray-300 mb-2">CGPA: 9.9/10</p>
                    <p className="text-sm text-gray-400">Key Courses: Data Structures, Algorithms, Operating Systems, Computer Networks, Cloud Computing, Machine Learning</p>
                  </motion.div>
                </motion.div>
                
                <motion.div variants={itemVariants}>
                  <h5 className="text-lg font-bold text-primary mb-4">Key Achievements</h5>
                  <div className="space-y-3">
                    <p className="text-gray-300 text-sm leading-relaxed">Academic Topper Award (CGPA 9.9/10) — Recognized for consistent academic excellence</p>
                    <p className="text-gray-300 text-sm leading-relaxed">Published Patent: Genetic Algorithm-Based Techno-Economic Optimization of Solar Microgrids (Appl. No. 202541079143)</p>
                    <p className="text-gray-300 text-sm leading-relaxed">Organized 20+ research events and hackathons as Executive Member of KLRC Official</p>
                    <p className="text-gray-300 text-sm leading-relaxed">Selected for AICTE TechSaksham Internship Program (Microsoft & SAP)</p>
                    <p className="text-gray-300 text-sm leading-relaxed">Shortlisted in multiple national-level hackathons for Cloud and DevOps innovation</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
          
          <motion.div 
            className="w-full lg:w-2/5"
            variants={containerVariants}
            initial="hidden"
            animate={controls}
          >
            <div className="grid grid-cols-1 gap-8">
              <motion.div 
                className="bg-gray-900/50 backdrop-blur-sm p-6 rounded-xl border border-gray-800"
                variants={itemVariants}
              >
                <h5 className="text-lg font-bold text-primary mb-6">Technical Skills</h5>
                
                <div className="space-y-5">
                  {skills.map((skill, index) => (
                    <motion.div 
                      key={index}
                      initial={{ width: 0 }}
                      animate={controls}
                      variants={{
                        hidden: { width: 0 },
                        visible: { 
                          width: "100%", 
                          transition: { 
                            duration: 1, 
                            delay: 0.3 + index * 0.1 
                          } 
                        }
                      }}
                    >
                      <div className="flex justify-between mb-1">
                        <span className="font-medium">{skill.name}</span>
                        <span>{skill.percentage}%</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <motion.div 
                          className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full"
                          style={{ width: `${skill.percentage}%` }}
                          initial={{ width: 0 }}
                          animate={{ width: `${skill.percentage}%` }}
                          transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
              
              <motion.div 
                className="bg-gray-900/50 backdrop-blur-sm p-6 rounded-xl border border-gray-800"
                variants={itemVariants}
              >
                <h5 className="text-lg font-bold text-primary mb-6">Certifications</h5>
                
                <div className="space-y-5">
                  {certifications.map((cert, index) => (
                    <motion.div 
                      key={index} 
                      className="flex items-center"
                      whileHover={{ x: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <div className="flex-shrink-0 w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
                        <i className="fas fa-certificate text-primary"></i>
                      </div>
                      <div className="ml-4">
                        <h6 className="font-medium">{cert.title}</h6>
                        <p className="text-sm text-muted-foreground">{cert.issuer}, {cert.year}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
              
              <motion.div 
                className="bg-gray-900/50 backdrop-blur-sm p-6 rounded-xl border border-gray-800"
                variants={itemVariants}
              >
                <h5 className="text-lg font-bold text-primary mb-6">Languages</h5>
                
                <div className="space-y-5">
                  {languages.map((lang, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <span className="font-medium">{lang.language}</span>
                      <div className="flex space-x-1">
                        {[...Array(5)].map((_, i) => (
                          <i 
                            key={i} 
                            className={`fas fa-circle text-xs ${i < lang.level ? 'text-primary' : 'text-muted-foreground'}`}
                          ></i>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
              
              <motion.div 
                className="bg-gray-900/50 backdrop-blur-sm p-6 rounded-xl border border-gray-800"
                variants={itemVariants}
              >
                <AIAssistant />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Resume;
