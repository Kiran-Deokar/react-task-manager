import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext.jsx';
import { useRouter } from '../hooks/useRouter.js';
import { useToast } from '../contexts/ToastContext.jsx';
import { Button } from '../components/ui/Button.jsx';
import { Input } from '../components/ui/Input.jsx';

export function LoginPage() {
  const { login } = useAuth();
  const { navigate } = useRouter();
  const { addToast } = useToast();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const errs = {};
    if (!email.trim()) errs.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(email)) errs.email = 'Enter a valid email';

    if (!password) errs.password = 'Password is required';

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const res = await login(email, password); // { user, token }

      addToast('Welcome back, ' + res.user.name, 'success');
      navigate('/dashboard');

    } catch (err) {
      addToast(err.message || 'Login failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-surface-50 relative overflow-hidden">
      
      {/* Background */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary-100 rounded-full blur-3xl opacity-30 -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent-100 rounded-full blur-3xl opacity-30 translate-x-1/2 translate-y-1/2"></div>

      <div className="relative z-10 w-full max-w-md p-6">
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl border border-surface-200/50 shadow-soft p-8">

          {/* Header */}
          <div className="flex flex-col items-center mb-8 text-center">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 shadow-soft flex items-center justify-center text-white mb-4">
              <i className="fa-solid fa-bolt text-2xl"></i>
            </div>
            <h1 className="text-2xl font-bold text-surface-900">Welcome Back</h1>
            <p className="text-sm text-text-muted mt-2">
              Enter your credentials to access your account
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              label="Email"
              type="email"
              placeholder="admin@task-manager.com"
              icon="fa-envelope"
              value={email}
              onInput={e => setEmail(e.target.value)}
              error={errors.email}
            />

            <Input
              label="Password"
              type="password"
              placeholder="••••••••"
              icon="fa-lock"
              value={password}
              onInput={e => setPassword(e.target.value)}
              error={errors.password}
            />

            <Button type="submit" className="w-full shadow-glow" loading={loading}>
              Sign In
            </Button>
          </form>

          {/* Real API Example Credentials */}
          <div className="mt-6 bg-surface-50 rounded-xl p-4 border border-surface-100">
            <p className="text-xs font-semibold text-text-muted mb-2 text-center">
              <i className="fa-solid fa-info-circle mr-1"></i> Test Credentials
            </p>

            <button
              onClick={() => {
                setEmail('admin@task-manager.com');
                setPassword('admin123');
              }}
              className="w-full text-left text-xs font-mono bg-white border border-surface-200 rounded-lg px-3 py-2 hover:border-primary-300"
            >
              admin@task-manager.com / admin123
            </button>
            <button
              onClick={() => {
                setEmail('demo1@task-manager.com');
                setPassword('123456');
              }}
              className="w-full text-left text-xs font-mono bg-white border border-surface-200 rounded-lg px-3 py-2 hover:border-primary-300"
            >
              demo1@task-manager.com / 123456
            </button>
          </div>
        </div>

        <p className="mt-8 text-center text-sm text-text-muted">
          Don't have an account?{' '}
          <a href="#" className="text-primary-600 font-semibold hover:text-primary-700">
            Sign up
          </a>
        </p>
      </div>
    </div>
  );
}