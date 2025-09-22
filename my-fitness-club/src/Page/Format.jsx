import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Format = () => {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [gender, setGender] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [contact, setContact] = useState("");
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const validateForm = () => {
    const newErrors = {};
    let isValid = true;
  
    if (!name.trim()) {
      newErrors.name = "Name is required";
      isValid = false;
    }
    if (!email.trim()) {
      newErrors.email = "Email is required";
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Email is invalid";
      isValid = false;
    } else if (email.includes("nomail")) {
      newErrors.email = 'Email cannot contain "nomail"';
      isValid = false;
    }
    if (!contact.trim()) {
      newErrors.contact = "Contact is required";
      isValid = false;
    } else if (!/^\d+$/.test(contact)) {
      newErrors.contact = "Contact must be a valid number";
      isValid = false;
    }
    if (!gender) {
      newErrors.gender = "Gender is required";
      isValid = false;
    }
    if (!height || height <= 0) {
      newErrors.height = "Height must be a positive number";
      isValid = false;
    }
    if (!weight || weight <= 0) {
      newErrors.weight = "Weight must be a positive number";
      isValid = false;
    }
  
    setErrors(newErrors);
    return isValid;
  };
  

  const handleSubmit = (event) => {
    event.preventDefault();
    if (validateForm()) {
      alert(
        `Name: ${name}, Email: ${email}, Contact: ${contact}, Height: ${height} cm, Weight: ${weight} kg, Gender: ${gender}`
      );
      navigate("/Home"); // Navigate to home page
    }
  };

  return (
    <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 min-h-screen flex items-center justify-center">
      <div className="w-1/2 mx-auto p-6 bg-white shadow-md rounded-md">
        <h1 className="text-2xl font-bold text-center mb-6">Form in React</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name Input */}
          <div>
            <label htmlFor="name" className="block text-gray-700 font-medium">
              Enter your name
            </label>
            <input
              type="text"
              placeholder="Enter your Name"
              name="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-2 border rounded-md focus:outline-none focus:ring focus:ring-blue-300"
            />
            {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
          </div>

          {/* Email Input */}
          <div>
            <label htmlFor="email" className="block text-gray-700 font-medium">
              Enter your Email
            </label>
            <input
              type="email"
              placeholder="Enter your Email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-2 border rounded-md focus:outline-none focus:ring focus:ring-blue-300"
            />
            {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
          </div>

          {/* Contact Input */}
          <div>
            <label htmlFor="contact" className="block text-gray-700 font-medium">
              Contact
            </label>
            <input
              type="text"
              placeholder="Enter phone #"
              name="contact"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              className="w-full p-2 border rounded-md focus:outline-none focus:ring focus:ring-blue-300"
            />
            {errors.contact && <p className="text-red-500 text-sm">{errors.contact}</p>}
          </div>

          {/* Gender Selection */}
          <div>
            <label htmlFor="gender" className="block text-gray-700 font-medium mb-2">
              Gender
            </label>
            <div className="flex items-center space-x-6">
              <label className="flex items-center">
                <input
                  type="radio"
                  name="gender"
                  value="Male"
                  checked={gender === "Male"}
                  onChange={(e) => setGender(e.target.value)}
                  className="mr-2 focus:ring focus:ring-blue-300"
                />
                Male
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="gender"
                  value="Female"
                  checked={gender === "Female"}
                  onChange={(e) => setGender(e.target.value)}
                  className="mr-2 focus:ring focus:ring-blue-300"
                />
                Female
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="gender"
                  value="Other"
                  checked={gender === "Other"}
                  onChange={(e) => setGender(e.target.value)}
                  className="mr-2 focus:ring focus:ring-blue-300"
                />
                Other
              </label>
            </div>
            {errors.gender && <p className="text-red-500 text-sm">{errors.gender}</p>}
          </div>

          {/* Height Input */}
          <div>
            <label className="block text-gray-700 font-medium">Height (cm):</label>
            <input
              type="number"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              className="w-full p-2 border rounded-md focus:outline-none focus:ring focus:ring-blue-300"
            />
            {errors.height && <p className="text-red-500 text-sm">{errors.height}</p>}
          </div>

          {/* Weight Input */}
          <div>
            <label className="block text-gray-700 font-medium">Weight (kg):</label>
            <input
              type="number"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              className="w-full p-2 border rounded-md focus:outline-none focus:ring focus:ring-blue-300"
            />
            {errors.weight && <p className="text-red-500 text-sm">{errors.weight}</p>}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-500 text-white p-3 rounded-md hover:bg-blue-600 focus:outline-none focus:ring focus:ring-blue-300"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default Format;
