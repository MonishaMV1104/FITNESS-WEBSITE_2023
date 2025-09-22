import React from 'react';
// import yoga from '../Image/yoga.png';
import FitnessClasses from '../Image/Fitness Classes.jpg';
import NutritionalGuidance from '../Image/Nutritional Guidance.jpg';
import PersonalTraining from '../Image/Personal Training.jpg';
import SpecialPrograms from '../Image/Special Programs.jpg';
import Navbar from '../Components/Navbar';

const Home = () => {
  const services = [
    { title: 'Fitness Classes', img: FitnessClasses, link: '/Format' },
    { title: 'Personal Training', img: PersonalTraining, link: '/Format' },
    { title: 'Nutritional Guidance', img: NutritionalGuidance, link: '/Format' },
    { title: 'Special Programs', img: SpecialPrograms, link: '/Format' },
  ];

  return (
    <div className="min-h-screen w-full flex flex-col">
        <div>
            <Navbar/>
        </div>
      {/* Hero Section */}
      <div className="w-screen bg-gradient-to-r from-indigo-700 to-pink-500 text-white py-16">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center">
        <div className="md:w-1/2 text-center">
            <h1 className="text-5xl font-bold leading-tight mb-4">
                Elevate Your Wellness, <br />
            <span className="text-5xl text-yellow-300">Transform Your Life.</span>
            </h1>
        <p className="text-lg">
            Discover our fitness studio and unlock your best self through customized programs, expert training, and community support.
        </p>
        </div>
 {/* <div className="md:w-3/3 mt-8 md:mt-0">
            <img 
              src={yoga} 
              alt="Yoga and Fitness" 
              className="rounded-lg shadow-lg w-full h-auto" 
            />
          </div> */}
         
        </div>
      </div>

      {/* Services Section */}
      <div className="py-16 bg-gradient-to-b from-pink-300 to-purple-700 text-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">OUR SERVICES</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden text-black">
                <img src={service.img} alt={service.title} className="h-40 w-full object-cover" />
                <div className="p-4 text-center">
                  <h3 className="text-xl font-bold">{service.title}</h3>
                  <a 
                    href={service.link} 
                    className="text-blue-500 hover:underline mt-2 block"
                  >
                    See More
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-600 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h4 className="text-xl font-bold">Fitness Studio</h4>
              <p>123 Fitness Street, Healthyville, FT 12345</p>
              <p>Phone: (123) 456-7890</p>
            </div>
            <div>
              <h4 className="text-xl font-bold">Connect with us</h4>
              <p>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:underline">Facebook</a> |{' '}
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:underline">Twitter</a> |{' '}
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:underline">Instagram</a>
              </p>
            </div>
            <div>
              <h4 className="text-xl font-bold">Working Hours</h4>
              <p>Mon - Fri: 6am - 10pm</p>
              <p>Sat - Sun: 8am - 8pm</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
