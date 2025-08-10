/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import LoadingSpinner from "@/app/shared/LoadingSpinner";
import { useResendOtpMutation, useVerifyOtpMutation } from "@/redux/api/userApi";
import React, { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

type OtpFormData = {
    otp: string[];
};

const OtpConfirm = () => {
    const [verifyOtp] = useVerifyOtpMutation();
    const [resendOtp] = useResendOtpMutation();
    const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<OtpFormData>({
        defaultValues: { otp: ["", "", "", "", "", ""] },
    });
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [resendLoading, setResendLoading] = useState(false);
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

    useEffect(() => {
        const email = localStorage.getItem("email") || "";
        setEmail(email);
    }, [])

    const onSubmit = async (data: OtpFormData) => {
        setLoading(true);
        const otpCode = data.otp.join("");
        try {
            const res = await verifyOtp({ email, otpCode });
            if (res.data?.statusCode === 200) {
                toast.success(res?.data?.message);
                localStorage.removeItem("email");
                window.location.href = "/auth/login";
            }
        } catch (error: any) {
            console.log(error);
            toast.error(error?.message || "An error occurred.");
        } finally {
            setLoading(false);
        }
    };

    const handleResendOtp = async () => {
        setResendLoading(true);
        try {
            const res = await resendOtp({ email });
            if (res.data?.statusCode === 200) {
                toast.success(res?.data?.message);
            } else {
                toast.error(res?.data?.message || "Failed to resend OTP.");
            }
        } catch (error: any) {
            toast.error(error?.message || "An error occurred.");
        } finally {
            setResendLoading(false);
        }
    };

    const handleChange = (value: string, index: number) => {
        if (/^\d$/.test(value)) {
            setValue(`otp.${index}`, value);
            if (index < 5) {
                inputRefs.current[index + 1]?.focus();
            }
        } else if (value === "") {
            setValue(`otp.${index}`, "");
        }
    };

    const handleKeyDown = (
        e: React.KeyboardEvent<HTMLInputElement>,
        index: number
    ) => {
        if (e.key === "Backspace" && !watch(`otp.${index}`) && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    return (
        <div className="flex flex-col justify-center items-center min-h-screen bg-gray-50">
            <form
                onSubmit={handleSubmit(onSubmit)}
                className="bg-white p-6 rounded-lg shadow-lg max-w-md w-full"
            >
                <h2 className="text-2xl font-bold text-center mb-4">
                    Enter OTP Code
                </h2>
                <p className="text-gray-600 text-center mb-6">
                    We&apos;ve sent a 6-digit code to your email.
                </p>

                <div className="flex justify-between gap-2 mb-4">
                    {Array.from({ length: 6 }).map((_, index) => (
                        <input
                            key={index}
                            type="text"
                            maxLength={1}
                            {...register(`otp.${index}`, {
                                required: true,
                                pattern: /^\d$/,
                            })}
                            ref={(el) => { inputRefs.current[index] = el }}
                            onChange={(e) => handleChange(e.target.value, index)}
                            onKeyDown={(e) => handleKeyDown(e, index)}
                            className="w-12 h-12 border rounded text-center text-lg font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    ))}
                </div>
                {errors.otp && (
                    <p className="text-red-500 text-sm text-center">
                        Please enter all 6 digits
                    </p>
                )}

                <button
                    type="submit"
                    disabled={loading || inputRefs.current.some((ref) => !ref?.value)}
                    className={`w-full bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded mt-4 ${loading || inputRefs.current.some((ref) => !ref?.value) ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
                >
                    {loading ? <LoadingSpinner className="w-3 h-3" /> : "Verify"}
                </button>
            </form>
            {/* Resend OTP Button */}
            <div className="text-sm text-slate-500 mt-5">
                Didn&apos;t receive code?{" "}
                <button
                    type="button"
                    onClick={handleResendOtp}
                    className={`font-medium text-indigo-500 hover:text-indigo-600 cursor-pointer`}
                    disabled={resendLoading}
                >
                    {resendLoading ? "Resending..." : "Resend"}
                </button>
            </div>
        </div>
    );
};

export default OtpConfirm;
