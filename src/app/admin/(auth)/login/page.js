'use client';

import Container from "../../../homePageComponent/components/Container";
import Button from "../../../homePageComponent/components/Button";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
    const router = useRouter();

    const initalValues = { email: '', password: '' };

    const [formData, setFormData] = useState(initalValues);
    const [error, setError] = useState('');
    const [isSuccess, setIsSuccess] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }))
        setError((prevError) => ({
            ...prevError,
            [name]: '',
        }));
    }

    const handleValidation = () => {
        const { email, password } = formData;
        let isValid = true;
        let errorMessages = {};

        if (!email) {
            errorMessages.email = 'Email is required';
            isValid = false;
        }
        if (!password) {
            errorMessages.password = 'Password is required';
            isValid = false;
        }
        setError(errorMessages);
        return isValid;
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        const isValid = handleValidation();

        if (!isValid) {
            return;
        }

        try{
            setIsSuccess(true);
            const response = await fetch('/api/admin/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            const result = await response.json();

            if (!response.ok) {
                setError({ submit: result.message || 'Login failed' });
                return;
            }

            setFormData(initalValues);
            router.push('/admin/dashboard');
        } catch (error) {
            console.error('Error during login:', error);
        } finally {
            setIsSuccess(false);
        }
    };

  return (
    <main className="min-h-screen bg-[#ffffff] text-[#000000]">
      <div className="flex min-h-screen items-center justify-center px-4 py-12">
        <Container size="md" className="w-full">
          <div className="overflow-hidden rounded-[8px] border border-[#e4e4e7] bg-white shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)]">
            <div className="border-b border-[#e4e4e7] px-6 py-5 sm:px-8 text-center">
              <p className="text-[12px] uppercase tracking-[0.18em] text-[#575757]">
                Admin access
              </p>
              <h1 className="mt-2 text-[28px] font-normal tracking-[-0.04em] text-[#000000] sm:text-[32px]">
                Login
              </h1>
              {error.submit && (
                <p className="text-right mt-1 text-[12px] text-[#ff0000]">{error.submit}</p>
              )}
            </div>

            <form className="space-y-6 p-6 sm:p-8" onSubmit={handleSubmit}>
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-[14px] font-medium text-[#000000]"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="name@company.com"
                  className="w-full rounded-[8px] border border-[#e4e4e7] bg-white px-4 py-3 text-[14px] text-[#000000] placeholder:text-[#9f9f9f] outline-none transition-all duration-200 hover:border-[#c0c0c0] focus:border-[#000000] focus:ring-2 focus:ring-[#000000] focus:ring-offset-2"
                  value={formData.email}
                  onChange={handleChange}
                  aria-invalid={Boolean(error.email)}
                  aria-describedby={error.email ? "email-error" : undefined}
                />
                {error.email && (
                  <p id="email-error" className="mt-1 text-[12px] text-[#ff0000]">{error.email}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-[14px] font-medium text-[#000000]"
                >
                  Password
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  className="w-full rounded-[8px] border border-[#e4e4e7] bg-white px-4 py-3 text-[14px] text-[#000000] placeholder:text-[#9f9f9f] outline-none transition-all duration-200 hover:border-[#c0c0c0] focus:border-[#000000] focus:ring-2 focus:ring-[#000000] focus:ring-offset-2"
                  value={formData.password}
                  onChange={handleChange}
                  aria-invalid={Boolean(error.password)}
                  aria-describedby={error.password ? "password-error" : undefined}
                />
                {error.password && (
                  <p id="password-error" className="mt-1 text-[12px] text-[#ff0000]">{error.password}</p>
                )}
              </div>

              <Button type="submit" className="w-full" disabled={isSuccess}>
                {isSuccess ? 'Logging in...' : 'Login'}
              </Button>
            </form>
          </div>
        </Container>
      </div>
    </main>
  );
}