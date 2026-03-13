'use client'
import { useEffect, useState, useRef } from 'react';
import { 
  X, 
  ChevronLeft, 
  ChevronRight
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import useIntersectionObserver from './hooks/useIntersectionObserver';
import HorizontalScrollSection from './components/HorizontalScrollSection';

function AnimatedText({ children, duration }: { children: React.ReactNode; duration: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useIntersectionObserver<HTMLDivElement>(ref, { threshold: 0.1 });

  return (
    <div
      ref={ref}
      className={`transition-all  duration-${duration} ease-in-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
      }`}
    >
      {children}
    </div>
  );
}

function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'bg-black/95 backdrop-blur-sm' : 'bg-transparent'
        }`}
      >
        <div className="max-w-350 mx-auto px-6 lg:px-12 pt-6">
          <div className="flex items-center justify-between h-20">
            <Link href="/" className="flex items-center">
              <Image
              src="/img/cmi-logo-light.webp"
              alt="Catalyst Media Logo"
              width={80}
              height={80}
              className="w-20 h-16"
              />
            </Link>

            <button 
              onClick={() => setMenuOpen(true)}
              className="flex flex-col gap-2 p-2 hover:opacity-70 transition-opacity"
            >
              <span className="w-16 h-px bg-white"></span>
              <span className="w-16 h-0.5 bg-white"></span>
            </button>

            <a 
  href="#contact"
  className="hidden md:flex relative items-center justify-center px-5 py-6.5 bg-transparent text-[#777] text-base font-medium rounded-full transition-colors duration-500 overflow-hidden group hover:text-white"
>
  <span className="invisible h-0 pointer-events-none px-1" aria-hidden="true">
    Start a Project
  </span>

  <span 
    className="absolute left-0 -translate-x-1/2 top-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-[#2b2e31] scale-y-90 scale-x-150 transition-transform duration-700 ease-in-out group-hover:scale-[6]"
  />

  <span className="absolute z-10 whitespace-nowrap">
    Start a Project
  </span>
</a>
          </div>
        </div>
      </header>

      <div 
        className={`fixed inset-0 z-60 bg-black transition-transform duration-500 ${
          menuOpen ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        <div className="max-w-350 mx-auto px-6 lg:px-12 pt-6">
          <div className="flex items-center justify-between h-20">
            <Link href="/" className="flex items-center">
              <Image
              src="/img/cmi-logo-light.webp"
              alt="Catalyst Media Logo"
              width={80}
              height={80}
              className="w-20 h-16"
              />
            </Link>
            <button 
              onClick={() => setMenuOpen(false)}
              className="p-2 hover:opacity-70 transition-opacity"
            >
              <X className="w-8 h-8 text-white" />
            </button>
             <a 
  href="#contact"
  className="hidden md:flex relative items-center justify-center px-5 py-6.5 bg-transparent text-[#777] text-base font-medium rounded-full transition-colors duration-500 overflow-hidden group hover:text-white"
>
  <span className="invisible h-0 pointer-events-none px-1" aria-hidden="true">
    Start a Project
  </span>

  <span 
    className="absolute left-0 -translate-x-1/2 top-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-[#2b2e31] scale-y-90 scale-x-150 transition-transform duration-700 ease-in-out group-hover:scale-[6]"
  />

  <span className="absolute z-10 whitespace-nowrap">
    Start a Project
  </span>
</a>
          </div>
          <div className="grid grid-cols-2">
            <nav className="mt-20 place-content-end">
            <ul className="space-y-6 ">
            {['Facebook', 'Instagram', 'Linkedin'].map((item) => (
                <li key={item}>
                  <a 
                    href={`#${item.toLowerCase()}`}
                    onClick={() => setMenuOpen(false)}
                    className="text-[#ffffff66]"
                    >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
            </nav>
          <nav className="">
            <ul className="space-y-6">
              {['Home', 'Services', 'Our Work', 'Careers',  'About', 'Blog', 'Contact'].map((item) => (
                <li key={item}>
                  <a 
                    href={`#${item.toLowerCase()}`}
                    onClick={() => setMenuOpen(false)}
                    className="text-4xl md:text-[50px] font-bold text-white hover:text-gray-400 transition-colors leading-15 tracking-tighter"
                    >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
              </div>
        </div>
      </div>
    </>
  );
}

function HeroSection() {
  return (
    <section className="relative md:min-h-screen min-h-[80vh] bg-black flex items-center justify-center overflow-hidden">
       <iframe
        className="absolute inset-0 w-full h-full z-0 lg:scale-[1.3] scale-[2.5] pointer-events-none"
        src="https://www.youtube.com/embed/2dlkJR17q5w?autoplay=1&mute=1&loop=1&playlist=2dlkJR17q5w&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&disablekb=1&iv_load_policy=3"
        title="Background video"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
      <div className="absolute inset-0 flex items-center justify-center z-10">
        <Image 
          src="/img/Masthead.webp" 
          alt="3D Visual" 
          width={1920}
          height={1080}
          className="w-full max-w-[80vw] object-contain opacity-90 animate-float"
        />
      </div>
    </section>
  );
}


const HoverText = ({ original, hover }: {original: string, hover: string}) => {
  const [isHovered, setIsHovered] = useState<boolean>(false);

  return (
    <div 
      className="group relative inline-block cursor-pointer overflow-hidden align-bottom"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >  
      <div className="invisible h-0 pointer-events-none px-1" aria-hidden="true">
        {original.length > hover.length ? original : hover}
      </div>

      <div 
        className="flex flex-col transition-transform duration-500 ease-in-out"
        style={{ transform: isHovered ? 'translateY(-100%)' : 'translateY(0%)' }}
      >
        <span className="block whitespace-nowrap group-hover:text-red-700 transition-colors duration-300">
          {original}
        </span>

        <span className="absolute top-full left-0 block whitespace-nowrap text-red-700">
          {hover}
        </span>
      </div>
      
      <span className="absolute left-0 bottom-0 h-1 w-full bg-white transition-transform duration-500 ease-in-out origin-left group-hover:scale-x-0" />
    </div>
  );
};

 function AboutSection() {
  return (
    <section className="bg-black lg:min-h-screen sm:min-h-[50vh] min-h-[30vh] content-center">
      <div className="max-w-350 mx-auto px-6 lg:px-12">
        <h1 className="text-2xl! sm:text-4xl! md:text-5xl! lg:text-6xl! space-y-2 md:leading-20! text-white transition-colors duration-300 ">
          
          <AnimatedText duration={500}>
            <HoverText 
              original="We build World Class Products" 
              hover="See our work" 
            />
          </AnimatedText>

          <AnimatedText duration={800}>
            <div className="py-2">& deliver Industry Leading</div>
          </AnimatedText>
          
          <AnimatedText duration={1100}>
            <HoverText 
              original="Web & Mobile Solutions" 
              hover="View Our Services" 
            />
          </AnimatedText>

          <AnimatedText duration={1400}>
            <div className="py-2">to Enterprises, Startups & SMEs</div>
          </AnimatedText>
        </h1>
      </div>
    </section>
  );
}

function StatisticsSection() {
  const stats = [
    { value: 500, suffix: 'm+', label: 'Data Sets Delivered by our Apps' },
    { value: 8, suffix: '+', label: 'App of the Day wins' },
    { value: 3, suffix: 'm+', label: 'App Downloads' },
    { value: 3, suffix: 'bn+', label: 'Video streams' },
    { value: 20, suffix: '+', label: 'Technologies' },
    { value: 6500, suffix: '+', label: 'Pipelines deployed' },
    { value: 950, suffix: 'k+', label: 'Lines of Code' },
    { value: 45, suffix: '+', label: 'Team Members' },
  ];

  const [counters, setCounters] = useState(stats.map(() => 0));
  const sectionRef = useRef<HTMLElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          stats.forEach((stat, index) => {
            const duration = 2000;
            const steps = 60;
            const increment = stat.value / steps;
            let current = 0;
            const timer = setInterval(() => {
              current += increment;
              if (current >= stat.value) {
                current = stat.value;
                clearInterval(timer);
              }
              setCounters(prev => {
                const newCounters = [...prev];
                newCounters[index] = Math.floor(current);
                return newCounters;
              });
            }, duration / steps);
          });
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <section ref={sectionRef} className="bg-black py-24 lg:py-32">
      <div className="max-w-350 mx-auto px-6 lg:px-12">
        <AnimatedText duration={700}>
        <h4 className="md:mt-16 text-white mb-10 font-normal! max-w-202.5 ">
          We deliver End-to-End Technology Solutions that are an extension of your Business. 
          Our team, who are at the heart of our company, comprises of a group of driven and 
          passionate individuals who are Web and Mobile Application design and development experts, 
          Backend developers, Database Architects, Machine Learning specialists, and Open-Source enthusiasts. 
          Together, we deliver top-quality results regardless of the scale of a project by leveraging our 
          expertise in building world-class technology products for Entrepreneurs, SMEs, Startups, MSMEs, and Corporates.
        </h4>
        </AnimatedText>
        <AnimatedText duration={1000}>
        <h2 className={`lg:w-3xl w-full text-white mb-16 animate-fade-in-up ${hasAnimated ? 'opacity-100' : 'opacity-0'}`}>
          Statistics are a great icebreaker... here are a few opening numbers
        </h2>
        </AnimatedText>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <div key={index} className="">
              <AnimatedText duration={1500}>

              <div className="text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-2 border-b border-gray-800 pb-6">
                {counters[index]}{stat.suffix}
              </div>
              </AnimatedText>
              <div className="md:text-base text-sm text-[#ffffff66]">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


function PortfolioSection() {
  const projects = [
    { name: 'Kyssa Farms', category: 'Mobile Apps', image: '/img/work-1.webp' },
    { name: 'Evolve App', category: 'Mobile Apps', image: '/img/work-2.webp' },
    { name: 'B77Life.com', category: 'Web Applications', image: '/img/work-3.webp' },
    { name: 'Bingepods', category: 'Mobile Apps', image: '/img/work-4.webp' },
    { name: 'Shilpa Shetty Fitness', category: 'Mobile Apps / Web Applications', image: '/img/work-5.webp' },
    { name: 'Wrapistry.com', category: 'UI/UX Design / Web Applications', image: '/img/work-6.webp' },
  ];

  return (
    <HorizontalScrollSection id="work" className='lg:py-42 md:py-28 py-20 bg-white' title="Recent Works" >
      {projects.map((project, index) => (
        <a 
          key={index}
          href="#"
          className="shrink-0 w-75 md:w-100 lg:w-125 group"
        >
          <div className="overflow-hidden mb-4 bg-gray-100 shadow-lg">
            <Image                  
              src={project.image} 
              alt={project.name}
              width={500}
              height={400}
              className="w-full h-75 md:h-100 object-cover "
              priority={index < 2}
            />
          </div>
          <h4 className="lg:text-2xl! md:text-1xl! text-xl! font-bold text-black ">
            {project.name}
          </h4>
          <p className="text-[#191B1D99] text-2xl font-bold mt-1">{project.category}</p>
        </a>
      ))}
    </HorizontalScrollSection>
  );
}

function ServicesSection() {
  const services = [
    'Strategy & Technology Consultation',
    'UI/UX Design & Prototyping',
    'Web Development',
    'Mobile Application Development',
    'Dedicated IT Resources',
    'Ecommerce Development',
    'Shopify Website Development',
    'WordPress Website Development',
  ];

  return (
    <section id="services" className="bg-black py-24 md:py-32">
      <div className="max-w-350 mx-auto px-6 lg:px-12">
        <h2 className="text-white mb-12">
        <AnimatedText duration={700}>
          Technology is our passion. We are driven by performance and we gravitate      
          towards building and scaling world-class products & beating deadlines. Our deep
          understanding, experience, and expertise in strategizing and building Web and
          Mobile solutions allow us to build industry-leading web, mobile, and backend
          solutions.
        </AnimatedText>
        </h2>
        <div className="mt-20 md:flex gap-44">
          <div>
            <h5 className=" text-nowrap font-bold! text-[#FFFFFF66]">
              {services.map((service, index) => (
                <AnimatedText key={index} duration={1000 + index * 300}>
                  {service}
                </AnimatedText>
              ))}
            </h5>
          </div>
          
          <div>
            <AnimatedText duration={1000}>
            <h5 className="text-[#FFFFFF66]">
              The key reason why our clients seldom refer to us as vendors is that we don&apos;t work like vendors - we work with our clients, as partners to deliver technology solutions that integrate and extend their businesses. We leverage our extensive design, technology & development expertise to solutions that solve problems and grow ideas.
            </h5>
            </AnimatedText>
            <AnimatedText duration={1500}>
            <h5 className="text-[#FFFFFF66]">
              We service the full lifecycle of a product, right from strategy & technology choices to development, deployment, and post &apos;go-live&apos; management. Our aim has always been to allow clients to focus on their business while we cover their technology needs.
            </h5>
            </AnimatedText>
            <Link 
              href="#"
              className="inline-flex items-center mt-10 px-8 py-4 bg-white text-black font-medium rounded-full hover:bg-gray-100 transition-colors"
            >
              Know more
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function ClientsSection() {
  const clients = [
    'https://www.catalystmi.com/wp-content/uploads/2022/09/Incred-1.png',
    'https://www.catalystmi.com/wp-content/uploads/2022/09/emkay-1.png',
    'https://www.catalystmi.com/wp-content/uploads/2022/09/evolve-1.png',
    'https://www.catalystmi.com/wp-content/uploads/2022/09/edelweiss-1.png',
    'https://www.catalystmi.com/wp-content/uploads/2022/09/Examo-1.png',
    'https://www.catalystmi.com/wp-content/uploads/2022/09/Digiosmosis-1.png',
    'https://www.catalystmi.com/wp-content/uploads/2022/09/bingepods.png',
    'https://www.catalystmi.com/wp-content/uploads/2022/09/B77-1.png',
    'https://www.catalystmi.com/wp-content/uploads/2022/09/Airmedia.png',
    'https://www.catalystmi.com/wp-content/uploads/2022/09/kyssa.png',
    'https://www.catalystmi.com/wp-content/uploads/2022/09/Planmyfood-1.png',
    'https://www.catalystmi.com/wp-content/uploads/2022/09/standard-charted-1.png',
    'https://www.catalystmi.com/wp-content/uploads/2023/01/Heena-Kochar.png',
    'https://www.catalystmi.com/wp-content/uploads/2023/01/Wrapistry-1-1.png',
    'https://www.catalystmi.com/wp-content/uploads/2023/02/Nuvama-1.png',
    'https://www.catalystmi.com/wp-content/uploads/2023/02/Kachhins.png',
    'https://www.catalystmi.com/wp-content/uploads/2023/02/DREC.png',
    'https://www.catalystmi.com/wp-content/uploads/2023/01/2X-Bombay-Gymkhana.png'
  ];

  return (
    <section className="bg-white py-24 md:py-32">
      <div className="max-w-7xl  mx-auto px-6 lg:px-12">
        <div className="max-w-4xl mb-20 justify-self-center">
          <AnimatedText duration={1000}>
        <h2 className='mb-12'>Some Of Our Clients</h2>
          </AnimatedText>

          <AnimatedText duration={1500}>
        <h5>
          We work as Technology Partners for Entrepreneurs, Brands, SMEs, Startups & MNCs. 
          Over the years, we have had the opportunity to work with some dynamic Entrepreneurs, 
          exciting Startups and established MNCs. Here is a select list of some of our Clients
        </h5>
          </AnimatedText>
        </div>
        
        <div className="grid lg:grid-cols-4 md:grid-cols-3 grid-cols-2 gap-12 justify-items-center">
          {clients.map((client, index) => (
            <div 
              key={index}
            >
              <Image 
              src={client}
              alt="Client Logo"
              width={150}
              height={50}              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const testimonials = [
    {
      quote: "Catalyst Media has added tremendous amount of value to our project, working with us as our de facto head of technology and design. They bring to the table a unique blend of design thinking and deep understanding of technology, and are exceptionally good at bringing these two disciplines together to focus sharply on user experience, product excellence, and, most importantly, simplicity.",
      author: "Rahul Nair ",
      title: "Founder",
      company: "Nuvama"
    },
    {
      quote: "Catalyst Media has consistently been a reliable pillar of support for ourorganization. Their professionalism and dedication in deliveringexceptional results have been commendable. I have full confidence thatthey will continue to exceed our expectations in our future assignments.",
      author: "Sarah Johnson",
      title: "CEO",
      company: "TechStart Inc"
    },
    {
      quote: "The Catalyst team has been a huge asset to us in our startup journey at Evolve. There's clarity and structure in their approach as a tech partner and the quality of their delivery and support has been great!",
      author: "Michael Chen",
      title: "Product Director",
      company: "InnovateCo"
    },
    {
      quote: "Our first venture was to build mobile site for Hungama - a well known OTT app and aggregator for audio and video content. The latest stint was to build iOS, android, smart TV, connected devices app for SS App for home workouts, yoga and fitness by Shilpa Shetty. Ideal choice of partner for building a great product.",
      author: "Priya Sharma",
      title: "Founder",
      company: "Wellness App"
    }
  ];

  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="bg-white py-24 md:py-32">
      <div className="max-w-350 justify-self-center mx-auto px-6 lg:px-12">
        <div className="flex items-center gap-4 mb-12">
          <button 
            onClick={prev}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <span className="text-sm font-medium">
            {String(current + 1).padStart(2, '0')} / {String(testimonials.length).padStart(2, '0')}
          </span>
          <button 
            onClick={next}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
        
        <div className="max-w-5xl">
          <AnimatedText duration={1000}>
          <h2 className="mb-8 lg:text-4xl! md:text-3xl! text-xl!">
            &quot;{testimonials[current].quote}&quot;
          </h2>
          </AnimatedText>
          <div>
            <AnimatedText duration={1300}>
            <p className="font-semibold text-black">{testimonials[current].author} - {testimonials[current].title}</p>
            </AnimatedText>
            <AnimatedText duration={1600}>
            <p className="text-gray-500">{testimonials[current].company}</p>
            </AnimatedText>
          </div>
        </div>
      </div>
    </section>
  );
}

function MediaSection() {
  const media = [
    'https://www.catalystmi.com/wp-content/uploads/2023/02/Yourstory.png',
    'https://www.catalystmi.com/wp-content/uploads/2023/02/iamwire.png',
    'https://www.catalystmi.com/wp-content/uploads/2023/02/Mashable-India.png',
    'https://www.catalystmi.com/wp-content/uploads/2023/02/The-economic-times.png',
    'https://www.catalystmi.com/wp-content/uploads/2023/02/Business-Standard-1.png',
    'https://www.catalystmi.com/wp-content/uploads/2023/02/IDMA-1.png',
    'https://www.catalystmi.com/wp-content/uploads/2023/02/The-economic-times-1.png',
    'https://www.catalystmi.com/wp-content/uploads/2023/02/Apple-App-of-the-Day-1.png',
    'https://www.catalystmi.com/wp-content/uploads/2023/02/Apple-Editors-Choice-Award-1.png',
    'https://www.catalystmi.com/wp-content/uploads/2023/02/Google-Play-editors-choice-Award-1.png',
    'https://www.catalystmi.com/wp-content/uploads/2023/02/Google-Play-winner-3.png',
    'https://www.catalystmi.com/wp-content/uploads/2023/02/Google-play-users-Choice-Award-1.png'
  ];

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">        
        <AnimatedText duration={1000}>
        <h2 className="mb-20 lg:ps-20">Our Projects are seen on</h2>
        </AnimatedText>
        
        <div className="grid lg:grid-cols-4 md:grid-cols-3 grid-cols-2 gap-12 justify-items-center">
          {media.map((item, index) => (
            <div 
              key={index}
            >
              <Image
              src={item}
              alt='Project Logo'
              width={150}
              height={50}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


function BlogSection() {
  const posts = [
    {
      title: '10 Top Shopify Websites Examples For Your Next eCommerce Idea',
      date: '13 October 2021',
      categories: ['Business', 'Web Design', 'Web Development'],
      image: 'https://www.catalystmi.com/wp-content/uploads/2021/10/3d-illustration-smartphone-and-shopping-basket-4445LVQ-scaled.jpeg'
    },
    {
      title: '6 Reasons To Not Consider WordPress Website Development Services',
      date: '22 September 2021',
      categories: ['Business', 'Web Development', 'WordPress'],
      image: 'https://www.catalystmi.com/wp-content/uploads/2021/09/businessman-at-laptop-touching-head-having-busines-FVVA6DC-1-scaled.jpeg'
    }
  ];

  return (
    <section className="bg-[#111] pb-24 md:pb-32 pt-6 md:pt-12">
      <div className="max-w-350 mx-auto px-6 lg:px-12">
        <div className="relative">

        <HorizontalScrollSection className='bg-[#111]'>
        <div className="shrink-0 w-screen flex flex-col justify-end items-center p-24 text-end">
            <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2 text-[100px] md:text-[180px] text-end font-bold text-[#2F2F2F] whitespace-nowrap pointer-events-none select-none z-0">Blog Posts</div>            
        </div>
    </HorizontalScrollSection>
    <div className="absolute md:top-0 top-10 lg:left-50 md:left-20 left-6">
      <h2 className="text-white sm:text-4xl! md:text-8xl!">Latest Stories</h2>
    </div>
        </div>
        
        <div className="grid sm:grid-cols-2 gap-8 mb-12 md:w-4xl justify-self-center">
          {posts.map((post, index) => (
            <a key={index} href="#" className="group">
              <div className="overflow-hidden mb-6">
                <Image 
                  src={post.image} 
                  alt={post.title}
                  width={500}
                  height={300}
                  className="w-full h-75 object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="md:px-5 space-y-4">

              <h3 className="text-white">
                {post.title}
              </h3>
              <p className="text-[#ffffff66] text-base">{post.date} -</p>
              <p className="text-[#ffffff66] text-base">
                {post.categories.join(', ')}
              </p>
              </div>
            </a>
          ))}
        </div>
        
        
        <Link 
          href="#"
          className="inline-flex md:ms-52 md:mt-20 items-center px-8 py-4 bg-[#333] hover:bg-[#444] text-white font-medium rounded-full transition-colors"
        >
          Read All Posts
        </Link>
      </div>
    </section>
  );
}

function CareersSection() {
  return (
    <section className="bg-[#111] py-24 md:py-32">
      <div className="max-w-350 mx-auto px-6 lg:px-12">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="lg:text-[90px]! md:text-[70px]! text-[50px]! leading-[1.2em]! text-white">
              A Team of Champions
            </h2>
          </div>
          <div>
            <p className="text-lg text-white leading-relaxed mb-8">
              Passion, Enthusiasm, Ethics, and Ownership - these are the founding principles of our 
              team at Catalyst Media. But above all, it is a sheer love for designing and building 
              technology products. If what you just read gets you excited, come join us and we build 
              some great tech together.
            </p>
            <a 
              href="#"
              className="inline-flex items-center px-8 py-4 bg-[#333] hover:bg-[#444] text-white text-sm rounded-full transition-colors"
            >
              View Current Openings
            </a>
          </div>
        </div>
        <HorizontalScrollSection  className='bg-[#111]'>
        <div className="shrink-0 w-screen flex flex-col justify-end items-center p-24 text-end">
            <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2 text-[100px] md:text-[180px] text-end font-bold text-[#2F2F2F] whitespace-nowrap pointer-events-none select-none z-0">Make Technology your Catalyst</div>            
        </div>
    </HorizontalScrollSection>
      </div>
    </section>
  );
}

function FooterCta(){
  const awards = [
    'https://www.catalystmi.com/wp-content/uploads/2023/05/MicrosoftTeams-image-14.png',
    'https://www.catalystmi.com/wp-content/uploads/2023/05/app-development.svg',
    'https://www.catalystmi.com/wp-content/uploads/2023/05/top-website-development-companies.svg'

  ]
  return(
    <section className="bg-white py-24 md:py-32">

      <div  className="max-w-350 mx-auto px-6 lg:px-12 items-center grid md:grid-cols-3 ">
      {awards.map((award, index) => (
        <div key={index} className='justify-self-center my-3'>

        <Image
        src={award}
        alt='Awards'
        width={600}
        height={200}
        className='w-32'
        />
        </div>
      ))}
      </div>
    </section>
  )
}



function Footer() {
  return (
    <footer className="bg-[#ebebeb] py-28">
      <div className="max-w-350 mx-auto px-6 lg:px-12">
        <div className="grid sm:grid-cols-3 gap-12">
          <div>
            <Image
            src='https://www.catalystmi.com/wp-content/uploads/2022/05/CMI-Logo.png'
            alt='Footer Logo'
            width={150}
            height={100}
            className="md:h-28 h-20 object-contain"
            />
            <p className="text-[#191b1d99] text-[12px]">2023 © Catalyst Media Integrated LLP</p>
          </div>
          
          <div className="flex flex-col gap-2 md:justify-self-center text-sm">
            <a href="#" className="text-black hover:text-gray-600 transition-colors">
              Facebook
            </a>
            <a href="#" className="text-black hover:text-gray-600 transition-colors">
              Instagram
            </a>
            <a href="#" className="text-black hover:text-gray-600 transition-colors">
              LinkedIn
            </a>
          </div>
          
          <div>
            <h5 className="font-semibold text-black mb-2"><b>Catalyst Media Integrated LLP</b><br/>

              Ground Floor, Kitab Mahal,<br />
              192, D.N. Road, Fort,<br />
              Mumbai – 400001, MH, India
            </h5>
          </div>
        </div>
        <div className="md:my-20 my-10">

        <Link href="mailto:info@catalystmi.com" className='md:text-5xl text-2xl font-bold text-[#191b1d] '>
        info@catalystmi.com
        </Link>
        </div>
      </div>
    </footer>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-black overflow-hidden">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <StatisticsSection />
      <PortfolioSection />
      <ServicesSection />
      <ClientsSection />
      <TestimonialsSection />
      <MediaSection />
      <BlogSection />
      <CareersSection />
      <FooterCta/>
      <Footer />
    </div>
  );
}


export default App;
