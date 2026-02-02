import React, { useState, useEffect } from 'react';
import { cn } from './utils/cn';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <nav className={cn(
      'fixed top-0 left-0 right-0 z-50 transition-all duration-700',
      scrolled ? 'bg-black/95 backdrop-blur-md py-4' : 'bg-transparent py-6'
    )}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div 
          className="text-2xl font-serif tracking-widest text-amber-400 cursor-pointer transition-transform duration-300 hover:scale-105"
          onClick={() => scrollToSection('home')}
        >
          ELEGANCE
        </div>
        
        <div className="hidden md:flex items-center space-x-10">
          {['home', 'about', 'menu', 'events', 'gallery', 'reservations'].map((item) => (
            <button
              key={item}
              onClick={() => scrollToSection(item)}
              className="text-white/80 hover:text-amber-400 transition-colors duration-300 text-sm tracking-widest uppercase"
            >
              {item}
            </button>
          ))}
        </div>

        <button 
          className="md:hidden text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {mobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-black/98 backdrop-blur-md absolute top-full left-0 right-0 py-8 px-6 animate-fadeIn">
          <div className="flex flex-col space-y-6">
            {['home', 'about', 'menu', 'events', 'gallery', 'reservations'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className="text-white/80 hover:text-amber-400 transition-colors duration-300 text-sm tracking-widest uppercase text-left"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=80')] bg-cover bg-center" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80" />
      
      <div className="relative z-10 text-center px-6 max-w-4xl animate-fadeInUp">
        <p className="text-amber-400 tracking-[0.5em] text-sm mb-6 uppercase">Experience Luxury</p>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white mb-8 leading-tight">
          Elegance <br /><span className="text-amber-400">Dining</span>
        </h1>
        <p className="text-white/70 text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
          Where culinary artistry meets refined ambiance. Every dish is a masterpiece, every moment a celebration.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={() => document.getElementById('reservations')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-10 py-4 bg-amber-400 text-black font-semibold tracking-widest uppercase text-sm hover:bg-amber-300 transition-all duration-300 hover:scale-105"
          >
            Reserve Table
          </button>
          <button 
            onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-10 py-4 border-2 border-white text-white font-semibold tracking-widest uppercase text-sm hover:bg-white hover:text-black transition-all duration-300 hover:scale-105"
          >
            View Menu
          </button>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative animate-fadeInLeft">
            <div className="absolute -top-4 -left-4 w-full h-full border border-amber-400/30" />
            <img 
              src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80" 
              alt="Chef preparing dish"
              className="w-full h-[500px] object-cover relative z-10"
            />
          </div>
          
          <div className="animate-fadeInRight">
            <p className="text-amber-400 tracking-[0.3em] text-sm mb-4 uppercase">Our Story</p>
            <h2 className="text-4xl md:text-5xl font-serif text-white mb-8 leading-tight">
              A Legacy of <span className="text-amber-400">Culinary Excellence</span>
            </h2>
            <p className="text-white/60 text-lg leading-relaxed mb-6">
              Established in 1995, Elegance has been the epitome of fine dining, offering an unparalleled culinary experience that combines traditional techniques with modern innovation.
            </p>
            <p className="text-white/60 text-lg leading-relaxed mb-10">
              Led by Executive Chef Michael Chen, our kitchen is dedicated to sourcing the finest ingredients and creating dishes that delight the senses.
            </p>
            <div className="grid grid-cols-3 gap-8">
              <div className="text-center">
                <p className="text-4xl font-serif text-amber-400 mb-2">28+</p>
                <p className="text-white/50 text-sm uppercase tracking-wider">Years</p>
              </div>
              <div className="text-center">
                <p className="text-4xl font-serif text-amber-400 mb-2">2</p>
                <p className="text-white/50 text-sm uppercase tracking-wider">Michelin</p>
              </div>
              <div className="text-center">
                <p className="text-4xl font-serif text-amber-400 mb-2">45K+</p>
                <p className="text-white/50 text-sm uppercase tracking-wider">Guests</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('signature');

  const menuItems = {
    signature: [
      { name: "Lobster Thermidor", description: "Fresh Maine lobster with brandy cream sauce, Gruyère cheese", price: "$98" },
      { name: "Wagyu Ribeye", description: "A5 Japanese Wagyu, truffle butter, roasted bone marrow", price: "$150" },
      { name: "Seared Scallops", description: "Hokkaido scallops, cauliflower purée, crispy pancetta", price: "$72" },
    ],
    appetizers: [
      { name: "Truffle Burrata", description: "Fresh burrata, black truffle, aged balsamic, heirloom tomatoes", price: "$38" },
      { name: "Caviar Service", description: "Osetra caviar, blinis, crème fraîche, chives", price: "$120" },
      { name: "Foie Gras", description: "Seared foie gras, fig compote, brioche, Sauternes reduction", price: "$58" },
    ],
    desserts: [
      { name: "Chocolate Soufflé", description: "Valrhona dark chocolate, vanilla ice cream, berry coulis", price: "$28" },
      { name: "Crème Brûlée", description: "Madagascar vanilla, caramelized sugar, fresh berries", price: "$22" },
      { name: "Tiramisu", description: "Espresso-soaked ladyfingers, mascarpone, cocoa", price: "$26" },
    ]
  };

  return (
    <section id="menu" className="py-24 bg-gradient-to-b from-zinc-900 to-black">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16 animate-fadeInUp">
          <p className="text-amber-400 tracking-[0.3em] text-sm mb-4 uppercase">Culinary Art</p>
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">Our Menu</h2>
          <p className="text-white/50 max-w-2xl mx-auto">
            Discover our carefully curated selection of dishes, crafted with passion and the finest ingredients.
          </p>
        </div>

        <div className="flex justify-center mb-12 animate-fadeInUp">
          <div className="inline-flex bg-black/50 p-1 rounded-none">
            {Object.keys(menuItems).map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "px-8 py-3 text-sm tracking-widest uppercase transition-all duration-300",
                  activeCategory === category 
                    ? "bg-amber-400 text-black" 
                    : "text-white/60 hover:text-white"
                )}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-8 animate-fadeIn">
          {menuItems[activeCategory as keyof typeof menuItems].map((item, index) => (
            <div 
              key={index} 
              className="group flex items-center justify-between py-6 border-b border-white/10 hover:border-amber-400/50 transition-all duration-500"
            >
              <div className="flex-1 pr-8">
                <h3 className="text-xl font-serif text-white group-hover:text-amber-400 transition-colors duration-300 mb-2">
                  {item.name}
                </h3>
                <p className="text-white/50 text-sm">{item.description}</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="hidden md:block w-32 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:via-amber-400/50 transition-all duration-300" />
                <span className="text-amber-400 font-serif text-xl">{item.price}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Events = () => {
  const [selectedEvent, setSelectedEvent] = useState<string | null>(null);

  const eventServices = [
    {
      id: 'catering',
      title: 'Personal Catering',
      description: 'Experience our Michelin-starred cuisine in the comfort of your home.',
      features: ['Custom menu creation', 'Professional chef team', 'Full service staff', 'Premium ingredients'],
      image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80'
    },
    {
      id: 'planning',
      title: 'Event Planning',
      description: 'Complete event management from concept to execution.',
      features: ['Venue selection', 'Theme development', 'Timeline management', 'Vendor coordination'],
      image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=80'
    },
    {
      id: 'wedding',
      title: 'Wedding Receptions',
      description: 'Create unforgettable memories on your special day.',
      features: ['Bespoke menus', 'Champagne toast', 'Wedding cake design', 'Intimate or grand'],
      image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=80'
    },
    {
      id: 'corporate',
      title: 'Corporate Events',
      description: 'Elevate your business gatherings with refined dining.',
      features: ['Networking events', 'Holiday parties', 'Board meetings', 'Client entertainment'],
      image: 'https://images.unsplash.com/photo-1475777475144-5d00280d17e6?w=800&q=80'
    },
    {
      id: 'birthday',
      title: 'Birthday Celebrations',
      description: 'Mark milestones in style with an exquisite celebration.',
      features: ['Private dining rooms', 'Custom tasting menus', 'Wine pairings', 'Celebrity chef appearances'],
      image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&q=80'
    },
    {
      id: 'wine',
      title: 'Wine Dinners',
      description: 'Sommelier-curated wine pairing experiences.',
      features: ['Vintage selections', 'Educational commentary', 'Multi-course menus', 'Cellar tours'],
      image: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=800&q=80'
    },
  ];

  return (
    <section id="events" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-amber-400 tracking-[0.3em] text-sm mb-4 uppercase">Exclusive Services</p>
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">Events & Catering</h2>
          <p className="text-white/50 max-w-2xl mx-auto">
            Let us transform your special occasions into extraordinary experiences with our bespoke event services.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {eventServices.map((service, index) => (
            <div 
              key={service.id}
              className="group relative bg-zinc-900 hover:bg-zinc-800 transition-all duration-500 overflow-hidden animate-fadeInUp"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="h-64 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-serif text-white mb-3 group-hover:text-amber-400 transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-white/50 mb-6 text-sm leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-2 mb-6">
                  {service.features.slice(0, 3).map((feature, i) => (
                    <li key={i} className="flex items-center text-white/40 text-sm">
                      <svg className="w-4 h-4 text-amber-400 mr-3" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
                <button 
                  onClick={() => setSelectedEvent(service.id)}
                  className="w-full py-3 border border-amber-400/50 text-amber-400 text-sm tracking-widest uppercase hover:bg-amber-400 hover:text-black transition-all duration-300"
                >
                  Inquire Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedEvent && (
        <div 
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-6 animate-fadeIn"
          onClick={() => setSelectedEvent(null)}
        >
          <div 
            className="bg-zinc-900 max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-scaleIn"
            onClick={e => e.stopPropagation()}
          >
            {(() => {
              const service = eventServices.find(s => s.id === selectedEvent);
              if (!service) return null;
              return (
                <>
                  <div className="relative h-64">
                    <img 
                      src={service.image} 
                      alt={service.title}
                      className="w-full h-full object-cover"
                    />
                    <button 
                      onClick={() => setSelectedEvent(null)}
                      className="absolute top-4 right-4 bg-black/50 hover:bg-black p-2 transition-colors"
                    >
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                  <div className="p-8">
                    <h3 className="text-3xl font-serif text-white mb-4">{service.title}</h3>
                    <p className="text-white/60 mb-8 leading-relaxed">{service.description}</p>
                    <div className="mb-8">
                      <h4 className="text-amber-400 text-sm tracking-widest uppercase mb-4">Features</h4>
                      <div className="grid sm:grid-cols-2 gap-4">
                        {service.features.map((feature, i) => (
                          <div key={i} className="flex items-center text-white/70">
                            <svg className="w-5 h-5 text-amber-400 mr-3" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                            {feature}
                          </div>
                        ))}
                      </div>
                    </div>
                    <button 
                      onClick={() => {
                        setSelectedEvent(null);
                        document.getElementById('reservations')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="w-full py-4 bg-amber-400 text-black font-semibold tracking-widest uppercase hover:bg-amber-300 transition-all duration-300"
                    >
                      Book This Event
                    </button>
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      )}
    </section>
  );
};

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const galleryImages = [
    { src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80', alt: 'Main Dining Room' },
    { src: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80', alt: 'Private Room' },
    { src: 'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=800&q=80', alt: 'Bar & Lounge' },
    { src: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=800&q=80', alt: 'Chef Table' },
    { src: 'https://images.unsplash.com/photo-1578474846511-04ba529f0b88?w=800&q=80', alt: 'Terrace' },
    { src: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800&q=80', alt: 'Kitchen' },
  ];

  return (
    <section id="gallery" className="py-24 bg-gradient-to-b from-black to-zinc-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-amber-400 tracking-[0.3em] text-sm mb-4 uppercase">Visual Journey</p>
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">Our Gallery</h2>
          <p className="text-white/50 max-w-2xl mx-auto">
            Step into our world of refined elegance and experience the ambiance that makes every visit memorable.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <div 
              key={index}
              className="group relative overflow-hidden cursor-pointer aspect-square animate-fadeInUp"
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => setSelectedImage(image.src)}
            >
              <img 
                src={image.src} 
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-500 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-y-4 group-hover:translate-y-0">
                  <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-6 animate-fadeIn"
          onClick={() => setSelectedImage(null)}
        >
          <button 
            className="absolute top-6 right-6 text-white hover:text-amber-400 transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <img 
            src={selectedImage} 
            alt="Gallery"
            className="max-w-full max-h-[90vh] object-contain animate-scaleIn"
          />
        </div>
      )}
    </section>
  );
};

const Reservations = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    occasion: '',
    specialRequests: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        guests: '2',
        occasion: '',
        specialRequests: ''
      });
      
      setTimeout(() => setSubmitSuccess(false), 5000);
    }, 2000);
  };

  return (
    <section id="reservations" className="py-24 bg-gradient-to-b from-zinc-900 to-black relative">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1920&q=80')] bg-cover bg-center opacity-10" />
      
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <p className="text-amber-400 tracking-[0.3em] text-sm mb-4 uppercase">Book Your Table</p>
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">Reservations</h2>
          <p className="text-white/50 max-w-2xl mx-auto">
            Reserve your table and embark on an unforgettable culinary journey.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-0">
          <div className="lg:col-span-3 bg-zinc-800/50 backdrop-blur-md p-8 md:p-12">
            {submitSuccess ? (
              <div className="text-center py-12 animate-fadeIn">
                <div className="w-20 h-20 bg-amber-400 rounded-full flex items-center justify-center mx-auto mb-8 animate-scaleIn">
                  <svg className="w-10 h-10 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-3xl font-serif text-white mb-4">Reservation Confirmed</h3>
                <p className="text-white/60">Thank you for choosing Elegance. We look forward to serving you.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-white/60 text-sm mb-2 uppercase tracking-wider">Name</label>
                    <input 
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full bg-transparent border-b border-white/30 py-3 text-white focus:border-amber-400 outline-none transition-colors"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label className="block text-white/60 text-sm mb-2 uppercase tracking-wider">Email</label>
                    <input 
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full bg-transparent border-b border-white/30 py-3 text-white focus:border-amber-400 outline-none transition-colors"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-white/60 text-sm mb-2 uppercase tracking-wider">Phone</label>
                    <input 
                      type="tel" 
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full bg-transparent border-b border-white/30 py-3 text-white focus:border-amber-400 outline-none transition-colors"
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>
                  <div>
                    <label className="block text-white/60 text-sm mb-2 uppercase tracking-wider">Guests</label>
                    <select 
                      name="guests"
                      value={formData.guests}
                      onChange={handleChange}
                      required
                      className="w-full bg-transparent border-b border-white/30 py-3 text-white focus:border-amber-400 outline-none transition-colors cursor-pointer"
                    >
                      {[1,2,3,4,5,6,7,8].map(num => (
                        <option key={num} value={num} className="bg-zinc-900">{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                      ))}
                      <option value="9+" className="bg-zinc-900">9+ Guests</option>
                    </select>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-white/60 text-sm mb-2 uppercase tracking-wider">Date</label>
                    <input 
                      type="date" 
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      required
                      className="w-full bg-transparent border-b border-white/30 py-3 text-white focus:border-amber-400 outline-none transition-colors cursor-pointer"
                      min={new Date().toISOString().split('T')[0]}
                    />
                  </div>
                  <div>
                    <label className="block text-white/60 text-sm mb-2 uppercase tracking-wider">Time</label>
                    <select 
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      required
                      className="w-full bg-transparent border-b border-white/30 py-3 text-white focus:border-amber-400 outline-none transition-colors cursor-pointer"
                    >
                      <option value="">Select time</option>
                      <option value="17:00" className="bg-zinc-900">5:00 PM</option>
                      <option value="17:30" className="bg-zinc-900">5:30 PM</option>
                      <option value="18:00" className="bg-zinc-900">6:00 PM</option>
                      <option value="18:30" className="bg-zinc-900">6:30 PM</option>
                      <option value="19:00" className="bg-zinc-900">7:00 PM</option>
                      <option value="19:30" className="bg-zinc-900">7:30 PM</option>
                      <option value="20:00" className="bg-zinc-900">8:00 PM</option>
                      <option value="20:30" className="bg-zinc-900">8:30 PM</option>
                      <option value="21:00" className="bg-zinc-900">9:00 PM</option>
                      <option value="21:30" className="bg-zinc-900">9:30 PM</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-white/60 text-sm mb-2 uppercase tracking-wider">Occasion (Optional)</label>
                  <select 
                    name="occasion"
                    value={formData.occasion}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-white/30 py-3 text-white focus:border-amber-400 outline-none transition-colors cursor-pointer"
                  >
                    <option value="">Select occasion</option>
                    <option value="birthday" className="bg-zinc-900">Birthday</option>
                    <option value="anniversary" className="bg-zinc-900">Anniversary</option>
                    <option value="business" className="bg-zinc-900">Business Dinner</option>
                    <option value="date" className="bg-zinc-900">Date Night</option>
                    <option value="celebration" className="bg-zinc-900">Celebration</option>
                    <option value="other" className="bg-zinc-900">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-white/60 text-sm mb-2 uppercase tracking-wider">Special Requests</label>
                  <textarea 
                    name="specialRequests"
                    value={formData.specialRequests}
                    onChange={handleChange}
                    rows={3}
                    className="w-full bg-transparent border-b border-white/30 py-3 text-white focus:border-amber-400 outline-none transition-colors resize-none"
                    placeholder="Dietary restrictions, seating preferences, etc."
                  />
                </div>

                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-amber-400 text-black font-semibold tracking-widest uppercase hover:bg-amber-300 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Processing...
                    </>
                  ) : (
                    'Confirm Reservation'
                  )}
                </button>
              </form>
            )}
          </div>

          <div className="lg:col-span-2 bg-amber-400 p-8 md:p-12">
            <h3 className="text-2xl font-serif text-black mb-8">Contact Information</h3>
            
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-black flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-black mb-1">Location</h4>
                  <p className="text-black/70">456 Park Avenue<br />New York, NY 10022</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-black flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-black mb-1">Phone</h4>
                  <p className="text-black/70">+1 (212) 555-1234</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-black flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-black mb-1">Hours</h4>
                  <p className="text-black/70">
                    Mon - Thu: 5:30 PM - 10:30 PM<br />
                    Fri - Sat: 5:30 PM - 11:30 PM<br />
                    Sunday: 5:00 PM - 10:00 PM
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-black/20">
              <h4 className="font-semibold text-black mb-4">Follow Us</h4>
              <div className="flex space-x-4">
                {['instagram', 'facebook', 'twitter'].map((social) => (
                  <a 
                    key={social}
                    href="#" 
                    className="w-10 h-10 bg-black flex items-center justify-center hover:bg-zinc-800 transition-colors duration-300"
                  >
                    <svg className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 24 24">
                      {social === 'instagram' && (
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                      )}
                      {social === 'facebook' && (
                        <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
                      )}
                      {social === 'twitter' && (
                        <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
                      )}
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-black py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="text-2xl font-serif tracking-widest text-amber-400 mb-4 md:mb-0">
            ELEGANCE
          </div>
          <div className="text-white/40 text-sm text-center md:text-right">
            <p>© 2024 Elegance Restaurant. All rights reserved.</p>
            <p className="mt-1">Designed with passion for fine dining.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="bg-black text-white overflow-x-hidden">
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes fadeInLeft {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes fadeInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.8s ease-out forwards;
        }
        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out forwards;
        }
        .animate-fadeInLeft {
          animation: fadeInLeft 0.8s ease-out forwards;
        }
        .animate-fadeInRight {
          animation: fadeInRight 0.8s ease-out forwards;
        }
        .animate-scaleIn {
          animation: scaleIn 0.5s ease-out forwards;
        }
      `}</style>
      
      <Navbar />
      <Hero />
      <About />
      <Menu />
      <Events />
      <Gallery />
      <Reservations />
      <Footer />
    </div>
  );
}
