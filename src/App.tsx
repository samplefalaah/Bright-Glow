import React, { useState } from 'react';
import { 
  Scissors, Sparkles, Flower2, Droplets, Gift, 
  Award, Heart, Star, MapPin, Phone, Clock, 
  Menu, X, MessageCircle 
} from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="h-[60px] bg-white border-b border-salon-accent/20 flex items-center justify-between px-5 md:px-10 z-[100] sticky top-0">
      <div className="font-serif text-[24px] font-bold text-salon-accent">Bright Glow</div>
      
      <div className="hidden md:flex gap-[30px] text-[13px] uppercase tracking-[1px] text-salon-muted">
        <a href="#about" className="hover:text-salon-accent transition-colors">About</a>
        <a href="#services" className="hover:text-salon-accent transition-colors">Services</a>
        <a href="#reviews" className="hover:text-salon-accent transition-colors">Reviews</a>
        <a href="#contact" className="hover:text-salon-accent transition-colors">Contact</a>
      </div>

      <button className="md:hidden text-salon-accent" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {isOpen && (
        <div className="absolute top-[60px] left-0 w-full bg-white border-b border-salon-border p-4 flex flex-col gap-4 shadow-lg md:hidden">
          <a href="#about" onClick={() => setIsOpen(false)} className="text-[13px] uppercase tracking-[1px] text-salon-muted hover:text-salon-accent">About</a>
          <a href="#services" onClick={() => setIsOpen(false)} className="text-[13px] uppercase tracking-[1px] text-salon-muted hover:text-salon-accent">Services</a>
          <a href="#reviews" onClick={() => setIsOpen(false)} className="text-[13px] uppercase tracking-[1px] text-salon-muted hover:text-salon-accent">Reviews</a>
          <a href="#contact" onClick={() => setIsOpen(false)} className="text-[13px] uppercase tracking-[1px] text-salon-muted hover:text-salon-accent">Contact</a>
        </div>
      )}
    </nav>
  );
};

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="font-serif text-[18px] mb-[15px] flex items-center gap-[10px] text-salon-accent">
    {children}
    <span className="flex-1 h-[1px] bg-salon-accent/30"></span>
  </h2>
);

const Card = ({ children, id, className = "" }: { children: React.ReactNode, id?: string, className?: string }) => (
  <div id={id} className={`bg-white rounded-[8px] p-[20px] shadow-[0_4px_12px_rgba(0,0,0,0.03)] ${className}`}>
    {children}
  </div>
);

