import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import toast from 'react-hot-toast';
import Sidebar from '../../components/Layout/Sidebar';
import { usersAPI, User, CreateUserData, UpdateUserData } from '../../lib/api';
import { Plus, Edit, Trash2, Save, X } from 'lucide-react';


interface UserFormData {
  email: string;
  password: string;
  first_name: string;
  last_name: string;
  role: 'user' | 'admin';
  social_automation_access: boolean;
  mail_agent_access: boolean;
}

const UserManagement: React.FC = () => {
  const { t } = useTranslation();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);

  const schema = yup.object().shape({
    email: yup.string().email('Invalid email').required('Email is required'),
    password: yup.string().min(6, 'Password must be at least 6 characters'),
    first_name: yup.string().required('First name is required'),
    last_name: yup.string().required('Last name is required'),
    role: yup.string().oneOf(['user', 'admin']).required('Role is required'),
    social_automation_access: yup.boolean(),
    mail_agent_access: yup.boolean(),
  });

  const { register, handleSubmit, formState: { errors }, reset, setValue } = useForm<UserFormData>({
    resolver: yupResolver(schema),
    defaultValues: {
      role: 'user',
      social_automation_access: false,
      mail_agent_access: false,
    },
  });

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await usersAPI.getAll();
      setUsers(response.users || []);
    } catch (error) {
      console.error('Error fetching users:', error);
      toast.error('Error fetching users');
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (data: UserFormData) => {
    try {
      if (editingUser) {
        // Update existing user
        const updateData: UpdateUserData = {
          first_name: data.first_name,
          last_name: data.last_name,
          role: data.role,
          social_automation_access: data.social_automation_access,
          mail_agent_access: data.mail_agent_access,
        };
        
        await usersAPI.update(editingUser.id, updateData);
        toast.success(t('userUpdated'));
      } else {
        // Create new user
        const createData: CreateUserData = {
          email: data.email,
          password: data.password,
          first_name: data.first_name,
          last_name: data.last_name,
          role: data.role,
          social_automation_access: data.social_automation_access,
          mail_agent_access: data.mail_agent_access,
        };
        
        await usersAPI.create(createData);
        toast.success(t('userCreated'));
      }

      setShowAddForm(false);
      setEditingUser(null);
      reset();
      fetchUsers();
    } catch (error) {
      console.error('Error saving user:', error);
      const errorMessage = (error as any)?.response?.data?.error || 'Error saving user';
      toast.error(errorMessage);
    }
  };

  const handleEdit = (user: User) => {
    setEditingUser(user);
    setValue('first_name', user.profile.first_name);
    setValue('last_name', user.profile.last_name);
    setValue('role', user.profile.role);
    setValue('social_automation_access', user.profile.social_automation_access);
    setValue('mail_agent_access', user.profile.mail_agent_access);
    setShowAddForm(true);
  };

  const handleDelete = async (userId: string) => {
    if (!confirm('Are you sure you want to delete this user?')) return;

    try {
      await usersAPI.delete(userId);
      toast.success(t('userDeleted'));
      fetchUsers();
    } catch (error) {
      console.error('Error deleting user:', error);
      const errorMessage = (error as any)?.response?.data?.error || 'Error deleting user';
      toast.error(errorMessage);
    }
  };

  const handleCancel = () => {
    setShowAddForm(false);
    setEditingUser(null);
    reset();
  };

  if (loading) {
    return (
      <div className="flex min-h-screen bg-gray-900">
        <Sidebar />
        <div className="flex-1 flex items-center justify-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-600"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-900">
      <Sidebar />
      
      <main className="flex-1 p-8 bg-gray-900">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">
              {t('userManagement')}
            </h1>
            <p className="text-gray-300">
              Manage users and their permissions
            </p>
          </div>
          <button
            onClick={() => setShowAddForm(true)}
            className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-300 transform hover:scale-105"
          >
            <Plus size={20} />
            <span>{t('addUser')}</span>
          </button>
        </div>

        {/* Add/Edit User Form */}
        {showAddForm && (
          <div className="bg-gradient-to-br from-gray-800 to-gray-700 rounded-xl shadow-lg p-6 mb-8 border border-gray-600">
            <h2 className="text-xl font-semibold text-white mb-4">
              {editingUser ? t('editUser') : t('addUserTitle')}
            </h2>
            
            <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {!editingUser && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      {t('email')}
                    </label>
                    <input
                      type="email"
                      {...register('email')}
                      className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors text-white placeholder-gray-400"
                    />
                    {errors.email && (
                      <p className="mt-2 text-sm text-red-600">{errors.email.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      {t('password')}
                    </label>
                    <input
                      type="password"
                      {...register('password')}
                      className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors text-white placeholder-gray-400"
                    />
                    {errors.password && (
                      <p className="mt-2 text-sm text-red-600">{errors.password.message}</p>
                    )}
                  </div>
                </>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  {t('firstName')}
                </label>
                <input
                  type="text"
                  {...register('first_name')}
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors text-white placeholder-gray-400"
                />
                {errors.first_name && (
                  <p className="mt-2 text-sm text-red-600">{errors.first_name.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  {t('lastName')}
                </label>
                <input
                  type="text"
                  {...register('last_name')}
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors text-white placeholder-gray-400"
                />
                {errors.last_name && (
                  <p className="mt-2 text-sm text-red-600">{errors.last_name.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  {t('role')}
                </label>
                <select
                  {...register('role')}
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors text-white"
                >
                  <option value="user">{t('user')}</option>
                  <option value="admin">{t('admin')}</option>
                </select>
              </div>

              <div className="col-span-1 md:col-span-2">
                <h3 className="text-lg font-medium text-white mb-4">{t('permissions')}</h3>
                <div className="space-y-4">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      {...register('social_automation_access')}
                      className="rounded border-gray-600 text-purple-600 shadow-sm focus:border-purple-300 focus:ring focus:ring-purple-200 focus:ring-opacity-50 bg-gray-700"
                    />
                    <span className="ml-2 text-sm text-gray-300">
                      {t('socialAutomationAccess')}
                    </span>
                  </label>
                  
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      {...register('mail_agent_access')}
                      className="rounded border-gray-600 text-purple-600 shadow-sm focus:border-purple-300 focus:ring focus:ring-purple-200 focus:ring-opacity-50 bg-gray-700"
                    />
                    <span className="ml-2 text-sm text-gray-300">
                      {t('mailAgentAccess')}
                    </span>
                  </label>
                </div>
              </div>

              <div className="col-span-1 md:col-span-2 flex space-x-4">
                <button
                  type="submit"
                  className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-300 transform hover:scale-105"
                >
                  <Save size={20} />
                  <span>{editingUser ? t('save') : t('createUser')}</span>
                </button>
                <button
                  type="button"
                  onClick={handleCancel}
                  className="flex items-center space-x-2 px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-all duration-300 transform hover:scale-105"
                >
                  <X size={20} />
                  <span>{t('cancel')}</span>
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Users List */}
        <div className="bg-gradient-to-br from-gray-800 to-gray-700 rounded-xl shadow-lg overflow-hidden border border-gray-600">
          <div className="px-6 py-4 border-b border-gray-600">
            <h2 className="text-xl font-semibold text-white">{t('userList')}</h2>
          </div>
          
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-600">
              <thead className="bg-gray-700">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    {t('name')}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    {t('role')}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    {t('socialAutomation')}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    {t('mailAgent')}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    {t('actions')}
                  </th>
                </tr>
              </thead>
              <tbody className="bg-gray-800 divide-y divide-gray-600">
                {users.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-700">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-white">
                        {user.profile.first_name} {user.profile.last_name}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        user.profile.role === 'admin' 
                          ? 'bg-red-100 text-red-800' 
                          : 'bg-blue-100 text-blue-800'
                      }`}>
                        {user.profile.role === 'admin' ? t('admin') : t('user')}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        user.profile.social_automation_access
                          ? 'bg-green-100 text-green-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {user.profile.social_automation_access ? 'Yes' : 'No'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        user.profile.mail_agent_access
                          ? 'bg-green-100 text-green-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {user.profile.mail_agent_access ? 'Yes' : 'No'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleEdit(user)}
                          className="text-blue-400 hover:text-blue-300 p-1 hover:bg-blue-900 rounded transition-colors"
                        >
                          <Edit size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(user.id)}
                          className="text-red-400 hover:text-red-300 p-1 hover:bg-red-900 rounded transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

export default UserManagement;