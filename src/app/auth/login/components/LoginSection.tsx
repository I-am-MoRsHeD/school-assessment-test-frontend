'use client'
import LoadingSpinner from '@/app/shared/LoadingSpinner';
import { useLoginUserMutation } from '@/redux/api/userApi';
import Cookies from 'js-cookie';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';

interface IForm {
    email: string;
    password: string;
};

const LoginSection = () => {
    const [loginUser] = useLoginUserMutation();
    const [loading, setLoading] = useState(false);
    const router = useRouter();
    const { register, handleSubmit, formState: { errors }, } = useForm<IForm>();

    const onSubmit = async (data: IForm) => {
        try {
            setLoading(true);
            const res = await loginUser(data);

            if (res?.data?.statusCode === 200) {
                Cookies.set("accessToken", res?.data?.data?.accessToken);
                Cookies.set("refreshToken", res?.data?.data?.refreshToken);

                if (res?.data?.data?.user?.role === 'ADMIN') {
                    router.push('/admin/dashboard');
                } else {
                    router.push('/');
                };
            };
            router.push('/')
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
                    Login
                </h5>
            </div>
            <div className='bg-white max-w-sm mx-auto p-4 shadow rounded-lg'>
                <form onSubmit={handleSubmit(onSubmit)}>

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
                        {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
                    </div>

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
                        {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded cursor-pointer"
                    >
                        {loading ? <LoadingSpinner className='w-3 h-3' /> : 'Login'}
                    </button>
                </form>
                <div className='flex justify-end my-3'>
                    <Link href={'/auth/forget-password'} className='text-blue-500 hover:underline font-semibold cursor-pointer'>Forget Password</Link>
                </div>
                <div className='mt-5 mb-2 text-center'>
                    <p>Don&apos;t have an account? <Link className='text-blue-500 hover:underline font-semibold' href="/auth/register">Register</Link></p>
                </div>
            </div>
        </div>
    );
};

export default LoginSection;