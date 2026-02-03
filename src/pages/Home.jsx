import React from "react";
import { Link } from "react-router-dom";
import ResumeImage from "../assets/Images/Resumeimage.jpg";

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col">

      {/* Navbar */}
      <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-600">ResumeBuilder</h1>

        <div className="space-x-6">
          <a href="#contact" className="text-gray-700 hover:text-blue-600">
            Contact Us
          </a>
          <Link
            to="/login"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Login
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between px-8 py-16 bg-gray-50">
        <div className="max-w-xl">
          <h2 className="text-4xl font-bold mb-4">
            Build your professional resume in minutes
          </h2>
          <p className="text-gray-600 mb-6">
            ResumeBuilder helps you create modern and job-ready resumes using
            simple forms and ready-made templates. Download your resume as a
            PDF and apply with confidence.
          </p>
          <Link
            to="/login"
            className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700"
          >
            Get Started
          </Link>
        </div>

        <img
          src={`${ResumeImage}`}
          alt="resume preview"
          className="mt-10 md:mt-0 max-w-100 rounded shadow"
        />
      </section>

      <section className="px-8 py-16">
        <h3 className="text-3xl font-bold text-center mb-10">
          How to use ResumeBuilder
        </h3>

        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div className="p-6 border rounded-lg">
            <img
              src="https://via.placeholder.com/200"
              className="mx-auto mb-4"
              alt="step1"
            />
            <h4 className="font-semibold text-xl mb-2">1. Create account</h4>
            <p className="text-gray-600">
              Login or register to start building your resume.
            </p>
          </div>

          <div className="p-6 border rounded-lg">
            <img
              src="https://via.placeholder.com/200"
              className="mx-auto mb-4"
              alt="step2"
            />
            <h4 className="font-semibold text-xl mb-2">2. Fill your details</h4>
            <p className="text-gray-600">
              Enter personal info, skills, education and projects using simple
              forms.
            </p>
          </div>

          <div className="p-6 border rounded-lg">
            <img
              src="https://via.placeholder.com/200"
              className="mx-auto mb-4"
              alt="step3"
            />
            <h4 className="font-semibold text-xl mb-2">3. Download resume</h4>
            <p className="text-gray-600">
              Preview your resume and download it instantly as a PDF.
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-8 py-16 bg-gray-50">
        <h3 className="text-3xl font-bold text-center mb-10">
          Why use our application?
        </h3>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded shadow">
            <h4 className="font-semibold text-lg mb-2">
              Easy & fast resume creation
            </h4>
            <p className="text-gray-600">
              Create a professional resume without any design skills.
            </p>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <h4 className="font-semibold text-lg mb-2">
              Modern templates
            </h4>
            <p className="text-gray-600">
              Clean and ATS-friendly resume layouts.
            </p>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <h4 className="font-semibold text-lg mb-2">
              Secure data
            </h4>
            <p className="text-gray-600">
              Your resume data is stored safely and privately.
            </p>
          </div>
        </div>
      </section>

      {/* Contact section */}
      <section id="contact" className="px-8 py-16">
        <h3 className="text-3xl font-bold text-center mb-6">Contact Us</h3>
        <p className="text-center text-gray-600 max-w-xl mx-auto">
          Have questions about ResumeBuilder?  
          Feel free to contact us for support and feedback.
        </p>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-auto">
        <div className="px-8 py-10 grid md:grid-cols-3 gap-8">

          <div>
            <h4 className="font-semibold text-lg mb-2">ResumeBuilder</h4>
            <p className="text-gray-400">
              A simple MERN based resume builder application developed to help
              users build job-ready resumes.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-2">Quick Links</h4>
            <ul className="text-gray-400 space-y-2">
              <li><Link to="/login">Login</Link></li>
              <li><a href="#contact">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-2">Follow me</h4>
            <div className="flex space-x-4 text-gray-400">
              <a
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                GitHub
              </a>
              <a
                href="https://linkedin.com/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                LinkedIn
              </a>
              <a
                href="#"
                className="hover:text-white"
              >
                Portfolio
              </a>
            </div>
          </div>

        </div>

        <div className="text-center text-gray-500 py-4 border-t border-gray-700">
          © {new Date().getFullYear()} ResumeBuilder. All rights reserved.
        </div>
      </footer>

    </div>
  );
};

export default Home;
