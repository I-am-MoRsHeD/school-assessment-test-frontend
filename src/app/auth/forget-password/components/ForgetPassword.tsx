/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'
import LoadingSpinner from '@/app/shared/LoadingSpinner';
import { useForgetPasswordMutation } from '@/redux/api/userApi';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

interface IForm {
    email?: string;
    otp?: string
}

const ForgetPassword = () => {
    const [ForgetPassword] = useForgetPasswordMutation();
    const { register, handleSubmit, formState: { errors }, } = useForm<Partial<IForm>>();
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const onSubmit = async (data: Partial<IForm>) => {
        try {
            setLoading(true);
            const res = await ForgetPassword(data);
            console.log(res?.data);
            if (res?.data?.statusCode === 200) {
                router.push('/auth/verify-otp');
            }
        } catch (error: any) {
            console.log(error);
            toast.error(error?.message || "An error occurred.");
        } finally {
            setLoading(false);
        }
    };
    return (
        <div className='flex flex-col justify-center items-center h-screen'>
            <form onSubmit={handleSubmit(onSubmit)} className=" mx-auto p-4 bg-white shadow rounded-lg">

                <div className="mb-4">
                    <label className="block mb-1 font-medium" htmlFor="email">
                        Enter your email
                    </label>
                    <input
                        id="email"
                        type="email"
                        {...register("email", { required: "Email is required" })}
                        className="w-full border px-3 py-2 rounded"
                    />
                    {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
                </div>
                <button
                    type="submit"
                    className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded"
                >
                    {loading ? <LoadingSpinner className="w-3 h-3" /> : 'Submit'}
                </button>
            </form>
        </div>
    );
};

export default ForgetPassword;