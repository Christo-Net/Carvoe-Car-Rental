import React, { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import { ArrowRight, ArrowDown, ArrowUp, Telephone, Envelope, GeoAlt } from 'react-bootstrap-icons';
import HeroImg from '../assets/58a83191258dc4b85a45d27e73608dfb-removebg-preview.png';
import HeroImg2 from '../assets/hero3.png';
import LogoImg from '../assets/logo.png';
import Car1 from '../assets/Car1.jpeg';
import Car2 from '../assets/Car2.jpeg';
import Car3 from '../assets/Car3.jpg';
import Car4 from '../assets/Car4.jpg';
import Car5 from '../assets/Car5.jpeg';
import Car6 from '../assets/Car6.jpeg';

const CarRentalWebsite = () => {
  // EmailJS configuration - REPLACE THESE WITH YOUR ACTUAL VALUES FROM EMAILJS DASHBOARD
  // Go to https://dashboard.emailjs.com/admin/account to get your Public Key (User ID)
  // Service ID from Email Services tab, Template IDs from Email Templates tab
  const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID_HERE';  // e.g., 'service_cnw3j0i'
  const EMAILJS_BOOKING_TEMPLATE_ID = 'YOUR_BOOKING_TEMPLATE_ID_HERE';  // e.g., 'template_thg0cz3'
  const EMAILJS_CONTACT_TEMPLATE_ID = 'YOUR_CONTACT_TEMPLATE_ID_HERE';  // e.g., 'template_g1i6xuu'
  const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY_HERE';  // e.g., 'Sx9yBDHNlgUpcKxA' (replace with valid one)

  // Refs for forms
  const bookingFormRef = useRef();
  const contactFormRef = useRef();

  // State for mobile menu
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // State for booking form
  const [bookingData, setBookingData] = useState({
    user_name: '',    
    user_phone: '',   
    car_type: '',     
    pickup_date: '',  
    return_date: ''   
  });

  // State for contact form
  const [contactData, setContactData] = useState({
    user_name: '',   
    user_email: '',  
    user_phone: '',  
    subject: '',
    message: ''
  });

  // State for read more section
  const [expanded, setExpanded] = useState(false);

  // Toggle mobile menu
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // Handle booking form input changes
  const handleBookingChange = (e) => {
    const { name, value } = e.target;
    setBookingData({
      ...bookingData,
      [name]: value
    });
  };

  // Handle contact form input changes
  const handleContactChange = (e) => {
    const { name, value } = e.target;
    setContactData({
      ...contactData,
      [name]: value
    });
  };

  // Handle booking form submission with EmailJS
  const handleBookNow = (e) => {
    e.preventDefault();
    
    // Check if EmailJS is configured
    if (!EMAILJS_SERVICE_ID || !EMAILJS_BOOKING_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      console.error('EmailJS not configured properly');
      alert('Booking service is temporarily unavailable. Please contact us directly.');
      return;
    }
    
    emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_BOOKING_TEMPLATE_ID, bookingFormRef.current, EMAILJS_PUBLIC_KEY)
      .then((result) => {
        console.log('Booking email successfully sent!', result.text);
        alert('Booking submitted! We will contact you shortly.');
        // Reset form
        setBookingData({
          user_name: '',
          user_phone: '',
          car_type: '',
          pickup_date: '',
          return_date: ''
        });
      }, (error) => {
        console.log('Failed to send booking email:', error.text);
        alert('Failed to submit booking. Please try again or contact us directly.');
      });
  };

  // Handle contact form submission with EmailJS
  const handleContactSubmit = (e) => {
    e.preventDefault();
    
    // Check if EmailJS is configured
    if (!EMAILJS_SERVICE_ID || !EMAILJS_CONTACT_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      console.error('EmailJS not configured properly');
      alert('Contact service is temporarily unavailable. Please email us directly.');
      return;
    }
    
    emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_CONTACT_TEMPLATE_ID, contactFormRef.current, EMAILJS_PUBLIC_KEY)
      .then((result) => {
        console.log('Contact email successfully sent!', result.text);
        alert('Thank you for your message! We will get back to you soon.');
        // Reset form
        setContactData({
          user_name: '',
          user_email: '',
          user_phone: '',
          subject: '',
          message: ''
        });
      }, (error) => {
        console.log('Failed to send contact email:', error.text);
        alert('Failed to send message. Please try again or contact us directly.');
      });
  };

  // Toggle read more section
  const toggleReadMore = () => {
    setExpanded(!expanded);
  };

  // Car types data
  const carTypes = [
    { id: 1, name: "SPORTS", count: "12 Cars", image: Car1 },
    { id: 2, name: "SEDAN", count: "34 Cars", image: Car2 },
    { id: 3, name: "FAMILY", count: "55 Cars", image: Car3 },
    { id: 4, name: "LIMOUSINE", count: "72 Cars", image: Car4 },
    { id: 5, name: "SUPER", count: "31 Cars", image: Car5 },
    { id: 6, name: "PICK-UP", count: "3 Cars", image: Car6 }
  ];

  // Features data
  const features = [
    {
      title: "24/7 Support",
      description: "Our customer service team is available around the clock to assist you with any needs."
    },
    {
      title: "Affordable Price",
      description: "We offer competitive pricing without compromising on quality or service."
    },
    {
      title: "Easy to Cancel",
      description: "Flexible cancellation policy with no hidden fees or complicated processes."
    },
    {
      title: "Reserve Anytime",
      description: "Book your vehicle 24/7 through our website or mobile app."
    }
  ];

  return (
    <div className="flex flex-col">
      <header className="w-full bg-white rounded-lg shadow-md mt-5 z-50 sticky top-5">
        <div className="container px-8 md:px-15 lg:px-15">
          <div className="flex justify-between items-center h-16">
            <a href="#home" className="flex items-center text-2xl font-bold text-blue-900 w-25 ">
              <img src={LogoImg} alt="CARVEO Logo" />
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex flex-1 justify-between items-center ml-8">
              <div className="flex space-x-8">
                <a href="#home" className="text-yellow-500 font-semibold transition-colors duration-200">
                  Home
                </a>
                <a href="#about" className="text-gray-700 hover:text-yellow-500 transition-colors duration-200">
                  About
                </a>
                <a href="#contact" className="text-gray-700 hover:text-yellow-500 transition-colors duration-200">
                  Contact
                </a>
              </div>

              <a 
                href="#contact"
                className="max-[500px]:hidden flex items-center justify-center bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded-md transition-colors duration-200 min-w-[150px]"
              >
                Contact Us <ArrowRight className="ml-2" />
              </a>
            </nav>

            {/* Mobile Menu Button */}
            <button 
              onClick={toggleMenu}
              className="md:hidden rounded-md p-2 text-gray-700 hover:bg-gray-100 focus:outline-none"
            >
              <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 pb-4">
              <div className="flex flex-col space-y-4">
                <a href="#home" className="text-yellow-500 font-semibold transition-colors duration-200" onClick={toggleMenu}>
                  Home
                </a>
                <a href="#about" className="text-gray-700 hover:text-yellow-500 transition-colors duration-200" onClick={toggleMenu}>
                  About
                </a>
                <a href="#contact" className="text-gray-700 hover:text-yellow-500 transition-colors duration-200" onClick={toggleMenu}>
                  Contact
                </a>
                <a 
                  href="#contact"
                  className="flex items-center justify-center bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded-md transition-colors duration-200 mt-4"
                  onClick={toggleMenu}
                >
                  Contact Us <ArrowRight className="ml-2" />
                </a>
              </div>
            </div>
          )}
        </div>
      </header>
      
      {/* Main Content */}
      <main className="flex-grow">
        {/* Hero Section */}
        <section id="home" className="container mx-auto px-8 md:px-15 py-8">
          <div className="flex flex-col lg:flex-row items-center">
            <div className="lg:w-1/2 mb-10 lg:mb-0 lg:pr-10">
              <div className="mb-8 relative">
                <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold mb-4">
                  DRIVE <span className="text-yellow-500">YOUR DREAM</span>
                </h1>
                <p className="text-gray-600 text-lg mb-4">
                  Unlock Your Journey with Our Rental Cars
                </p>
                <div className="w-64 h-1 bg-yellow-400 mb-6"></div>
              </div>

              <div className="flex flex-wrap gap-4 mb-12">
                <button className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded-md flex items-center transition-colors duration-200">
                  FIND A CAR <ArrowRight className="ml-2" />
                </button>
                <button className="border border-gray-300 hover:border-yellow-500 text-gray-700 hover:text-yellow-600 px-6 py-3 rounded-md flex items-center transition-colors duration-200">
                  LEARN MORE <ArrowRight className="ml-2" />
                </button>
              </div>
              
              <div className="flex items-end">
                <h4 className="text-blue-900 font-bold text-3xl mr-2">$13.00</h4>
                <span className="text-blue-900">/per hour</span>
              </div>
            </div>

            <div className="relative flex gap-5">
              <div className="relative bg-gradient-to-b from-yellow-300 to-white rounded-2xl p-6 md:p-10 lg:p-14 h-80 md:h-96 flex items-center justify-center">
                <img 
                  src={HeroImg} 
                  alt="Luxury car" 
                  className="absolute top-10 w-full h-full object-cover rounded-lg"
                />
              </div>
              <div className="relative bg-gradient-to-b from-yellow-300 to-white rounded-2xl p-6 md:p-10 lg:p-14 h-80 md:h-96 flex items-center justify-center">
                <img 
                  src={HeroImg2} 
                  alt="Luxury car" 
                  className="absolute top-12 w-full h-full object-cover rounded-lg"
                />
              </div>
              <div className="relative bg-gradient-to-b from-yellow-300 to-white rounded-2xl p-6 md:p-10 lg:p-14 h-80 md:h-96 flex items-center justify-center">
                <img 
                  src={HeroImg} 
                  alt="Luxury car" 
                  className="absolute -top-5 w-full h-full object-cover rounded-lg"
                />
              </div>
              <div className="relative bg-gradient-to-b from-yellow-300 to-white rounded-2xl p-6 md:p-10 lg:p-14 h-80 md:h-96 flex items-center justify-center">
                <img 
                  src={HeroImg2} 
                  alt="Luxury car" 
                  className="absolute -top-8 w-full h-full object-cover rounded-lg"
                />
              </div>
            </div>
          </div>

          <div className="bg-blue-900 text-white p-6 md:p-8 rounded-2xl my-16 shadow-lg">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold">BOOK A CAR</h3>
            </div>
            <form ref={bookingFormRef} onSubmit={handleBookNow} className="space-y-4 md:space-y-0">
              <div className="flex flex-col md:flex-row md:space-x-4 space-y-4 md:space-y-0">
                <div className="flex-1">
                  <input 
                    type="text" 
                    placeholder="First Name" 
                    name="user_name"
                    value={bookingData.user_name} 
                    onChange={handleBookingChange}
                    className="w-full px-4 py-3 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                    required 
                  />
                </div>
                <div className="flex-1">
                  <input 
                    type="tel" 
                    placeholder="Phone Number" 
                    name="user_phone"
                    value={bookingData.user_phone}  
                    onChange={handleBookingChange}
                    className="w-full px-4 py-3 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                    required 
                  />
                </div>
                <div className="flex-1">
                  <select 
                    name="car_type"
                    value={bookingData.car_type}  
                    onChange={handleBookingChange}
                    className="w-full px-4 py-3 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                    required
                  >
                    <option value="">Choose a car</option>
                    <option value="sports">Sports Car</option>
                    <option value="sedan">Sedan</option>
                    <option value="suv">SUV</option>
                    <option value="luxury">Luxury</option>
                  </select>
                </div>
              </div>
              <div className="flex flex-col md:flex-row md:space-x-4 space-y-4 md:space-y-0">
                <div className="flex-1">
                  <input 
                    type="date" 
                    placeholder="Pick up date" 
                    name="pickup_date"
                    value={bookingData.pickup_date}  
                    onChange={handleBookingChange}
                    className="w-full px-4 py-3 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                    required 
                  />
                </div>
                <div className="flex-1">
                  <input 
                    type="date" 
                    placeholder="Return date" 
                    name="return_date"
                    value={bookingData.return_date}  
                    onChange={handleBookingChange}
                    className="w-full px-4 py-3 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                    required 
                  />
                </div>
                <div className="flex-1">
                  <button 
                    type="submit" 
                    className="w-full bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded-lg flex items-center justify-center transition-colors duration-200"
                  >
                    BOOK NOW <ArrowRight className="ml-2" />
                  </button>
                </div>
              </div>
            </form>
          </div>
        </section>

         {/* Car Types Section */}
        <section className="container mx-auto px-4 py-16">
          <div className="text-center mb-16">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">MOST POPULAR TYPES OF CARS</h1>
            <p className="text-gray-600 grid gap-5 mx-auto">
              Cars come in many shapes and sizes, each designed for different purposes. 
              Below's a brief overview of the main types available for rental.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 mx-10">
            {carTypes.map((car) => (
              <div 
                key={car.id} 
                className="bg-gray-50 border border-gray-200 rounded-xl p-6 flex flex-col items-center relative cursor-pointer transition-all duration-300 hover:shadow-lg hover:border-yellow-400 hover:-translate-y-2"
              >
                <img 
                  src={car.image} 
                  alt={car.name} 
                  className="w-32 h-20 object-cover rounded-lg mb-4 -mt-14"
                />
                <h6 className="font-bold text-lg mb-1">{car.name}</h6>
                <span className="text-gray-500 text-sm">{car.count}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="bg-blue-900 text-white py-16 mx-8 md:mx-15 lg:mx-15 rounded-2xl">
          <div className="container mx-auto rounded-3xl p-6 md:p-12">
            <div className="flex flex-col lg:flex-row items-center gap-10">
              <div className="lg:w-1/2">
                <div>
                  <h3 className="text-3xl font-bold mb-6">WHY CHOOSE CARVEO?</h3>
                  <p className="mb-6">
                    Elevate Your Journey with CARVEO the epitome of elegance and convenience service. 
                    Are you seeking a sleek luxury vehicle for a grand entrance. 
                    {expanded && (
                      <span className="mt-2 block">
                        A spacious SUV for a Comfy getaway, or a refined sedan for effortless city cruising, 
                        we provide an exclusive fleet tailored to your needs. Enjoy seamless booking, 
                        impeccable customer service, and transparent pricing, ensuring every ride is as 
                        smooth as it is sophisticated. Elevate your journey—choose excellence, choose us. 
                        Book your perfect ride today!
                      </span>
                    )}
                  </p>
                  <button 
                    className="flex items-center border border-white rounded-lg px-4 py-2 hover:bg-white hover:text-blue-900 transition-colors duration-200"
                    onClick={toggleReadMore}
                  >
                    {expanded ? 'Show Less' : 'Read More'} 
                    {expanded ? <ArrowUp className="ml-2" /> : <ArrowDown className="ml-2" />}
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
                  {features.map((feature, index) => (
                    <div key={index} className="bg-blue-800 p-4 rounded-lg">
                      <h5 className="font-bold text-lg mb-2">{feature.title}</h5>
                      <p className="text-sm">{feature.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:w-1/2 flex justify-center">
                <img 
                  src={HeroImg2}
                  alt="Luxury car"
                  className="rounded-3xl w-full max-w-md object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="container mx-auto px-4 py-16">
          <div className="grid gap-5 mx-8 md:mx-15 lg:mx-15">
            <h1 className="text-4xl font-bold text-center mb-8">ABOUT CARVEO</h1>
            
            <div className="prose prose-lg mx-auto">
              <p className="text-lg text-gray-700 mb-6">
                CARVEO was founded with a simple mission: to provide exceptional car rental experiences 
                that combine luxury, convenience, and affordability. Since our establishment, we've been 
                committed to helping our customers drive their dream cars without compromise.
              </p>
              
              <h2 className="text-2xl font-semibold mt-10 mb-4">Our Story</h2>
              <p className="text-gray-700 mb-6">
                Starting as a small local rental service with just three vehicles, CARVEO has grown into 
                a premium car rental provider with a diverse fleet of over 200 vehicles. Our journey began 
                when our founder, John Davis, recognized a gap in the market for high-quality rental 
                vehicles that didn't break the bank.
              </p>
              
              <h2 className="text-2xl font-semibold mt-10 mb-4">Our Values</h2>
              <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2">
                <li><strong>Customer First:</strong> We prioritize your satisfaction above all else</li>
                <li><strong>Quality Assurance:</strong> Every vehicle in our fleet undergoes rigorous maintenance checks</li>
                <li><strong>Transparency:</strong> No hidden fees or surprise charges</li>
                <li><strong>Innovation:</strong> Continuously improving our services and fleet</li>
              </ul>
            </div>
          </div>
        </section>


        {/* Contact Section */}
        <section id="contact" className="container mx-auto px-4 py-16">
          <div className="grid gap-5 mx-8 md:mx-15 lg:mx-15">
            <h1 className="text-4xl font-bold text-center mb-8">CONTACT US</h1>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div>
                <h2 className="text-2xl font-semibold mb-6">GET IN TOUCH</h2>
                
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="bg-blue-100 p-3 rounded-full mr-4">
                      <GeoAlt className="w-6 h-6 text-blue-800" />
                    </div>
                    <div>
                      <h3 className="font-semibold">Address</h3>
                      <p className="text-gray-600">6 Goods Yard Street, VC 12345</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="bg-blue-100 p-3 rounded-full mr-4">
                      <Telephone className="w-6 h-6 text-blue-800" />
                    </div>
                    <div>
                      <h3 className="font-semibold">Phone</h3>
                      <p className="text-gray-600">(+234) 7044629606</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="bg-blue-100 p-3 rounded-full mr-4">
                      <Envelope className="w-6 h-6 text-blue-800" />
                    </div>
                    <div>
                      <h3 className="font-semibold">Email</h3>
                      <p className="text-gray-600">ifeanyichristopher63@gmail.com</p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-10">
                  <h3 className="font-semibold mb-4">BUSINESS HOURS</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex justify-between">
                      <span>Monday - Friday</span>
                      <span>8:00 AM - 8:00 PM</span>
                    </li>
                    <li className="flex justify-between">
                      <span>Saturday</span>
                      <span>9:00 AM - 6:00 PM</span>
                    </li>
                    <li className="flex justify-between">
                      <span>Sunday</span>
                      <span>10:00 AM - 4:00 PM</span>
                    </li>
                  </ul>
                </div>
              </div>
              
              <div>
                <h2 className="text-2xl font-semibold mb-6">SEND US A MESSAGE</h2>
                
                <form ref={contactFormRef} onSubmit={handleContactSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <input
                      type="text"
                      id="name"
                      name="user_name"  
                      value={contactData.user_name}  
                      onChange={handleContactChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      name="user_email"
                      value={contactData.user_email}  
                      onChange={handleContactChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      name="user_phone"  
                      value={contactData.user_phone}  
                      onChange={handleContactChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={contactData.subject}
                      onChange={handleContactChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      rows="5"
                      value={contactData.message}
                      onChange={handleContactChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    ></textarea>
                  </div>
                  
                  <button
                    type="submit"
                    className="w-full bg-blue-900 text-white py-3 px-6 rounded-md hover:bg-blue-800 transition-colors duration-200"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-blue-900 text-white py-12 mt-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <img className='w-40' src={LogoImg} alt="CARVEO Logo" />
              <p className="text-gray-300">
                Your premium car rental service for all occasions. Drive your dream with us.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">QUICK LINKS</h4>
              <ul className="space-y-2">
                <li><a href="#home" className="text-gray-300 hover:text-yellow-400 transition-colors">Home</a></li>
                <li><a href="#about" className="text-gray-300 hover:text-yellow-400 transition-colors">About</a></li>
                <li><a href="#contact" className="text-gray-300 hover:text-yellow-400 transition-colors">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">SERVICES</h4>
              <ul className="space-y-2">
                <li><a href="#local-pickup" className="text-gray-300 hover:text-yellow-400 transition-colors">Local Pick-up</a></li>
                <li><a href="#international-pickup" className="text-gray-300 hover:text-yellow-400 transition-colors">International Pick-up</a></li>
                <li><a href="#luxury-cars" className="text-gray-300 hover:text-yellow-400 transition-colors">Luxury Cars</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">CONTACT INFO</h4>
              <address className="text-gray-300 not-italic">
                <p>6 Goods Yard Street, VC 12345</p>
                <p className="mt-2">Phone: (+234) 7044629606</p>
                <p>Email: ifeanyichristopher63@gmail.com</p>
              </address>
            </div>
          </div>
          
          <div className="border-t border-blue-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; {new Date().getFullYear()} CARVEO Car Rentals. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default CarRentalWebsite;