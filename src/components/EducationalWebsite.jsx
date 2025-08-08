import { useState } from 'react';
import { 
  BookOpen, 
  Users, 
  Award, 
  CheckCircle, 
  Mail, 
  Phone, 
  MapPin, 
  Star 
} from 'lucide-react';
// Assuming you have a global CSS file for styles

const EducationalWebsite = () => {
  const [currentSection, setCurrentSection] = useState('home');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    course: '',
    experience: '',
    motivation: '',
    agreeToTerms: false
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const courses = [
    { id: 'web-dev', name: 'Full Stack Web Development', duration: '6 months', price: '₹45,000' },
    { id: 'data-science', name: 'Data Science & Analytics', duration: '8 months', price: '₹55,000' },
    { id: 'mobile-dev', name: 'Mobile App Development', duration: '5 months', price: '₹40,000' },
    { id: 'ai-ml', name: 'Artificial Intelligence & ML', duration: '10 months', price: '₹65,000' }
  ];

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) newErrors.phone = 'Phone number must be 10 digits';
    if (!formData.course) newErrors.course = 'Please select a course';
    if (!formData.motivation.trim()) newErrors.motivation = 'Please tell us your motivation';
    if (!formData.agreeToTerms) newErrors.agreeToTerms = 'You must agree to terms and conditions';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setFormSubmitted(true);
      // In a real app, you'd send this data to your backend
      console.log('Form submitted:', formData);
    }
  };

  const NavBar = () => (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-2">
            <BookOpen className="h-8 w-8 text-blue-600" />
            <span className="text-2xl font-bold text-gray-800">EduTech Pro</span>
          </div>
          <div className="hidden md:flex space-x-8">
            {['home', 'courses', 'about', 'apply'].map((section) => (
              <button
                key={section}
                onClick={() => setCurrentSection(section)}
                className={`capitalize px-3 py-2 rounded-md transition-colors ${
                  currentSection === section 
                    ? 'bg-blue-600 text-white' 
                    : 'text-gray-700 hover:bg-blue-50'
                }`}
              >
                {section === 'apply' ? 'Apply Now' : section}
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );

  const HomeSection = () => (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Transform Your Future with 
            <span className="block text-yellow-300">Professional Skills</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90">
            Join thousands of students who have launched successful careers through our industry-leading courses
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => setCurrentSection('courses')}
              className="bg-yellow-400 text-gray-900 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-yellow-300 transform hover:scale-105 transition-all"
            >
              Explore Courses
            </button>
            <button 
              onClick={() => setCurrentSection('apply')}
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-gray-900 transition-colors"
            >
              Apply Now
            </button>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            {[
              { number: '15,000+', label: 'Students Graduated', icon: Users },
              { number: '95%', label: 'Job Placement Rate', icon: Award },
              { number: '4.8/5', label: 'Average Rating', icon: Star }
            ].map((stat, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                <stat.icon className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <div className="text-4xl font-bold text-gray-900 mb-2">{stat.number}</div>
                <div className="text-gray-600 text-lg">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">Why Choose EduTech Pro?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Expert Instructors', desc: 'Learn from industry professionals with 10+ years experience' },
              { title: 'Live Projects', desc: 'Work on real-world projects to build your portfolio' },
              { title: 'Job Assistance', desc: 'Dedicated placement support and career guidance' },
              { title: 'Flexible Learning', desc: 'Online and offline modes with flexible timings' }
            ].map((feature, index) => (
              <div key={index} className="text-center p-6">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const CoursesSection = () => (
    <div className="py-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">Our Popular Courses</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {courses.map((course) => (
            <div key={course.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-6 text-white">
                <h3 className="text-2xl font-bold mb-2">{course.name}</h3>
                <div className="flex justify-between items-center">
                  <span className="bg-white bg-opacity-20 px-3 py-1 rounded-full text-sm">
                    {course.duration}
                  </span>
                  <span className="text-2xl font-bold">{course.price}</span>
                </div>
              </div>
              <div className="p-6">
                <ul className="space-y-3 mb-6">
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                    <span>Comprehensive curriculum</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                    <span>Hands-on projects</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                    <span>Industry certification</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                    <span>Lifetime support</span>
                  </li>
                </ul>
                <button
                  onClick={() => {
                    setFormData(prev => ({ ...prev, course: course.id }));
                    setCurrentSection('apply');
                  }}
                  className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                >
                  Enroll Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const AboutSection = () => (
    <div className="py-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-8 text-gray-900">About EduTech Pro</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We are a leading educational technology company dedicated to bridging the gap between 
            academic learning and industry requirements. Our mission is to empower students with 
            practical skills that make them job-ready.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-3xl font-bold mb-6 text-gray-900">Our Story</h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Founded in 2018, EduTech Pro has been at the forefront of professional education. 
              We started with a simple belief: everyone deserves access to quality education 
              that translates into real career opportunities.
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Today, we have trained over 15,000 students across various domains including 
              technology, data science, and digital marketing. Our alumni work in top companies 
              like TCS, Infosys, Google, Microsoft, and many startups.
            </p>
            <div className="flex items-center space-x-6">
              <div className="flex items-center">
                <Mail className="h-5 w-5 text-blue-600 mr-2" />
                <span className="text-gray-700">info@edutechpro.com</span>
              </div>
              <div className="flex items-center">
                <Phone className="h-5 w-5 text-blue-600 mr-2" />
                <span className="text-gray-700">+91 98765 43210</span>
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-br from-blue-100 to-purple-100 p-8 rounded-xl">
            <h4 className="text-2xl font-bold mb-6 text-gray-900">Our Values</h4>
            <div className="space-y-4">
              {[
                'Quality education for everyone',
                'Practical, industry-relevant curriculum',
                'Continuous learning and innovation',
                'Student success is our success'
              ].map((value, index) => (
                <div key={index} className="flex items-center">
                  <CheckCircle className="h-6 w-6 text-blue-600 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const ApplicationSection = () => {
    if (formSubmitted) {
      return (
        <div className="py-16 min-h-screen flex items-center justify-center">
          <div className="max-w-2xl mx-auto px-4 text-center">
            <div className="bg-white rounded-xl shadow-lg p-12">
              <CheckCircle className="h-20 w-20 text-green-500 mx-auto mb-6" />
              <h2 className="text-3xl font-bold mb-4 text-gray-900">Application Submitted!</h2>
              <p className="text-xl text-gray-600 mb-8">
                Thank you for your interest in EduTech Pro. We'll review your application and 
                get back to you within 24 hours.
              </p>
              <div className="bg-gray-50 rounded-lg p-6 mb-8">
                <h3 className="font-semibold text-gray-900 mb-4">What's Next?</h3>
                <ol className="text-left space-y-2 text-gray-600">
                  <li>1. Application review (24 hours)</li>
                  <li>2. Counselor will contact you</li>
                  <li>3. Course orientation session</li>
                  <li>4. Begin your learning journey!</li>
                </ol>
              </div>
              <button
                onClick={() => {
                  setFormSubmitted(false);
                  setFormData({
                    firstName: '', lastName: '', email: '', phone: '',
                    course: '', experience: '', motivation: '', agreeToTerms: false
                  });
                  setCurrentSection('home');
                }}
                className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Back to Home
              </button>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="py-16 min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-gray-900">Apply for Your Course</h2>
            <p className="text-xl text-gray-600">
              Take the first step towards your dream career. Fill out the form below to get started.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-lg p-8">
            <div className="space-y-6">
              {/* Personal Information */}
              <div>
                <h3 className="text-2xl font-semibold mb-6 text-gray-900">Personal Information</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      First Name *
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                        errors.firstName ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="Enter your first name"
                    />
                    {errors.firstName && (
                      <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                        errors.lastName ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="Enter your last name"
                    />
                    {errors.lastName && (
                      <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Contact Information */}
              <div>
                <h3 className="text-2xl font-semibold mb-6 text-gray-900">Contact Information</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                        errors.email ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="Enter your email"
                    />
                    {errors.email && (
                      <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                        errors.phone ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="Enter your phone number"
                    />
                    {errors.phone && (
                      <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Course Selection */}
              <div>
                <h3 className="text-2xl font-semibold mb-6 text-gray-900">Course Details</h3>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Select Course *
                    </label>
                    <select
                      name="course"
                      value={formData.course}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                        errors.course ? 'border-red-500' : 'border-gray-300'
                      }`}
                    >
                      <option value="">Choose a course</option>
                      {courses.map((course) => (
                        <option key={course.id} value={course.id}>
                          {course.name} - {course.duration} - {course.price}
                        </option>
                      ))}
                    </select>
                    {errors.course && (
                      <p className="text-red-500 text-sm mt-1">{errors.course}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Previous Experience
                    </label>
                    <select
                      name="experience"
                      value={formData.experience}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select your experience level</option>
                      <option value="beginner">Beginner (0-1 years)</option>
                      <option value="intermediate">Intermediate (1-3 years)</option>
                      <option value="advanced">Advanced (3+ years)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Why do you want to join this course? *
                    </label>
                    <textarea
                      name="motivation"
                      value={formData.motivation}
                      onChange={handleInputChange}
                      rows="4"
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                        errors.motivation ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="Tell us about your goals and motivation..."
                    />
                    {errors.motivation && (
                      <p className="text-red-500 text-sm mt-1">{errors.motivation}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Terms and Conditions */}
              <div className="border-t pt-6">
                <div className="flex items-start">
                  <input
                    type="checkbox"
                    name="agreeToTerms"
                    checked={formData.agreeToTerms}
                    onChange={handleInputChange}
                    className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label className="ml-3 text-sm text-gray-700">
                    I agree to the{' '}
                    <span className="text-blue-600 hover:underline cursor-pointer">
                      Terms and Conditions
                    </span>{' '}
                    and{' '}
                    <span className="text-blue-600 hover:underline cursor-pointer">
                      Privacy Policy
                    </span>
                    . I consent to receiving communication about courses and updates. *
                  </label>
                </div>
                {errors.agreeToTerms && (
                  <p className="text-red-500 text-sm mt-1 ml-7">{errors.agreeToTerms}</p>
                )}
              </div>

              {/* Submit Button */}
              <div className="flex justify-center pt-6">
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-12 py-4 rounded-lg font-semibold text-lg hover:bg-blue-700 transform hover:scale-105 transition-all focus:ring-4 focus:ring-blue-300"
                >
                  Submit Application
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    );
  };

  const renderSection = () => {
    switch (currentSection) {
      case 'home': return <HomeSection />;
      case 'courses': return <CoursesSection />;
      case 'about': return <AboutSection />;
      case 'apply': return <ApplicationSection />;
      default: return <HomeSection />;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <NavBar />
      {renderSection()}
      
      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-6">
                <BookOpen className="h-8 w-8 text-blue-400" />
                <span className="text-2xl font-bold">EduTech Pro</span>
              </div>
              <p className="text-gray-400 leading-relaxed">
                Empowering students with industry-relevant skills for successful careers in technology.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><span className="hover:text-white cursor-pointer transition-colors">Courses</span></li>
                <li><span className="hover:text-white cursor-pointer transition-colors">About Us</span></li>
                <li><span className="hover:text-white cursor-pointer transition-colors">Apply Now</span></li>
                <li><span className="hover:text-white cursor-pointer transition-colors">Contact</span></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
              <div className="space-y-3 text-gray-400">
                <div className="flex items-center">
                  <Mail className="h-4 w-4 mr-2" />
                  <span>info@edutechpro.com</span>
                </div>
                <div className="flex items-center">
                  <Phone className="h-4 w-4 mr-2" />
                  <span>+91 98765 43210</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="h-4 w-4 mr-2" />
                  <span>Bangalore, Karnataka</span>
                </div>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
              <p className="text-gray-400 mb-4">Stay updated with our latest courses and offers</p>
              <div className="flex space-x-4">
                {['Facebook', 'Twitter', 'LinkedIn', 'Instagram'].map((social) => (
                  <span key={social} className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold cursor-pointer hover:bg-blue-700 transition-colors">
                    {social[0]}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 EduTech Pro. All rights reserved. | Privacy Policy | Terms of Service</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default EducationalWebsite;