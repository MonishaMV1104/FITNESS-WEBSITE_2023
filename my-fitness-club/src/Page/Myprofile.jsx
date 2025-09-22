import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const MyProfile = () => {
  const [isEdit, setIsEdit] = useState(false);
  const [image, setImage] = useState(null);

  // Example user data (normally this would come from backend or localStorage)
  const userData = {
    name: 'John Doe',
    email: 'johndoe@example.com',
    phone: '123-456-7890',
    address: {
      line1: '123 Main St',
      line2: 'Apt 4B',
    },
    gender: 'Male',
    dob: '1990-01-01',
    image: 'https://via.placeholder.com/150',
  };

  const navigate = useNavigate();

  const handleSave = () => {
    // Simulate saving profile data (add actual save logic here)
    alert('Profile saved!');
    setIsEdit(false); // Toggle to non-edit mode
    navigate('/Home'); // Navigate to the home page after saving
  };

  return (
    <div className="max-w-3xl mx-auto p-4">
      {/* Profile Image Upload */}
      <label htmlFor="image">
        <div className="inline-block relative cursor-pointer mb-6">
          <img
            className="w-36 h-36 rounded-full object-cover border-2 border-gray-300"
            src={image ? URL.createObjectURL(image) : userData.image}
            alt="Profile"
          />
          <img
            className="w-10 h-10 absolute bottom-0 right-0 rounded-full bg-white p-2 border-2 border-gray-300 cursor-pointer"
            src={image ? '' : '/assets/upload_icon.png'} // Replace with your actual icon path
            alt="Upload Icon"
          />
        </div>
        <input
          onChange={(e) => setImage(e.target.files[0])}
          type="file"
          id="image"
          hidden
        />
      </label>

      {/* Name input */}
      {isEdit ? (
        <input
          className="bg-gray-100 text-3xl font-medium max-w-96 mt-4 p-2 rounded-lg"
          type="text"
          defaultValue={userData.name}
          // Handle name change logic
        />
      ) : (
        <p className="font-medium text-3xl text-neutral-800 mt-4">{userData.name}</p>
      )}

      <hr className="my-4 bg-gray-300 h-[1px] border-none" />

      {/* Contact Information */}
      <div>
        <p className="text-neutral-500 underline mt-3">CONTACT INFORMATION</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 mt-3 text-neutral-700">
          <div>
            <p className="font-medium">Email id:</p>
            <p className="text-blue-700">{userData.email}</p>
          </div>

          <div>
            <p className="font-medium">Phone:</p>
            {isEdit ? (
              <input
                className="bg-gray-100 max-w-full p-2 rounded-lg"
                type="text"
                defaultValue={userData.phone}
                // Handle phone change logic
              />
            ) : (
              <p className="text-blue-400">{userData.phone}</p>
            )}
          </div>

          <div className="col-span-2">
            <p className="font-medium">Address:</p>
            {isEdit ? (
              <div>
                <input
                  className="bg-gray-100 w-full p-2 rounded-lg mb-2"
                  type="text"
                  defaultValue={userData.address?.line1}
                  // Handle address line 1 change logic
                />
                <input
                  className="bg-gray-100 w-full p-2 rounded-lg"
                  type="text"
                  defaultValue={userData.address?.line2}
                  // Handle address line 2 change logic
                />
              </div>
            ) : (
              <p className="text-gray-500">
                {userData.address?.line1}
                <br />
                {userData.address?.line2}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Basic Information */}
      <div>
        <p className="text-neutral-500 underline mt-3">BASIC INFORMATION</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 mt-3 text-neutral-700">
          <div>
            <p className="font-medium">Gender:</p>
            {isEdit ? (
              <select
                className="bg-gray-100 w-full p-2 rounded-lg"
                value={userData.gender}
                // Handle gender change logic
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            ) : (
              <p className="text-gray-400">{userData.gender}</p>
            )}
          </div>

          <div>
            <p className="font-medium">Birthday</p>
            {isEdit ? (
              <input
                className="bg-gray-100 w-full p-2 rounded-lg"
                type="date"
                defaultValue={userData.dob}
                // Handle date of birth change logic
              />
            ) : (
              <p className="text-gray-400">{userData.dob}</p>
            )}
          </div>
        </div>
      </div>

      {/* Edit or Save Button */}
      <div className="mt-8">
        {isEdit ? (
          <button
            className="w-full py-2 px-6 bg-violet-600 text-white rounded-full hover:bg-violet-700 transition-all"
            onClick={handleSave} // Save and navigate to home
          >
            Save Information
          </button>
        ) : (
          <button
            className="w-full py-2 px-6 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-all"
            onClick={() => setIsEdit(true)} // Edit mode
          >
            Edit Profile
          </button>
        )}
      </div>
    </div>
  );
};

export default MyProfile;
