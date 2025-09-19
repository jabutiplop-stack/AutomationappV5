import React from 'react';
import { useTranslation } from 'react-i18next';
import Header from '../components/Layout/Header';
import Footer from '../components/Layout/Footer';

const About: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen flex flex-col bg-gray-900">
      <Header />
      
      <main className="flex-1 py-20 bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-white mb-6">
              {t('aboutUsTitle')}
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              {t('aboutUsContent')}
            </p>
          </div>
          
          <div className="bg-gradient-to-br from-gray-800 to-gray-700 rounded-xl shadow-lg p-8 border border-gray-600">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-semibold mb-4 text-white">Our Mission</h3>
                <p className="text-gray-300 leading-relaxed">
                  To provide secure, scalable, and user-friendly web applications that help businesses 
                  manage their operations efficiently while maintaining the highest security standards.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-semibold mb-4 text-white">Our Values</h3>
                <p className="text-gray-300 leading-relaxed">
                  We believe in transparency, security, and user-centric design. Every feature we build 
                  is designed with the end user in mind, ensuring intuitive and powerful experiences.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default About;