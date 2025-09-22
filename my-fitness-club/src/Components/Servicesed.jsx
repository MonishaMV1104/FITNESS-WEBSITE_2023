import React from "react";
import { Dumbbell, Users, Calendar, Heart } from "lucide-react";
import Navbar from "./Navbar";

const services = [
  {
    title: "Personal Training",
    icon: <Users className="h-12 w-12 mb-4 text-blue-500" />,
    details: "Tailored workout plans and personalized guidance to help you reach your fitness goals faster.",
    buttonText: "Learn More",
     link: '/Format'
  },
  {
    title: "Nutrition Planning",
    icon: <Heart className="h-12 w-12 mb-4 text-red-500" />,
    details: "Get personalized meal plans and nutritional guidance to complement your fitness routine.",
    buttonText: "Consult Now",
     link: '/Format'
  },
  {
    title: "Online Coaching",
    icon: <Dumbbell className="h-12 w-12 mb-4 text-yellow-500" />,
    details: "Access professional coaching and workout plans from anywhere, anytime.",
    buttonText: "Get Started",
     link: '/Format'
  },
  {
    title: "Fitness Assessments",
    icon: <Calendar className="h-12 w-12 mb-4 text-purple-500" />,
    details: "Regular assessments to track your progress and adjust your fitness plan accordingly.",
    buttonText: "Book Assessment",
     link: '/Format'
  },
];

const Servicesed = () => {
  return (
    <div className="flex flex-col min-h-screen  bg-gradient-to-r from-indigo-500 to-pink-300">
        <div>
            <Navbar/>
        </div>
      {/* Hero Section */}
      <div className=" text-black py-16 text-center">
        <h1 className="text-4xl font-bold">Our Fitness Services</h1>
        <p className="mt-4 text-lg text-gray-950 max-w-xl mx-auto">
          Discover our range of services designed to help you achieve your fitness goals and lead a healthier lifestyle.
        </p>
      </div>

      {/* Services Section */}
      <div className="bg-gradient-to-r from-indigo-200 to-pink-100 shadow-md py-16">
  <div className="max-w-screen-xl mx-auto px-6 grid grid-cols-0 sm:grid-cols-2 lg:grid-cols-4 gap-8">
    {services.map((service, index) => (
      <div
        key={index}
        className="bg-slate-200 p-6 rounded-lg shadow-md text-center h-full flex flex-col justify-between"
      >
        <div>
          {service.icon}
          <h3 className="text-xl font-semibold text-gray-800">{service.title}</h3>
          <p className="mt-4 text-gray-700">{service.details}</p>
        </div>
        
        {/* Wrap the button inside an <a> tag */}
        <a href={service.link} className="mt-4">
          <button className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700">
            {service.buttonText}
          </button>
        </a>
      </div>
    ))}
  </div>
</div>


      {/* CTA Section */}
      <div className=" text-black py-16 text-center">
        <h2 className="text-3xl font-bold">Start Your Fitness Journey Today</h2>
        <p className="mt-4 max-w-lg mx-auto text-gray-900">
          Join our community and transform your life with our expert-led fitness services.
        </p>
        <div className="mt-6 flex justify-center gap-4">
        <a href="/Format">
  <button className="bg-white text-black py-2 px-4 rounded hover:bg-gray-200">
    Get Started
  </button>
</a>

          <button className="border border-white py-2 px-4 rounded text-white hover:bg-white hover:text-black">
            Learn More
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-100 py-4 text-center text-sm text-gray-900">
        <p>© 2024 Fitness App. All rights reserved.</p>
        <nav className="mt-2 flex justify-center gap-4">
          <a className="hover:underline" href="/">
            Terms of Service
          </a>
          <a className="hover:underline" href="/">
            Privacy Policy
          </a>
        </nav>
      </footer>
    </div>
  );
};

export default Servicesed;


