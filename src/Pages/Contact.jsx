import React, { useState } from 'react';
import { MapPin, Phone, Mail, Send, Facebook, Twitter, Instagram, Clock } from 'lucide-react';
import backendDev from '../assets/backendDev.png';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Add your form submission logic here
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className='w-full bg-gray-50 py-2 pb-10'>
      <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8'>
        
        {/* Page Header */}
        <div className='text-center mb-8'>
          <h1 className='text-4xl md:text-4xl font-bold text-gray-800 mb-4'>
            Get In Touch
          </h1>
          <p className='text-gray-600 text-lg max-w-2xl mx-auto'>
            Have questions? Send us a message and we'll respond as soon as possible.
          </p>
        </div>

        {/* Main Contact Section */}
        <div 
          className='relative rounded-2xl overflow-hidden shadow-2xl bg-cover bg-center'
          style={{ backgroundImage: `url(${backendDev})` }}
        >
          {/* Overlay */}
          <div className='absolute inset-0 bg-linear-to-r from-black/70 to-black/50'></div>

          <div className='relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 p-8 md:p-12'>
            
            {/* Contact Information */}
            <div className='space-y-3'>
              <div className='bg-white rounded-xl shadow-lg p-4 space-y-2'>
                <h2 className='text-2xl md:text-3xl font-bold text-gray-800 mb-6 flex items-center gap-2'>
                  <span className='w-1 h-8 bg-blue-500 rounded'></span>
                  Contact Information
                </h2>

                {/* Location */}
                <div className='flex items-start gap-4 group hover:bg-blue-50 p-4 rounded-lg transition-colors'>
                  <div className='shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-500 transition-colors'>
                    <MapPin size={24} className='text-blue-600 group-hover:text-white transition-colors' />
                  </div>
                  <div>
                    <h3 className='font-semibold text-gray-800 mb-1'>Visit Us</h3>
                    <p className='text-gray-600 text-sm leading-relaxed'>
                      Marché Central, 100m à gauche de la pharmacie du soleil, Ndokoti Douala
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className='flex items-start gap-4 group hover:bg-blue-50 p-4 rounded-lg transition-colors'>
                  <div className='shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-500 transition-colors'>
                    <Phone size={24} className='text-blue-600 group-hover:text-white transition-colors' />
                  </div>
                  <div>
                    <h3 className='font-semibold text-gray-800 mb-1'>Call Us</h3>
                    <p className='text-gray-600 text-sm'>+237 681 541 283</p>
                    <p className='text-gray-600 text-sm'>+237 690 123 456</p>
                  </div>
                </div>

                {/* Email */}
                <div className='flex items-start gap-4 group hover:bg-blue-50 p-4 rounded-lg transition-colors'>
                  <div className='shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-500 transition-colors'>
                    <Mail size={24} className='text-blue-600 group-hover:text-white transition-colors' />
                  </div>
                  <div>
                    <h3 className='font-semibold text-gray-800 mb-1'>Email Us</h3>
                    <p className='text-gray-600 text-sm'>example1@gmail.com</p>
                    <p className='text-gray-600 text-sm'>support@marketo.com</p>
                  </div>
                </div>

                {/* Business Hours */}
                <div className='flex items-start gap-4 group hover:bg-blue-50 p-4 rounded-lg transition-colors'>
                  <div className='shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-500 transition-colors'>
                    <Clock size={24} className='text-blue-600 group-hover:text-white transition-colors' />
                  </div>
                  <div>
                    <h3 className='font-semibold text-gray-800 mb-1'>Business Hours</h3>
                    <p className='text-gray-600 text-sm'>Mon - Fri: 9:00 AM - 6:00 PM</p>
                    <p className='text-gray-600 text-sm'>Sat - Sun: 10:00 AM - 4:00 PM</p>
                  </div>
                </div>

                {/* Social Media */}
                <div className='pt-6 border-t border-gray-200'>
                  <h3 className='font-semibold text-gray-800 mb-4'>Follow Us</h3>
                  <div className='flex gap-3'>
                    <a href='#' className='w-10 h-10 bg-gray-100 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110 group'>
                      <Facebook size={20} className='text-gray-600 group-hover:text-white transition-colors' />
                    </a>
                    <a href='#' className='w-10 h-10 bg-gray-100 hover:bg-blue-400 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110 group'>
                      <Twitter size={20} className='text-gray-600 group-hover:text-white transition-colors' />
                    </a>
                    <a href='#' className='w-10 h-10 bg-gray-100 hover:bg-pink-600 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110 group'>
                      <Instagram size={20} className='text-gray-600 group-hover:text-white transition-colors' />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className='bg-white rounded-xl shadow-lg p-4'>
              <h2 className='text-2xl md:text-3xl font-bold text-gray-800 mb-6 flex items-center gap-2'>
                <span className='w-1 h-8 bg-blue-500 rounded'></span>
                Send Us a Message
              </h2>

              <div className='space-y-2'>
                {/* Name */}
                <div>
                  <label className='block text-sm font-semibold text-gray-700 mb-2'>
                    Your Name *
                  </label>
                  <input 
                    type='text' 
                    name='name'
                    value={formData.name}
                    onChange={handleChange}
                    placeholder='John Doe' 
                    required
                    className='w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:bg-white focus:outline-none transition-all duration-200'
                  />
                </div>

                {/* Email */}
                <div>
                  <label className='block text-sm font-semibold text-gray-700 mb-2'>
                    Your Email *
                  </label>
                  <input 
                    type='email' 
                    name='email'
                    value={formData.email}
                    onChange={handleChange}
                    placeholder='john@example.com' 
                    required
                    className='w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:bg-white focus:outline-none transition-all duration-200'
                  />
                </div>

                {/* Subject */}
                <div>
                  <label className='block text-sm font-semibold text-gray-700 mb-2'>
                    Subject *
                  </label>
                  <input 
                    type='text' 
                    name='subject'
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder='How can we help?' 
                    required
                    className='w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:bg-white focus:outline-none transition-all duration-200'
                  />
                </div>

                {/* Message */}
                <div>
                  <label className='block text-sm font-semibold text-gray-700 mb-2'>
                    Message *
                  </label>
                  <textarea 
                    name='message'
                    value={formData.message}
                    onChange={handleChange}
                    rows={6}
                    placeholder='Tell us more about your inquiry...'
                    required
                    className='w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:bg-white focus:outline-none transition-all duration-200 resize-none'
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button 
                  onClick={handleSubmit}
                  className='w-full py-4 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 flex items-center justify-center gap-2'
                >
                  <span>Send Message</span>
                  <Send size={20} />
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

export default Contact;