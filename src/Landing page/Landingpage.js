// import React from 'react';
// // Import the styles object from the CSS module file
// import styles from './Landingpage.module.scss';

// // --- Main Landing Page Component ---
// const Landingpage = () => {
//   return (
//     <div>
//       <Navbar />
//       <main>
//         <HeroSection />
//         <FeaturesSection />
//         <HowItWorksSection />
//       </main>
//       <Footer />
//     </div>
//   );
// };

// // --- Child Components using the 'styles' object ---

// const Navbar = () => (
//   <nav className={styles.navbar}>
//     <div className={styles.container}>
//       <h1 className={styles.logo}>Bench<span>Exchange</span></h1>
//       <ul className={styles.navLinks}>
//         <li><a href="#features">Features</a></li>
//         <li><a href="#how-it-works">How It Works</a></li>
//         {/* Combining multiple classes using template literals */}
//         <li><a href="#register" className={`${styles.btn} ${styles.btnNav}`}>Register</a></li>
//         <li><a href="#login" className={`${styles.btn} ${styles.btnNav}`}>Login</a></li>
//       </ul>
//     </div>
//   </nav>
// );

// const HeroSection = () => (
//   <section className={styles.hero}>
//     <div className={styles.container}>
//       <h2>Unlock Your Bench Potential</h2>
//       <p>
//         The intelligent platform to connect available talent with new project opportunities.
//         Turn downtime into a strategic advantage.
//       </p>
//       <div className={styles.heroButtons}>
//         <a href="#find-talent" className={`${styles.btn} ${styles.btnPrimary}`}>Find Talent</a>
//         <a href="#update-profile" className={`${styles.btn} ${styles.btnSecondary}`}>Update My Profile</a>
//       </div>
//     </div>
//   </section>
// );

// const FeaturesSection = () => (
//   <section id="features" className={styles.section}>
//     <div className={styles.container}>
//       <h3 className={styles.sectionTitle}>Why BenchXchange?</h3>
//       <div className={styles.featuresGrid}>
//         <FeatureCard
//           icon="🔍"
//           title="Smart Skill Matching"
//           description="Our algorithm helps you find the perfect skill set for your project in seconds. Filter by technology, experience, and availability."
//         />
//         <FeatureCard
//           icon="📊"
//           title="Real-time Availability"
//           description="Get a live dashboard of who is on the bench, their current utilization, and when they'll be free for the next assignment."
//         />
//         <FeatureCard
//           icon="🚀"
//           title="Career Growth & Upskilling"
//           description="Assign benched employees to internal projects, certifications, and training to boost their skills and morale."
//         />
//       </div>
//     </div>
//   </section>
// );

// const HowItWorksSection = () => (
//   <section id="how-it-works" className={`${styles.section} ${styles.howItWorks}`}>
//     <div className={styles.container}>
//       <h3 className={styles.sectionTitle}>Get Started in 3 Easy Steps</h3>
//       <div className={styles.stepsGrid}>
//         <div className={styles.step}>
//           <div className={styles.stepNumber}>1</div>
//           <h4>Search & Filter</h4>
//           <p>Project managers post requirements or search our talent pool using powerful filters.</p>
//         </div>
//         <div className={styles.step}>
//           <div className={styles.stepNumber}>2</div>
//           <h4>Match & View</h4>
//           <p>The platform provides a shortlist of ideal candidates with detailed profiles and project history.</p>
//         </div>
//         <div className={styles.step}>
//           <div className={styles.stepNumber}>3</div>
//           <h4>Connect & Allocate</h4>
//           <p>Directly connect with the employee and allocate them to the project with a single click.</p>
//         </div>
//       </div>
//     </div>
//   </section>
// );


// const Footer = () => (
//   <footer className={styles.footer}>
//     <div className={styles.container}>
//        <p>&copy; 2025 BenchExchange. All Rights Reserved. | Rajahmundry, AP</p>
//     </div>
//   </footer>
// );

// // --- Reusable Feature Card Component ---
// const FeatureCard = ({ icon, title, description }) => (
//   <div className={styles.featureCard}>
//     <div className={styles.icon}>{icon}</div>
//     <h4>{title}</h4>
//     <p>{description}</p>
//   </div>
// );


// export default Landingpage;




// ----------------------------------
import styles from './Landingpage.module.scss';
import heroVideo from '../assets/large.mp4'
import { Link } from 'react-router-dom';
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import waveJson from '../assets/oceanwaves1.json';
import { Player } from 'lottie-react'; 
import Lottie from 'lottie-react';


