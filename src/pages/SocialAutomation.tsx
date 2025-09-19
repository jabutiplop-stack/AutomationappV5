import React from 'react';
import { useTranslation } from 'react-i18next';
import Sidebar from '../components/Layout/Sidebar';
import { Share2, Calendar, BarChart3, Settings } from 'lucide-react';

const SocialAutomation: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="flex min-h-screen bg-gray-900">
      <Sidebar />
      
      <main className="flex-1 p-8 bg-gray-900">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">
            {t('socialAutomation')}
          </h1>
          <p className="text-gray-300">
            Automate your social media presence
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-gray-800 to-gray-700 rounded-xl shadow-lg p-6 border border-gray-600">
            <div className="flex items-center mb-4">
              <Share2 className="text-blue-600 mr-3" size={24} />
              <h2 className="text-xl font-semibold text-white">Social Channels</h2>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold text-sm mr-3">
                    F
                  </div>
                  <span className="font-medium">Facebook</span>
                </div>
                <span className="text-green-600 text-sm">Connected</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-sky-50 rounded-lg">
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-sky-500 rounded-full flex items-center justify-center text-white font-semibold text-sm mr-3">
                    T
                  </div>
                  <span className="font-medium">Twitter</span>
                </div>
                <span className="text-green-600 text-sm">Connected</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-pink-50 rounded-lg">
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-pink-500 rounded-full flex items-center justify-center text-white font-semibold text-sm mr-3">
                    I
                  </div>
                  <span className="font-medium">Instagram</span>
                </div>
                <span className="text-yellow-600 text-sm">Pending</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center mb-4">
              <Calendar className="text-green-600 mr-3" size={24} />
              <h2 className="text-xl font-semibold text-gray-900">Scheduled Posts</h2>
            </div>
            <div className="space-y-4">
              <div className="p-4 border border-gray-200 rounded-lg">
                <p className="font-medium text-gray-900 mb-2">Product Launch Announcement</p>
                <p className="text-sm text-gray-600 mb-2">Scheduled for: Today, 2:00 PM</p>
                <div className="flex space-x-2">
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">Facebook</span>
                  <span className="px-2 py-1 bg-sky-100 text-sky-800 text-xs rounded">Twitter</span>
                </div>
              </div>
              <div className="p-4 border border-gray-200 rounded-lg">
                <p className="font-medium text-gray-900 mb-2">Weekly Newsletter</p>
                <p className="text-sm text-gray-600 mb-2">Scheduled for: Tomorrow, 9:00 AM</p>
                <div className="flex space-x-2">
                  <span className="px-2 py-1 bg-pink-100 text-pink-800 text-xs rounded">Instagram</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center mb-4">
              <BarChart3 className="text-purple-600 mr-3" size={24} />
              <h2 className="text-xl font-semibold text-gray-900">Analytics</h2>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Total Reach</span>
                <span className="font-semibold text-gray-900">125,430</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Engagement Rate</span>
                <span className="font-semibold text-green-600">4.2%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Total Posts</span>
                <span className="font-semibold text-gray-900">89</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Growth Rate</span>
                <span className="font-semibold text-blue-600">+12.5%</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center mb-4">
              <Settings className="text-orange-600 mr-3" size={24} />
              <h2 className="text-xl font-semibold text-gray-900">Automation Settings</h2>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-700">Auto-post to all channels</span>
                <input type="checkbox" className="rounded text-blue-600" defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-700">Schedule optimization</span>
                <input type="checkbox" className="rounded text-blue-600" defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-700">Content curation</span>
                <input type="checkbox" className="rounded text-blue-600" />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-700">Analytics reports</span>
                <input type="checkbox" className="rounded text-blue-600" defaultChecked />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default SocialAutomation;