const Hero = () => {
  return (
    <div className="bg-white rounded-[8px] p-[20px] shadow-[0_4px_12px_rgba(0,0,0,0.03)] flex flex-col justify-center text-center border border-salon-accent/20 min-h-[400px] flex-1"
         style={{ background: "linear-gradient(rgba(255,255,255,0.8), rgba(255,255,255,0.8)), url('https://picsum.photos/seed/salonspa/800/1000')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
      <div className="text-[10px] uppercase bg-salon-accent text-white px-[8px] py-[2px] rounded-[20px] self-center mb-[10px] inline-block">Women-Owned</div>
      <h1 className="font-serif text-[38px] leading-[1.1] mb-[15px] text-salon-text">Where Elegance Meets Care</h1>
      <p className="text-[14px] text-salon-muted mb-[25px] leading-[1.6]">
        Experience Kandy's premier beauty destination. We blend modern style with professional expertise in a spotless, welcoming environment.
      </p>
      <a href="tel:0774824288" className="bg-salon-accent text-white px-[24px] py-[12px] rounded-[4px] text-[14px] uppercase tracking-[1px] font-bold inline-block self-center hover:opacity-90 transition-opacity">
        Book Appointment
      </a>
    </div>
  );
};

const About = () => {
  return (
    <Card id="about">
      <SectionTitle>About Us</SectionTitle>
      <img src="https://picsum.photos/seed/salonowner/800/600" alt="Salon Interior" className="w-full h-[160px] object-cover rounded-[6px] mb-[15px]" referrerPolicy="no-referrer" />
      <p className="text-[13px] text-salon-muted mb-[10px] leading-[1.6]">
        Located in the heart of Kandy at William Gopallawa Mawatha, Bright Glow Salon is a proud women-owned sanctuary dedicated to bringing out your natural beauty.
      </p>
      <p className="text-[13px] text-salon-muted leading-[1.6]">
        We believe in providing a premium, relaxing experience where every detail is tailored to your comfort. From our spotlessly clean environment to our expert staff, we ensure that your visit is nothing short of exceptional.
      </p>
    </Card>
  );
};

const Services = () => {
  const services = [
    { icon: <Scissors size={20} />, title: 'Hair Design', desc: 'Styling, treatments & coloring' },
    { icon: <Flower2 size={20} />, title: 'Massage', desc: 'Full body & stress relief' },
    { icon: <Sparkles size={20} />, title: 'Skincare', desc: 'Deep cleansing facials' },
    { icon: <Gift size={20} />, title: 'Grooming', desc: 'Exclusive beauty packages' },
  ];

  return (
    <Card id="services">
      <SectionTitle>Our Services</SectionTitle>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-[12px]">
        {services.map((service, idx) => (
          <div key={idx} className="p-[12px] border border-salon-border rounded-[6px] flex flex-col gap-[5px]">
            <div className="text-salon-accent mb-[2px]">{service.icon}</div>
            <h4 className="text-[14px] font-bold text-salon-text">{service.title}</h4>
            <p className="text-[11px] text-salon-muted leading-[1.4]">{service.desc}</p>
          </div>
        ))}
      </div>
    </Card>
  );
};

const WhyChooseUs = () => {
  const features = [
    { icon: <Sparkles size={20} />, title: 'Spotless', desc: 'Pristine space & hygiene' },
    { icon: <Award size={20} />, title: 'Expert', desc: 'Highly trained professionals' },
    { icon: <Heart size={20} />, title: 'Welcoming', desc: 'Elegant, warm atmosphere' },
  ];

  return (
    <Card>
      <SectionTitle>Why Choose Us</SectionTitle>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-[12px]">
        {features.map((feature, idx) => (
          <div key={idx} className="p-[12px] border border-salon-border rounded-[6px] flex flex-col items-center text-center gap-[5px]">
            <div className="text-salon-accent mb-[2px]">{feature.icon}</div>
            <h4 className="text-[13px] font-bold text-salon-text">{feature.title}</h4>
            <p className="text-[11px] text-salon-muted leading-[1.4]">{feature.desc}</p>
          </div>
        ))}
      </div>
    </Card>
  );
};

const Gallery = () => {
  const images = [
    { label: 'Interior', seed: 'saloninterior' },
    { label: 'Treatment', seed: 'spa' },
    { label: 'Styling', seed: 'hair' },
    { label: 'Massage', seed: 'massage' },
    { label: 'Reception', seed: 'reception' },
    { label: 'Products', seed: 'cosmetics' },
  ];

  return (
    <Card id="gallery">
      <SectionTitle>Gallery</SectionTitle>
      <div className="grid grid-cols-3 gap-[8px]">
        {images.map((img, idx) => (
          <div key={idx} className="aspect-square bg-[#eee] rounded-[4px] flex items-center justify-center text-[10px] text-salon-muted text-center p-[5px] border border-salon-border relative overflow-hidden group">
            <img src={`https://picsum.photos/seed/${img.seed}/400/400`} alt={img.label} className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-100 transition-opacity duration-300" referrerPolicy="no-referrer" />
            <span className="relative z-10 bg-white/90 px-[4px] py-[2px] rounded shadow-sm font-medium">{img.label}</span>
          </div>
        ))}
      </div>
    </Card>
  );
};

const Reviews = () => {
  const reviews = [
    { name: 'Isabelle M.', text: 'Spotless salon! Loved the stylish interior and friendly staff. Amazing massage.' },
    { name: 'Subhashini K.', text: 'Modern and elegant interior. Conveniently located near the railway.' },
    { name: 'Maimiti N.', text: 'The best comfort and quality among several salons I have tried.' },
  ];

  return (
    <Card id="reviews">
      <SectionTitle>What Clients Say</SectionTitle>
      <div className="flex flex-col">
        {reviews.map((review, idx) => (
          <div key={idx} className="border-l-[3px] border-salon-accent pl-[15px] mb-[15px] last:mb-0">
            <p className="text-[12px] italic mb-[5px] text-salon-text leading-[1.5]">"{review.text}"</p>
            <span className="text-[11px] font-bold text-salon-accent">★★★★★ {review.name}</span>
          </div>
        ))}
      </div>
    </Card>
  );
};

const Contact = () => {
  return (
    <Card id="contact">
      <SectionTitle>Contact Us</SectionTitle>
      <div className="flex gap-[10px] mb-[10px] text-[12px] leading-[1.4] text-salon-text items-center">
        <MapPin size={16} className="text-salon-accent shrink-0" />
        <span>33 William Gopallawa Mawatha, Kandy</span>
      </div>
      <div className="flex gap-[10px] mb-[10px] text-[12px] leading-[1.4] text-salon-text items-center">
        <Phone size={16} className="text-salon-accent shrink-0" />
        <a href="tel:0774824288" className="hover:text-salon-accent">077 482 4288</a>
      </div>
      <div className="flex gap-[10px] mb-[15px] text-[12px] leading-[1.4] text-salon-text items-center">
        <Clock size={16} className="text-salon-accent shrink-0" />
        <span>Mon - Sat: 8:00 AM - 7:00 PM</span>
      </div>
      <div className="bg-[#e5e0dc] h-[150px] rounded-[4px] mt-[10px] flex items-center justify-center text-[11px] text-salon-muted overflow-hidden border border-salon-border">
        <iframe 
          src="https://maps.google.com/maps?q=33%20William%20Gopallawa%20Mawatha,%20Kandy%2020000,%20Sri%20Lanka&t=&z=15&ie=UTF8&iwloc=&output=embed" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
          title="Google Maps Location"
        ></iframe>
      </div>
    </Card>
  );
};

const Footer = () => {
  return (
    <footer className="py-[10px] px-[20px] md:px-[40px] bg-white border-t border-salon-border text-[11px] text-salon-muted flex flex-col sm:flex-row justify-between items-center gap-[10px] mt-auto">
      <div>&copy; 2024 Bright Glow Salon. All Rights Reserved.</div>
      <div>Professional Beauty Services in the Heart of Kandy</div>
    </footer>
  );
};

const WhatsAppButton = () => {
  return (
    <a 
      href="https://wa.me/94774824288" 
      target="_blank" 
      rel="noopener noreferrer"
      className="fixed bottom-[30px] right-[30px] bg-[#25D366] text-white w-[50px] h-[50px] rounded-full flex items-center justify-center shadow-[0_4px_12px_rgba(0,0,0,0.2)] text-[24px] z-[1000] hover:scale-110 transition-transform"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={24} />
    </a>
  );
};

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-salon-bg font-sans text-salon-text">
      <Navbar />
      <main className="grid grid-cols-1 lg:grid-cols-[320px_1fr_300px] gap-[20px] p-[20px] flex-1 w-full max-w-[1400px] mx-auto">
        <div className="flex flex-col gap-[20px]">
          <Hero />
          <About />
        </div>
        <div className="flex flex-col gap-[20px]">
          <Services />
          <WhyChooseUs />
          <Gallery />
        </div>
        <div className="flex flex-col gap-[20px]">
          <Reviews />
          <Contact />
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