const Landingpage = () => {

  useScrollAnimation(); // 👈 activate scroll animations
  return (
    <div>
      <Navbar />
      <main>
        <HeroSection />
        <HowItWorksSection />
        <FeaturesSection />
        <AudienceSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
};

const Navbar = () => (
  <nav className={styles.navbar}>
    <div className={styles.container}>
      <div className={styles.logo}>Bench<span>Xchange</span></div>
      <div className={styles.navActions}>
        <Link to="/login" className={styles.navLink}>Login Company</Link>
        <Link to="/register" className={styles.navLink}>Register Company</Link>
      </div>
    </div>
  </nav>
);

// Updated HeroSection with video
const HeroSection = () => (
  <section className={styles.hero}>
    <div className={styles.container}>
      {/* Left Column: Text Content */}
      <div className={styles.heroContent}>
        <h2 className={styles.heroTitle}>Monetize Your Bench. Fulfill Your Demand.</h2>
        <p className={styles.heroSubtitle}>
          The exclusive B2B platform for verified companies to list available talent (Supply) and discover skilled professionals for projects (Demand).
        </p>
        <div className={styles.heroButtons}>
          <Link to='/login' className={`${styles.btn} ${styles.btnSupply}`}>List Your Talent (Supply)</Link>
          <Link to='/login' className={`${styles.btn} ${styles.btnDemand}`}>Find a Professional (Demand)</Link>
        </div>
      </div>
      
      {/* Right Column: Video */}
      <div className={styles.heroVideo}>
        <video 
          src={heroVideo} 
          autoPlay 
          loop 
          muted 
          playsInline
        >
          Your browser does not support the video tag.
        </video>
      </div>
    </div>
  </section>
);

const HowItWorksSection = () => (
  <section className={`${styles.section} ${styles.howItWorks}`}>
    
    <div className={styles.container} >
      <h3 className={styles.sectionTitle}>How It Works</h3>
      <div className={styles.stepsGrid}>
        <div className={styles.stepCard}>
          <div className={styles.stepIcon}>✅</div>
          <h4>1. Register & Verify</h4>
          <p>Join a trusted network by completing a simple registration and verification process, including business document uploads.</p>
        </div>
        <div className={styles.stepCard}>
          <div className={styles.stepIcon}>📄</div>
          <h4>2. Post Your Needs</h4>
          <p>Create a 'Supply' post for your available talent or a 'Demand' post detailing your project requirements and budget.</p>
        </div>
        <div className={styles.stepCard}>
          <div className={styles.stepIcon}>🔎</div>
          <h4>3. Discover & Match</h4>
          <p>Our AI-powered engine instantly matches you with opportunities. Use powerful filters to find the perfect fit.</p>
        </div>
        <div className={styles.stepCard}>
          <div className={styles.stepIcon}>🤝</div>
          <h4>4. Connect & Collaborate</h4>
          <p>Send interaction requests and negotiate terms through our secure, real-time messaging platform.</p>
        </div>
      </div>
    </div>
  </section>
);


const FeatureCard = ({ icon, title, text }) => (
  <div className={styles.featureCard}>
    <div className={styles.featureIcon}>{icon}</div>
    <div className={styles.featureContent}>
      <h4>{title}</h4>
      <p>{text}</p>
    </div>
  </div>
);


const FeaturesSection = () => (
  <section className={styles.section}>
    <div className={styles.container}>
      <h3 className={styles.sectionTitle}>A Platform Built on Trust and Efficiency</h3>
      <div className={styles.featuresGrid}>
        <FeatureCard icon="🛡️" title="Verified Companies Only" text="Every member is verified via business documents and GST certificates, ensuring a secure and professional ecosystem." />
        <FeatureCard icon="🔄" title="Dual Marketplace" text="Seamlessly switch between supplying your benched talent and fulfilling your own project demands on a single platform." />
        <FeatureCard icon="🧠" title="Intelligent Matching" text="Leverage Atlas Search and AI-powered algorithms to get relevant, auto-matched Supply and Demand posts." />
        <FeatureCard icon="💬" title="Integrated Communication" text="Manage requests, negotiations, and messaging in one place with real-time notifications and file attachments." />
        <FeatureCard icon="💳" title="Flexible Subscriptions" text="Choose a plan that fits your needs. Manage seats and features with secure payments processed by Razorpay." />
        <FeatureCard icon="⚙️" title="Admin Oversight" text="Our platform admins actively monitor content and handle reports to maintain the quality and integrity of the network." />
      </div>
    </div>
  </section>
);

const AudienceSection = () => (
  <section className={`${styles.section} ${styles.audienceSection}`}>
    <div className={styles.container}>
      <h3 className={styles.sectionTitle} style={{color: '#fff'}}>Built for Both Sides of the Bench</h3>
      <div className={styles.audienceGrid}>
        <div className={styles.audienceCard}>
          <h3>For Companies with Bench Talent</h3>
          <p>Turn your idle workforce into a revenue stream. Keep your employees engaged and billable between projects by listing them on our exclusive B2B marketplace.</p>
        </div>
        <div className={styles.audienceCard}>
          <h3>For Companies with Project Needs</h3>
          <p>Access a pool of vetted professionals on-demand. Fill skill gaps for short-term projects and scale your team flexibly without the overhead of long-term hiring.</p>
        </div>
      </div>
    </div>
  </section>
);


const CtaSection = () => (
  <section className={`${styles.section} ${styles.ctaSection}`}>
    <div className={styles.container}>
      <h3 className={styles.sectionTitle}>Ready to Optimize Your Workforce?</h3>
      <Link to="/register" className={styles.ctaButton}>Register Your Company Today</Link>
    </div>
  </section>
);

// const Footer = () => (
//   <footer className={styles.footer}>
//     <div className={styles.container}>
//       <p>&copy; 2025 BenchXchange. All Rights Reserved. | Rajamahendravaram, AP, India</p>
//     </div>
//   </footer>
// );

const Footer = () => {
  return (
    <footer className={styles.footer}>
      {/* Full-width animation */}
      <Lottie
        animationData={waveJson}
        loop={true}
        autoplay={true}
        className={styles.footerAnimation}
      />

      {/* Text overlay */}
      <div className={styles.footerContent}>
        <p>© 2025 BenchXChange. All rights reserved.</p>
        <p>Contact: info@benchxchange.com</p>
      </div>
    </footer>
  );
};


export default Landingpage;














