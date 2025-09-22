import React from 'react';
import Navbar from './Navbar';
import yoga from '../Image/LDtrainers.jpg';
import Trainers1 from '../Image/Trainers1.jpg';
import Trainers3 from '../Image/Trainers3.jpg';
import Trainers4 from '../Image/Trainers4.jpg';

const trainers = [
  { name: "Sarah Johnson", specialty: "Yoga & Pilates", experience: "8 years", rating: 4.9, image: yoga , link: '/Format'},
  { name: "Mike Thompson", specialty: "Strength Training", experience: "12 years", rating: 4.8, image: Trainers1, link: '/Format' },
  { name: "David Rodriguez", specialty: "CrossFit", experience: "10 years", rating: 4.9, image: Trainers3 , link: '/Format'},
  { name: "Lisa Patel", specialty: "Nutrition & Weight Loss", experience: "9 years", rating: 4.8, image: Trainers4 , link: '/Format'},
];

const plans = [
  {
    title: "Basic Fitness Plan",
    description: "Great for beginners",
    price: "$29/month",
    features: [
      "✅ Access to gym facilities",
      "✅ Basic fitness classes",
      "✅ Monthly health assessment",
    ],
     link: '/Format'
  },
  {
    title: "Pro Fitness Plan",
    description: "Ideal for fitness enthusiasts",
    price: "$49/month",
    features: [
      "✅ Unlimited group classes",
      "✅ Personalized workout plan",
      "✅ Nutrition consultation",
    ],
     link: '/Format'
  },
  {
    title: "Elite Fitness Plan",
    description: "For advanced fitness lovers",
    price: "$99/month",
    features: [
      "✅ Unlimited access to all facilities",
      "✅ Personal training sessions",
      "✅ Exclusive workshops and events",
    ],
     link: '/Format'
  },
];

const Trainers = () => {
  return (
    <div className="font-sans bg-gradient-to-r from-indigo-300 to-pink-200">
      <Navbar />

      <main className="py-10 px-4 sm:px-8">
        {/* Trainers Section */}
        <div>
          <h1 className="text-4xl font-bold text-center mb-12  shadow-2xl p-8 rounded-lg bg-gradient-to-r from-indigo-200 to-pink-100 
          ">Our Expert Fitness Trainers</h1>


<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
  {trainers.map((trainer, index) => (
    <div 
      key={index} 
      className="bg-white p-6 rounded-lg shadow-lg flex flex-col transform transition-transform duration-300 hover:scale-105"
    >
      <div className="bg-gray-100 p-4 rounded-t-lg">
        <h3 className="text-xl font-semibold">{trainer.name}</h3>
        <p className="text-gray-600">{trainer.specialty}</p>
      </div>
      <div className="flex-grow p-4">
        <img
          src={trainer.image}
          alt={`Trainer ${trainer.name}`}
          className="w-full h-64 object-cover rounded-lg mb-4"
        />
        <p className="text-sm text-gray-700"><strong>Experience:</strong> {trainer.experience}</p>
        <div className="flex items-center mt-2">
          <span className="text-yellow-500 mr-2">⭐</span>
          <span>{trainer.rating} / 5</span>
        </div>
      </div>
      <div className="text-center mt-4">
  <a href={trainer.link}> {/* Changed 'service.link' to 'trainer.link' */}
    <button className="bg-black text-white px-6 py-2 rounded-lg hover:bg-green-900 transition duration-300">
      Book your Trainer
    </button>
  </a>
</div>


    </div>
  ))}
</div>
 </div>

        {/* Offers Section */}
        <div className="mt-16">
          <h1 className="text-4xl font-bold text-center mb-12">Our Offers This Month</h1>
          <div className="flex flex-wrap justify-center gap-8 px-6 ">
            {plans.map((plan, index) => (
              <div className="bg-white p-6 rounded-lg shadow-md w-80 text-center  transform transition-transform duration-300 hover:scale-105">
                <h3 className="text-2xl font-semibold">{plan.title}</h3>
                <p className="text-gray-500 mb-4">{plan.description}</p>
                <h1 className="text-4xl font-bold mb-4">{plan.price}</h1>
                <ul className="list-none text-left mb-6">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="mb-2 text-sm text-gray-700">{feature}</li>
                  ))}
                </ul>
                <a href={plan.link}> {/* Changed 'plans.link' to 'plan.link' */}
  <button className="bg-black text-white py-2 px-6 rounded-lg hover:bg-gray-700 ">
    Join Now
  </button>
</a>

              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer Section */}
      <footer className="bg-gray-900 text-white py-10 mt-20">
        <div className="container mx-auto text-center">
          <h3 className="text-3xl font-semibold mb-4">FitnessTrainers</h3>
          <p className="mb-6">Find your perfect fitness match</p>
          <div className="flex justify-center gap-16 mb-6">
            <span className="text-lg font-semibold">100+ Expert Trainers</span>
            <span className="text-lg font-semibold">10,000+ Happy Clients</span>
          </div>
          <p className="text-lg">&copy; 2024 FitnessTrainers. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Trainers;
