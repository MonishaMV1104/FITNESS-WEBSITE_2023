import React from 'react';
import Navbar from './Navbar';
import Teammemder from '../Image/Teammemder.jpg';
import Teammemder1 from '../Image/teammember1.jpg';
import Teammemder3 from '../Image/Teammembers3.jpg';
import ClientTestimonials from '../Image/ClientTestimonials.jpg';
import ClientTestimonials1 from '../Image/ClientTestimonials1.jpg';
import ClientTestimonials2 from '../Image/ClientTestimonials2.jpg';


const ourteams = [
  { 
    name: "Sarah Johnson", 
    specialty: "Yoga & Pilates", 
    experience: "8 years", 
    rating: 4.9, 
    image:  Teammemder
  },
  { 
    name: "Mike Thompson", 
    specialty: "Strength Training", 
    experience: "12 years", 
    rating: 4.8, 
    image:  Teammemder1
  },
  { 
    name: "David Rodriguez", 
    specialty: "CrossFit", 
    experience: "10 years", 
    rating: 4.9, 
    image: Teammemder3 
  }]
 
const Client=[{
  name: "Sarah Johnson", 
  specialty: "Yoga & Pilates", 
  image:  ClientTestimonials
  },{
    name: "Sarah Johnson", 
    specialty: "Gym",  
    image:  ClientTestimonials1
  },{
    name: "Sarah Johnson", 
    specialty: "Yoga ", 
    image:  ClientTestimonials2
  }]


const AboutUs = () => {
  return (
    <div className="flex flex-col min-h-screen   bg-gradient-to-r from-indigo-500 to-pink-300">

      <Navbar/>
      <div className="flex flex-col  items-ceneter gap-5 py-16  text-center ">
        
        <h2 className="text-5xl font-semibold mb-4 ">Our Story</h2>
        <p className="text-lg text-gray-800 mb-6">
          Our fitness journey began with a shared passion for wellness and a vision to help others live healthier lives. 
          <br/>From humble beginnings, we've grown into a vibrant community...
        </p>
        
        <div className='bg-black text-zinc-50 p-6'>
        <h3 className="text-4xl font-semibold mb-2">Mission & Vision</h3>
        <p className="text-lg  mb-4">
          Our mission is to empower individuals to lead healthier, more active lives through accessible fitness resources.
          <br/> We believe in inclusivity and mental wellness, helping you transform both physically and emotionally.
        </p>
        </div>
      </div>

      {/* Meet Our Team Section */}
      <div className="py-16 bg-white text-center">
        <h2 className="text-3xl font-semibold mb-8">Meet Our our Teams</h2>
        <div className="flex flex-wrap justify-center gap-8">
          {ourteams.map((trainer, index) => (
            <div key={index} className="w-full md:w-1/3 lg:w-1/4 bg-gray-100 p-4 rounded-lg shadow-md">
              <img 
                src={trainer.image} 
                alt={trainer.name} 
                className="w-32 h-32 mx-auto rounded-full mb-4" 
              />
              <h3 className="text-xl font-semibold">{trainer.name}</h3>
              <p className="text-gray-600">{trainer.specialty}</p>
              <p className="text-gray-600">Experience: {trainer.experience}</p>
              <p className="text-yellow-500 font-semibold">Rating: {trainer.rating} ⭐</p>
            </div>
          ))}
        </div>
        </div>


      {/* What Makes Us Different Section */}
      <div className="py-16  text-center text-white ">
      <div className='bg-black p-5'>
      <h2 className="text-3xl font-bold mb-4">What Makes Us Different</h2>
        <p className="text-lg   mb-6">
          We focus on creating personalized training plans and fostering a strong sense of community.
          <br/> Our holistic approach combines fitness, nutrition, and mental wellness.
        </p>
      </div>
      <div className="p-5">
      <h3 className="text-4xl text-black font-semibold mb-4">Client Success Stories</h3>
      <p className="text-lg text-gray-700 mb-6">
        “Thanks to this program, I’ve lost 20 pounds and gained confidence. The our Teams are amazing!”
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Client.map((client, index) => (
          <div key={index} className="bg-white shadow-md rounded-lg p-4">
            <img
              src={client.image}
              alt={client.name}
              className="w-full  h-55 object-cover rounded-t-lg"
            />
            <div className="mt-4">
              <h4 className="text-xl font-bold">{client.name}</h4>
              <p className="text-gray-600">{client.specialty}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
       
      </div>

      {/* Our Approach Section */}
      <div className="py-16 bg-slate-900  text-center">
        <h2 className="text-5xl text-purple-200 font-semibold mb-4">Our Approach</h2>
        <h3 className="text-3xl text-purple-400 font-semibold mb-2">Philosophy</h3>
        <p className="text-lg text-gray-200 mb-6">
          We believe in evidence-based training and a body-positive approach to fitness,
          <br/> prioritizing your mental and physical well-being.
        </p>
        <h3 className="text-2xl font-semibold text-purple-400 mb-2">Training Programs</h3>
        <p className="text-lg text-gray-200 mb-6">
          We offer virtual classes, one-on-one coaching, and 
          <br/>fitness challenges to suit every fitness level and goal.
        </p>
        <h3 className="text-2xl font-semibold text-purple-400 mb-2">Sustainability & Wellness</h3>
        <p className="text-lg text-gray-200">
          Our commitment to sustainability is reflected in our 
          <br/>eco-friendly products and a holistic approach to health.
        </p>
      </div>

      {/* Social Proof & Recognition Section */}
      <div className="py-16 bg-gray-100 text-center">

        <div>
        <h2 className="text-5xl font-bold mb-4">Recognition & Community</h2>
        <p className="text-lg text-gray-700 mb-6">
          We’ve been featured in several wellness blogs and have received numerous awards for our innovative fitness programs.
        </p>
        <ul className="list-disc text-2lg text-gray-700 ml-8 space-y-2">
          <p>Awarded "Best Fitness Program" by Fitness Magazine</p>
          <p>Featured in Wellness Daily</p>
        </ul>
        </div>

      </div>

      {/* Call to Action Section */}
      <div className="py-16 bg-green-600 text-white text-center">
        <h2 className="text-3xl font-semibold mb-4">Join Our Community</h2>
        <p className="text-lg mb-6">
          Get started today with a free trial! Sign up for our newsletter, follow us on social media, or book a session now.
        </p>
        <a href='/Format'>
        <button className="bg-white text-green-600 px-6 py-3 rounded-lg text-lg hover:bg-gray-200">Get Started</button>
        </a>
      </div>

    </div>
  );
}

export default AboutUs;
