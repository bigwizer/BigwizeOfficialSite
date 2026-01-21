import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, X, Loader2, AlertCircle } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [showToast, setShowToast] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg(null);

    try {
      // Use relative path '/api/contact'.
      // In development, Vite proxy forwards this to http://localhost:5000/api/contact
      // In production, the Express server handles this route directly.
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formState),
      });

      // Check if response is JSON
      const contentType = response.headers.get("content-type");
      let data;
      if (contentType && contentType.indexOf("application/json") !== -1) {
        data = await response.json();
      } else {
        // Fallback if backend returns non-JSON error (e.g. 404 HTML)
        throw new Error(`Server error: ${response.status} ${response.statusText}`);
      }

      if (response.ok && data.success) {
        // Success
        setFormState({ name: '', email: '', subject: '', message: '' });
        setShowToast(true);
        setTimeout(() => {
          setShowToast(false);
        }, 5000);
      } else {
        // Server responded with an error
        throw new Error(data.message || 'Failed to send message.');
      }
    } catch (err: any) {
      console.error('Submission Error:', err);
      let message = 'Unable to connect to the server. Please try again later.';
      
      if (err.message.includes('Failed to fetch')) {
        message = 'Could not connect to the backend server. If you are running locally, please ensure "node server.js" is running on port 5000.';
      } else if (err.message) {
        message = err.message;
      }
      
      setErrorMsg(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen py-16 relative">
      {/* Success Toast Notification */}
      {showToast && (
        <div className="fixed bottom-4 right-4 md:bottom-8 md:right-8 z-50 animate-fade-in-up max-w-md w-full px-4 md:px-0">
          <div className="bg-white rounded-lg shadow-2xl border border-slate-100 border-l-4 border-l-green-500 p-6 flex gap-4 items-start ring-1 ring-black/5">
            <div className="shrink-0 pt-0.5">
              <CheckCircle className="h-6 w-6 text-green-500" />
            </div>
            <div className="flex-1">
              <h3 className="text-base font-bold text-slate-900">Message Sent Successfully</h3>
              <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                Thank you for contacting BigWize. Our team has received your inquiry and will respond within 24 hours.
              </p>
            </div>
            <button
              onClick={() => setShowToast(false)}
              className="shrink-0 -mt-1 -mr-1 p-1 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-all"
            >
              <span className="sr-only">Close</span>
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-slate-900">Contact Us</h1>
          <p className="mt-4 text-xl text-slate-600">
            Get in touch with our team to discuss your project.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8 h-fit">
            <h2 className="text-2xl font-bold text-slate-900 mb-8">Contact Information</h2>
            <div className="space-y-8">
              <div className="flex items-start">
                <div className="bg-brand-50 p-3 rounded-full">
                  <Mail className="h-6 w-6 text-brand-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-bold text-slate-900 uppercase tracking-wide">Email</p>
                  <p className="text-slate-600 mt-1 break-all font-medium">{CONTACT_INFO.email}</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-brand-50 p-3 rounded-full">
                  <Phone className="h-6 w-6 text-brand-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-bold text-slate-900 uppercase tracking-wide">Phone</p>
                  <p className="text-slate-600 mt-1 font-medium">{CONTACT_INFO.phone}</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-brand-50 p-3 rounded-full">
                  <MapPin className="h-6 w-6 text-brand-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-bold text-slate-900 uppercase tracking-wide">Office</p>
                  <p className="text-slate-600 mt-1 font-medium">B-128-Sector-2, Noida,  India</p>
                </div>
              </div>
            </div>
            
            <div className="mt-12 p-6 bg-slate-50 rounded-xl border border-slate-200">
              <h3 className="text-brand-700 font-bold mb-2">Support Hours</h3>
              <p className="text-sm text-slate-600">
                Our support team is available 24/7 for critical technical support.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg border border-slate-200 p-8 md:p-10">
            <h2 className="text-2xl font-bold text-slate-900 mb-8">Send us a Message</h2>
            
            {errorMsg && (
              <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4 flex items-start">
                <AlertCircle className="h-5 w-5 text-red-600 mt-0.5 mr-3 shrink-0" />
                <p className="text-red-700 text-sm">{errorMsg}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    required
                    disabled={isSubmitting}
                    value={formState.name}
                    onChange={(e) => setFormState({...formState, name: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-colors placeholder-slate-400 disabled:opacity-50 disabled:cursor-not-allowed"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    required
                    disabled={isSubmitting}
                    value={formState.email}
                    onChange={(e) => setFormState({...formState, email: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-colors placeholder-slate-400 disabled:opacity-50 disabled:cursor-not-allowed"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-slate-700 mb-2">Subject</label>
                <input
                  type="text"
                  id="subject"
                  required
                  disabled={isSubmitting}
                  value={formState.subject}
                  onChange={(e) => setFormState({...formState, subject: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-colors placeholder-slate-400 disabled:opacity-50 disabled:cursor-not-allowed"
                  placeholder="Project Inquiry"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">Message</label>
                <textarea
                  id="message"
                  rows={6}
                  required
                  disabled={isSubmitting}
                  value={formState.message}
                  onChange={(e) => setFormState({...formState, message: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-colors placeholder-slate-400 disabled:opacity-50 disabled:cursor-not-allowed"
                  placeholder="Tell us about your project requirements..."
                ></textarea>
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto inline-flex justify-center items-center px-8 py-3.5 border border-transparent text-base font-bold rounded-full text-white bg-brand-600 hover:bg-brand-700 shadow-lg shadow-brand-500/25 transition-all hover:-translate-y-1 disabled:opacity-70 disabled:hover:translate-y-0 disabled:hover:shadow-none disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <Send className="ml-2 h-4 w-4" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;