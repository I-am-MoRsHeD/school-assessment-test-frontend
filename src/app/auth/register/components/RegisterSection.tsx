'use client'
import LoadingSpinner from '@/app/shared/LoadingSpinner';
import { useRegisterUserMutation } from '@/redux/api/userApi';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';

interface IForm {
    fullName: string;
    email: string;
    password: string;
}

const RegisterSection = () => {
    const [registerUser] = useRegisterUserMutation();
    const [loading, setLoading] = useState(false);
    const router = useRouter();
    const { register, handleSubmit, formState: { errors }, } = useForm<IForm>();

    const onSubmit = async (data: IForm) => {
        try {
            setLoading(true);
            const res = await registerUser(data);
            if (res?.data?.statusCode === 201) {
                localStorage.setItem('email', res.data?.data?.user?.email);
                router.push('/auth/verify-otp');
            }
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white rounded-[22px] px-3 lg:px-6 py-6 lg:py-9 w-[95%] md:w-[60%]">
            <div className="md:px-12 lg:px-24 text-center mb-4">
                <h5 className="text-black text-3xl font-bold mb-1.5">
                    Register
                </h5>
            </div>
            <div className='bg-white max-w-sm mx-auto p-4 shadow rounded-lg'>
                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="w-full max-w-sm bg-white p-6 rounded-lg shadow"
                >
                    {/* Full Name */}
                    <div className="mb-4">
                        <label className="block mb-1 font-medium">
                            Full Name
                        </label>
                        <input
                            id="fullName"
                            type="text"
                            {...register("fullName", { required: "Full Name is required" })}
                            className="w-full border px-3 py-2 rounded"
                        />
                        {errors.fullName && (
                            <p className="text-red-500 text-sm">{errors.fullName.message}</p>
                        )}
                    </div>

                    {/* Email */}
                    <div className="mb-4">
                        <label className="block mb-1 font-medium">
                            Email
                        </label>
                        <input
                            id="email"
                            type="email"
                            {...register("email", { required: "Email is required" })}
                            className="w-full border px-3 py-2 rounded"
                        />
                        {errors.email && (
                            <p className="text-red-500 text-sm">{errors.email.message}</p>
                        )}
                    </div>

                    {/* Password */}
                    <div className="mb-4">
                        <label className="block mb-1 font-medium">
                            Password
                        </label>
                        <input
                            id="password"
                            type="password"
                            {...register("password", { required: "Password is required" })}
                            className="w-full border px-3 py-2 rounded"
                        />
                        {errors.password && (
                            <p className="text-red-500 text-sm">{errors.password.message}</p>
                        )}
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded"
                    >
                        {loading ? <LoadingSpinner className='w-3 h-3' /> : 'Register'}
                    </button>
                </form>
                <div className='mt-5 mb-2 text-center'>
                    <p>Already have an account? <Link className='text-blue-500 hover:underline font-semibold' href="/auth/login">Login</Link></p>
                </div>
            </div>
        </div>
    );
};

export default RegisterSection;