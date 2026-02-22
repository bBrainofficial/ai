import { supabase } from '../../services/supabase';

export const LoginPage = (): JSX.Element => {
  const loginDemo = async (): Promise<void> => {
    await supabase.auth.signInWithPassword({
      email: 'demo@example.com',
      password: 'password'
    });
  };

  return (
    <div className="rounded-lg bg-white p-6 shadow-sm">
      <h1 className="mb-4 text-xl font-semibold">Login (Email or Phone)</h1>
      <button className="rounded bg-black px-4 py-2 text-white" onClick={loginDemo} type="button">
        Demo Login
      </button>
    </div>
  );
};

export const RegisterPage = (): JSX.Element => (
  <div className="rounded-lg bg-white p-6 shadow-sm">
    <h1 className="text-xl font-semibold">Register</h1>
    <p className="mt-2 text-gray-600">Fields: first_name, last_name, phone, email, password.</p>
  </div>
);

export const ResetPasswordPage = (): JSX.Element => (
  <div className="rounded-lg bg-white p-6 shadow-sm">
    <h1 className="text-xl font-semibold">Reset Password</h1>
    <p className="mt-2 text-gray-600">Reset link is sent via email.</p>
  </div>
);
