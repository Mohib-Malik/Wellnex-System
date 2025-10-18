import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Heart, Brain, Dumbbell, Users, Sparkles, TrendingUp, Shield, Smartphone, Activity, Calendar, CheckCircle2, Mail, Globe } from "lucide-react";
import heroImage from "@/assets/hero-wellness.jpg";
import logoImage from "@/assets/wellnex-logo.png";
import soulwhispersImage from "@/assets/soulwhispers-app.jpg";
import gymkeyImage from "@/assets/gymkey-app.jpg";
import Navbar from "@/components/Navbar";
import WaitlistForm from "@/components/WaitlistForm";
import ContactForm from "@/components/ContactForm";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const Index = () => {
  const aboutSection = useScrollAnimation();
  const appsSection = useScrollAnimation();
  const whySection = useScrollAnimation();
  const comingSoonSection = useScrollAnimation();
  const testimonialsSection = useScrollAnimation();
  const waitlistSection = useScrollAnimation();
  const contactSection = useScrollAnimation();

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url(${heroImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-background/95 via-background/90 to-background/95" />
        </div>
        
        <div className="container relative z-10 px-4 py-20 mx-auto text-center">
          <div className="flex justify-center mb-8 animate-fade-in">
            <img src={logoImage} alt="Wellnex Systems" className="h-20 md:h-24 animate-float" />
          </div>
          
          <h1 className="text-5xl md:text-7xl font-heading font-extrabold mb-6 animate-fade-in-up animate-pulse-glow bg-clip-text text-transparent" style={{ backgroundImage: 'var(--gradient-primary)' }}>
            Wellnex Systems
          </h1>
          
          <p className="text-3xl md:text-4xl font-heading font-bold mb-4 text-primary animate-fade-in-up animate-bounce-slow" style={{ animationDelay: '0.2s' }}>
            Wellness, Reimagined for the Next Generation
          </p>
          
          <p className="text-xl md:text-2xl font-medium text-muted-foreground mb-12 max-w-3xl mx-auto animate-fade-in-up animate-pulse" style={{ animationDelay: '0.4s' }}>
            A unified digital ecosystem empowering individuals, gyms, and wellness providers through cutting-edge HealthTech and fitness innovation.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <Button size="lg" className="text-lg px-8 py-6 animate-glow">
              <Sparkles className="mr-2" />
              Join the Movement
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-primary text-primary hover:bg-primary hover:text-primary-foreground">
              <Activity className="mr-2" />
              Explore Our Apps
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-muted/30 scroll-mt-20">
        <div className="container px-4 mx-auto">
          <div 
            ref={aboutSection.ref}
            className={`max-w-4xl mx-auto text-center transition-all duration-1000 ${
              aboutSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <Badge className="mb-4 text-base px-4 py-2 font-semibold animate-bounce-slow">About Wellnex</Badge>
            <h2 className="text-4xl md:text-5xl font-heading font-extrabold mb-6 animate-pulse-glow">
              Where Wellness Meets What&apos;s Next
            </h2>
            <p className="text-lg md:text-xl font-medium text-muted-foreground mb-6 leading-relaxed animate-pulse">
              At Wellnex Systems, we believe the future of health and fitness lies in intelligent, integrated, and deeply human-centered technology. Born from the fusion of &quot;Wellness&quot; and &quot;Next,&quot; our platform is designed to elevate how people connect with their bodies, minds, and communities—anytime, anywhere.
            </p>
            <p className="text-2xl md:text-3xl font-heading font-bold text-primary animate-pulse animate-glow">
              We&apos;re not just building apps. We&apos;re building a movement.
            </p>
          </div>
        </div>
      </section>

      {/* Apps Section */}
      <section id="apps" className="py-20 scroll-mt-20">
        <div className="container px-4 mx-auto">
          <div 
            ref={appsSection.ref}
            className={`text-center mb-16 transition-all duration-1000 ${
              appsSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <Badge className="mb-4 text-base px-4 py-2 font-semibold animate-bounce-slow">Our Flagship Apps</Badge>
            <h2 className="text-4xl md:text-5xl font-heading font-extrabold animate-pulse-glow">Empowering Your Wellness Journey</h2>
          </div>

          {/* SoulWhispers */}
          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <div className="order-2 md:order-1">
              <img 
                src={soulwhispersImage} 
                alt="SoulWhispers App" 
                className="rounded-2xl shadow-2xl w-full hover:scale-105 transition-transform duration-500"
                style={{ boxShadow: 'var(--shadow-card)' }}
              />
            </div>
            <div className="order-1 md:order-2">
              <div className="flex items-center gap-3 mb-4">
                <Brain className="w-10 h-10 text-primary animate-pulse" />
                <h3 className="text-3xl md:text-4xl font-heading font-extrabold animate-bounce-slow">SoulWhispers</h3>
              </div>
              <p className="text-xl font-bold text-primary mb-4 animate-pulse-glow">Your Pocket-Sized Wellness Companion</p>
              <p className="text-lg font-medium text-muted-foreground mb-6 leading-relaxed animate-pulse">
                SoulWhispers is a mindfulness and emotional wellness app designed to help users reconnect with their inner calm. Through guided meditations, reflective journaling, and AI-powered mood tracking, SoulWhispers nurtures mental clarity and emotional resilience in a fast-paced world.
              </p>
              <div className="space-y-3 mb-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-secondary mt-1 flex-shrink-0" />
                  <p className="text-muted-foreground font-medium">Telehealth and diagnostics</p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-secondary mt-1 flex-shrink-0" />
                  <p className="text-muted-foreground font-medium">Mood journaling with AI insights</p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-secondary mt-1 flex-shrink-0" />
                  <p className="text-muted-foreground font-medium">Personalized providers</p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-secondary mt-1 flex-shrink-0" />
                  <p className="text-muted-foreground font-medium">Seamless booking & check-in for consultation sessions</p>
                </div>
              </div>
              <Button size="lg" className="animate-glow">
                <Smartphone className="mr-2" />
                Download SoulWhispers
              </Button>
            </div>
          </div>

          {/* GymKey */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Dumbbell className="w-10 h-10 text-accent animate-pulse" />
                <h3 className="text-3xl md:text-4xl font-heading font-extrabold animate-bounce-slow">GymKey</h3>
              </div>
              <p className="text-xl font-bold text-accent mb-4 animate-pulse-glow">Smart Access to Fitness, Anytime</p>
              <p className="text-lg font-medium text-muted-foreground mb-6 leading-relaxed animate-pulse">
                GymKey is your digital passport to fitness freedom. Whether you&apos;re a gym owner or a fitness enthusiast, GymKey connects users with partner gyms, tracks workouts, and simplifies access—all from a single app.
              </p>
              <div className="space-y-3 mb-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-secondary mt-1 flex-shrink-0" />
                  <p className="text-muted-foreground font-medium">Seamless check-in at partner gyms</p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-secondary mt-1 flex-shrink-0" />
                  <p className="text-muted-foreground font-medium">Workout tracking and performance analytics</p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-secondary mt-1 flex-shrink-0" />
                  <p className="text-muted-foreground font-medium">Membership management for gym owners</p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-secondary mt-1 flex-shrink-0" />
                  <p className="text-muted-foreground font-medium">Real-time class schedules and bookings</p>
                </div>
              </div>
              <Button size="lg" className="bg-accent hover:bg-accent/90 animate-glow">
                <Smartphone className="mr-2" />
                Explore GymKey
              </Button>
            </div>
            <div>
              <img 
                src={gymkeyImage} 
                alt="GymKey App" 
                className="rounded-2xl shadow-2xl w-full hover:scale-105 transition-transform duration-500"
                style={{ boxShadow: 'var(--shadow-card)' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Wellnex Section */}
      <section id="why-wellnex" className="py-20 bg-muted/30 scroll-mt-20">
        <div className="container px-4 mx-auto">
          <div 
            ref={whySection.ref}
            className={`text-center mb-16 transition-all duration-1000 ${
              whySection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <Badge className="mb-4 text-base px-4 py-2 font-semibold animate-bounce-slow">Why Wellnex?</Badge>
            <h2 className="text-4xl md:text-5xl font-heading font-extrabold animate-pulse-glow">The Future of Wellness</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="hover:scale-105 transition-all duration-500 hover:shadow-2xl animate-float" style={{ boxShadow: 'var(--shadow-card)' }}>
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-primary animate-pulse" />
                </div>
                <h3 className="text-xl font-heading font-bold mb-3 animate-pulse-glow">Integrated Wellness</h3>
                <p className="text-muted-foreground font-medium animate-pulse">Physical, mental, and emotional health in one ecosystem</p>
              </CardContent>
            </Card>

            <Card className="hover:scale-105 transition-all duration-500 hover:shadow-2xl animate-float" style={{ boxShadow: 'var(--shadow-card)', animationDelay: '0.5s' }}>
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="w-8 h-8 text-secondary animate-pulse" />
                </div>
                <h3 className="text-xl font-heading font-bold mb-3 animate-pulse-glow">AI-Driven Personalization</h3>
                <p className="text-muted-foreground font-medium animate-pulse">Smart recommendations tailored to your goals</p>
              </CardContent>
            </Card>

            <Card className="hover:scale-105 transition-all duration-500 hover:shadow-2xl animate-float" style={{ boxShadow: 'var(--shadow-card)', animationDelay: '1s' }}>
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-8 h-8 text-accent animate-pulse" />
                </div>
                <h3 className="text-xl font-heading font-bold mb-3 animate-pulse-glow">Scalable for Providers</h3>
                <p className="text-muted-foreground font-medium animate-pulse">From boutique studios to national gym chains</p>
              </CardContent>
            </Card>

            <Card className="hover:scale-105 transition-all duration-500 hover:shadow-2xl animate-float" style={{ boxShadow: 'var(--shadow-card)', animationDelay: '1.5s' }}>
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-primary animate-pulse" />
                </div>
                <h3 className="text-xl font-heading font-bold mb-3 animate-pulse-glow">Built for the Future</h3>
                <p className="text-muted-foreground font-medium animate-pulse">Cloud-native, mobile-first, and privacy-conscious</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Coming Soon Section */}
      <section id="coming-soon" className="py-20 scroll-mt-20">
        <div className="container px-4 mx-auto">
          <div 
            ref={comingSoonSection.ref}
            className={`max-w-4xl mx-auto text-center transition-all duration-1000 ${
              comingSoonSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <Badge className="mb-4 text-base px-4 py-2 font-semibold animate-bounce-slow">What&apos;s Coming Next</Badge>
            <h2 className="text-4xl md:text-5xl font-heading font-extrabold mb-6 animate-pulse-glow">
              The Unified Wellnex Platform
            </h2>
            <p className="text-lg md:text-xl font-medium text-muted-foreground mb-8 leading-relaxed animate-pulse">
              We&apos;re building a unified Wellnex Platform that brings together fitness, nutrition, mental health, and diagnostics into a single intelligent dashboard. Whether you&apos;re a user, trainer, or clinic—Wellnex will be your digital wellness command center.
            </p>

            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <Card className="hover:scale-105 transition-all duration-500 animate-float" style={{ boxShadow: 'var(--shadow-card)' }}>
                <CardContent className="p-6 text-center">
                  <Activity className="w-10 h-10 text-primary mx-auto mb-3 animate-pulse" />
                  <p className="font-bold animate-bounce-slow">Wearable Integration</p>
                </CardContent>
              </Card>
              <Card className="hover:scale-105 transition-all duration-500 animate-float" style={{ boxShadow: 'var(--shadow-card)', animationDelay: '0.5s' }}>
                <CardContent className="p-6 text-center">
                  <Calendar className="w-10 h-10 text-secondary mx-auto mb-3 animate-pulse" />
                  <p className="font-bold animate-bounce-slow">Nutrition & Meal Planning</p>
                </CardContent>
              </Card>
              <Card className="hover:scale-105 transition-all duration-500 animate-float" style={{ boxShadow: 'var(--shadow-card)', animationDelay: '1s' }}>
                <CardContent className="p-6 text-center">
                  <Users className="w-10 h-10 text-accent mx-auto mb-3 animate-pulse" />
                  <p className="font-bold animate-bounce-slow">Corporate Wellness Dashboards</p>
                </CardContent>
              </Card>
            </div>

            <Button size="lg" className="text-lg px-8 py-6 animate-glow">
              <Sparkles className="mr-2" />
              Get Early Access
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-muted/30">
        <div className="container px-4 mx-auto">
          <div 
            ref={testimonialsSection.ref}
            className={`text-center mb-16 transition-all duration-1000 ${
              testimonialsSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <Badge className="mb-4 text-base px-4 py-2 font-semibold animate-bounce-slow">Testimonials</Badge>
            <h2 className="text-4xl md:text-5xl font-heading font-extrabold animate-pulse-glow">What People Are Saying</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <Card className="hover:scale-105 transition-all duration-500 hover:shadow-2xl" style={{ boxShadow: 'var(--shadow-card)' }}>
              <CardContent className="p-8">
                <p className="text-lg mb-6 italic font-medium text-muted-foreground">
                  "SoulWhispers helped me find calm in chaos. It's like therapy in my pocket."
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <Heart className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-bold">Ayesha R.</p>
                    <p className="text-sm font-medium text-muted-foreground">Karachi</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:scale-105 transition-all duration-500 hover:shadow-2xl" style={{ boxShadow: 'var(--shadow-card)' }}>
              <CardContent className="p-8">
                <p className="text-lg mb-6 italic font-medium text-muted-foreground">
                  "GymKey has transformed how I manage my gym. My members love the convenience."
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                    <Dumbbell className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <p className="font-bold">Imran M.</p>
                    <p className="text-sm font-medium text-muted-foreground">Gym Owner, Lahore</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Waitlist Section */}
      <section id="waitlist" className="py-20 scroll-mt-20">
        <div className="container px-4 mx-auto">
          <div 
            ref={waitlistSection.ref}
            className={`transition-all duration-1000 ${
              waitlistSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="text-center mb-12">
              <Badge className="mb-4 text-base px-4 py-2 font-semibold animate-bounce-slow">Exclusive Access</Badge>
              <h2 className="text-4xl md:text-5xl font-heading font-extrabold mb-4 animate-pulse-glow">
                Join the Movement
              </h2>
              <p className="text-xl font-medium text-muted-foreground animate-pulse">
                Be the first to experience the future of wellness
              </p>
            </div>
            <WaitlistForm />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-muted/30 scroll-mt-20">
        <div className="container px-4 mx-auto">
          <div 
            ref={contactSection.ref}
            className={`transition-all duration-1000 ${
              contactSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="text-center mb-12">
              <Badge className="mb-4 text-base px-4 py-2 font-semibold animate-bounce-slow">Contact Us</Badge>
              <h2 className="text-4xl md:text-5xl font-heading font-extrabold mb-4 animate-pulse-glow">
                Let&apos;s Connect
              </h2>
              <p className="text-xl font-medium text-muted-foreground animate-pulse">
                We&apos;re here to answer your questions
              </p>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t py-12">
        <div className="container px-4 mx-auto">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <img src={logoImage} alt="Wellnex Systems" className="h-12" />
            </div>
            <p className="text-xl font-heading font-bold mb-4 text-primary animate-pulse-glow">
              Empowering Wellness Through Technology
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center text-muted-foreground mb-6">
              <a href="mailto:info@wellnexsystems.com" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Mail className="w-5 h-5" />
                info@wellnexsystems.com
              </a>
              <a href="https://www.wellnexsystems.com" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Globe className="w-5 h-5" />
                www.wellnexsystems.com
              </a>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2025 Wellnex Systems. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
