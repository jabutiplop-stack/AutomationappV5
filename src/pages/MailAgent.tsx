import React from 'react';
import { useTranslation } from 'react-i18next';
import Sidebar from '../components/Layout/Sidebar';
import { Mail, Send, Inbox, Archive, Users, BarChart3 } from 'lucide-react';

const MailAgent: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="flex min-h-screen bg-gray-900">
      <Sidebar />
      
      <main className="flex-1 p-8 bg-gray-900">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">
            {t('mailAgent')}
          </h1>
          <p className="text-gray-300">
            Manage email campaigns and automation
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-to-br from-gray-800 to-gray-700 rounded-xl shadow-lg p-6 border border-gray-600">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-300 mb-1">Total Emails</p>
                <p className="text-2xl font-bold text-white">12,345</p>
              </div>
              <Mail className="text-blue-600" size={24} />
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Sent Today</p>
                <p className="text-2xl font-bold text-gray-900">1,234</p>
              </div>
              <Send className="text-green-600" size={24} />
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Open Rate</p>
                <p className="text-2xl font-bold text-gray-900">24.5%</p>
              </div>
              <Inbox className="text-purple-600" size={24} />
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Click Rate</p>
                <p className="text-2xl font-bold text-gray-900">5.2%</p>
              </div>
              <BarChart3 className="text-orange-600" size={24} />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center mb-4">
              <Send className="text-blue-600 mr-3" size={24} />
              <h2 className="text-xl font-semibold text-gray-900">Recent Campaigns</h2>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">Newsletter #45</p>
                  <p className="text-sm text-gray-600">Sent 2 hours ago</p>
                </div>
                <span className="text-green-600 text-sm">Delivered</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">Product Update</p>
                  <p className="text-sm text-gray-600">Sent yesterday</p>
                </div>
                <span className="text-blue-600 text-sm">Processing</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">Welcome Series</p>
                  <p className="text-sm text-gray-600">Sent 3 days ago</p>
                </div>
                <span className="text-purple-600 text-sm">Completed</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center mb-4">
              <Users className="text-green-600 mr-3" size={24} />
              <h2 className="text-xl font-semibold text-gray-900">Subscriber Lists</h2>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">Newsletter Subscribers</p>
                  <p className="text-sm text-gray-600">Active subscribers</p>
                </div>
                <span className="font-semibold text-gray-900">8,456</span>
              </div>
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">Product Updates</p>
                  <p className="text-sm text-gray-600">Product announcements</p>
                </div>
                <span className="font-semibold text-gray-900">5,234</span>
              </div>
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">VIP Members</p>
                  <p className="text-sm text-gray-600">Premium subscribers</p>
                </div>
                <span className="font-semibold text-gray-900">1,123</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center mb-4">
              <Archive className="text-purple-600 mr-3" size={24} />
              <h2 className="text-xl font-semibold text-gray-900">Automation Rules</h2>
            </div>
            <div className="space-y-4">
              <div className="p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <p className="font-medium text-gray-900">Welcome Email Sequence</p>
                  <span className="text-green-600 text-sm">Active</span>
                </div>
                <p className="text-sm text-gray-600">Triggered when user subscribes</p>
              </div>
              <div className="p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <p className="font-medium text-gray-900">Abandoned Cart Recovery</p>
                  <span className="text-green-600 text-sm">Active</span>
                </div>
                <p className="text-sm text-gray-600">Sent 24 hours after cart abandonment</p>
              </div>
              <div className="p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <p className="font-medium text-gray-900">Re-engagement Campaign</p>
                  <span className="text-orange-600 text-sm">Paused</span>
                </div>
                <p className="text-sm text-gray-600">Targets inactive subscribers</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center mb-4">
              <BarChart3 className="text-orange-600 mr-3" size={24} />
              <h2 className="text-xl font-semibold text-gray-900">Performance Metrics</h2>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Delivery Rate</span>
                <span className="font-semibold text-green-600">98.5%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Open Rate</span>
                <span className="font-semibold text-blue-600">24.5%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Click Rate</span>
                <span className="font-semibold text-purple-600">5.2%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Unsubscribe Rate</span>
                <span className="font-semibold text-red-600">0.8%</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default MailAgent;