import { useState } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/notifications/ToastProvider';
import { loginSchema } from '../lib/validation/schemas';
import { zodResolver } from '@hookform/resolvers/zod';
import EmailInput from '../components/ui/EmailInput';
import PasswordInput from '../components/ui/PasswordInput';
import Button from '../components/ui/Button';
import Checkbox from '../components/ui/Checkbox';
import { fadeInVariants, scaleVariants } from '../lib/animations';
import { FiZap, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';

const LoginPage = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();
  const { toast } = useToast();
  
  const methods = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const { setValue } = methods;

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    
    try {
      console.log('Submitting login with:', data);
      const result = await login(data.email, data.password);
      console.log('Login result:', result);
      
      if (result && result.success) {
        console.log('Login successful, navigating...');
        if (toast && toast.success) {
          toast.success('Đăng nhập thành công!', { title: 'Chào mừng trở lại' });
        }
        await new Promise(resolve => setTimeout(resolve, 300));
        navigate('/', { replace: true });
      } else {
        throw new Error('Login failed');
      }
    } catch (error) {
      console.error('Login error:', error);
      if (toast && toast.error) {
        toast.error(error.message || 'Đăng nhập thất bại. Vui lòng kiểm tra lại thông tin đăng nhập.');
      }
      setIsSubmitting(false);
    }
  };

  const useDemoCredentials = (role = 'admin') => {
    const credentials = {
      admin: { email: 'admin@test.com', password: '123456' },
      manager: { email: 'manager@test.com', password: '123456' },
      staff: { email: 'staff@test.com', password: '123456' },
    };
    const creds = credentials[role] || credentials.admin;
    setValue('email', creds.email);
    setValue('password', creds.password);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 overflow-hidden opacity-30">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-200 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-200 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center relative z-10">
        {/* Hero Section - Left (Desktop only) */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="hidden lg:block space-y-6"
        >
          <div className="space-y-4">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl shadow-lg"
            >
              <FiZap size={32} className="text-white" />
            </motion.div>
            <h1 className="text-4xl font-bold text-gray-900">
              EV Dealer Management
            </h1>
            <p className="text-xl text-gray-700 font-medium">
              Quản lý bán hàng EV chuyên nghiệp
            </p>
            <p className="text-gray-600 leading-relaxed">
              Hệ thống quản lý toàn diện cho đại lý xe điện, giúp bạn quản lý đơn hàng, khách hàng và báo cáo một cách hiệu quả.
            </p>
          </div>
          
          <div className="space-y-3 pt-4">
            {[
              { icon: <FiCheckCircle className="text-blue-500" />, text: 'Quản lý xe điện hiệu quả' },
              { icon: <FiCheckCircle className="text-blue-500" />, text: 'Theo dõi đơn hàng realtime' },
              { icon: <FiCheckCircle className="text-blue-500" />, text: 'Phân tích dữ liệu chi tiết' },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="flex items-center space-x-3"
              >
                {feature.icon}
                <span className="text-gray-700">{feature.text}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Login Form - Right */}
        <motion.div
          variants={scaleVariants}
          initial="hidden"
          animate="visible"
          className="w-full max-w-md mx-auto"
        >
          <motion.div
            variants={fadeInVariants}
            className="bg-white rounded-2xl shadow-form border border-gray-100 p-8 lg:p-10"
          >
            {/* Logo/Title */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-center mb-8"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl mb-4 shadow-lg"
              >
                <FiZap size={32} className="text-white" />
              </motion.div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Đăng Nhập
              </h2>
              <div className="w-12 h-1 bg-blue-500 rounded-full mx-auto mb-2" />
              <p className="text-sm text-gray-600">Truy cập vào hệ thống quản lý EV</p>
            </motion.div>

            {/* Demo Credentials */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mb-6 p-4 bg-blue-50 rounded-xl border border-blue-100"
            >
              <p className="text-sm font-semibold text-gray-700 mb-3">
                Demo Credentials:
              </p>
              <div className="space-y-2 text-xs mb-3">
                <motion.div
                  whileHover={{ scale: 1.02, x: 5 }}
                  className="p-2 bg-white rounded-lg border border-blue-200"
                >
                  <p className="font-semibold text-blue-700 mb-1">Admin (EVM Admin):</p>
                  <p className="text-gray-600">admin@test.com / 123456</p>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.02, x: 5 }}
                  className="p-2 bg-white rounded-lg border border-orange-200"
                >
                  <p className="font-semibold text-orange-700 mb-1">Manager (Dealer Manager):</p>
                  <p className="text-gray-600">manager@test.com / 123456</p>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.02, x: 5 }}
                  className="p-2 bg-white rounded-lg border border-green-200"
                >
                  <p className="font-semibold text-green-700 mb-1">Staff (Dealer Staff):</p>
                  <p className="text-gray-600">staff@test.com / 123456</p>
                </motion.div>
              </div>
              <div className="flex gap-2 flex-wrap">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    type="button"
                    variant="primary"
                    size="sm"
                    onClick={() => useDemoCredentials('admin')}
                  >
                    Admin
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => useDemoCredentials('manager')}
                  >
                    Manager
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => useDemoCredentials('staff')}
                  >
                    Staff
                  </Button>
                </motion.div>
              </div>
            </motion.div>

            {/* Login Form */}
            <FormProvider {...methods}>
              <motion.form
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                onSubmit={methods.handleSubmit(onSubmit)}
                className="space-y-5"
              >
                {/* Email Input */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email hoặc Tên đăng nhập <span className="text-red-500">*</span>
                  </label>
                  <EmailInput
                    id="email"
                    {...methods.register('email')}
                    placeholder="admin@evdealer.com"
                    error={!!methods.formState.errors.email}
                    className="bg-white border-gray-300 text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:ring-blue-500"
                  />
                  {methods.formState.errors.email && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="mt-1 text-sm text-red-600 flex items-center space-x-1"
                    >
                      <FiAlertCircle size={14} />
                      <span>{methods.formState.errors.email.message}</span>
                    </motion.p>
                  )}
                </div>

                {/* Password Input */}
                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                    Mật khẩu <span className="text-red-500">*</span>
                  </label>
                  <PasswordInput
                    id="password"
                    {...methods.register('password')}
                    placeholder="••••••••"
                    error={!!methods.formState.errors.password}
                    className="bg-white border-gray-300 text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:ring-blue-500"
                  />
                  {methods.formState.errors.password && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="mt-1 text-sm text-red-600 flex items-center space-x-1"
                    >
                      <FiAlertCircle size={14} />
                      <span>{methods.formState.errors.password.message}</span>
                    </motion.p>
                  )}
                </div>

                {/* Remember Me & Forgot Password */}
                <div className="flex items-center justify-between">
                  <Checkbox
                    id="remember"
                    label="Ghi nhớ tôi"
                    className="text-gray-700"
                  />
                  <a
                    href="#"
                    className="text-sm text-blue-600 hover:text-blue-700 hover:underline transition-colors"
                  >
                    Quên mật khẩu?
                  </a>
                </div>

                {/* Submit Button */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="pt-2"
                >
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    fullWidth
                    loading={isSubmitting}
                    disabled={isSubmitting}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-semibold"
                  >
                    {isSubmitting ? 'Đang đăng nhập...' : 'Đăng Nhập'}
                  </Button>
                </motion.div>
              </motion.form>
            </FormProvider>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default LoginPage;
