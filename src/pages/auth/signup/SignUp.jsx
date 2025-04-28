import banner from '@/assets/images/authBanner.png';
import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { EyeInvisibleOutlined, EyeTwoTone } from '@ant-design/icons';
import { Input, Button } from 'antd';
import toast from 'react-hot-toast';
import AuthNav from '@/shared/navbar/AuthNav';
import { Link } from 'react-router-dom';


const SignUp = () => {

    const {
        control,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm();

    const onSubmit = (data) => {
        console.log(data)
        if (data?.password !== data?.confirm_password) {
            toast.error('Password does not match');
            return
        }
        reset();
    };

    return (
        <div className='w-full relative overflow-hidden '>
            <img
                src={banner}
                alt="Banner"
                className='w-full h-[100vh] object-cover object-center'
            />
            <div className="absolute top-0 left-0 w-full">
                <AuthNav />
            </div>
            <div className='absolute top-1/2 left-1/2 max-w-[490px] w-11/12 flex flex-col justify-center items-center -translate-x-1/2 -translate-y-1/2 px-2 bg-white rounded-3xl'>
                <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 w-full  px-8 py-10 rounded-3xl space-y-3">
                    <p className="text-6xl font-semibold">Sign Up</p>
                    <p className="text-sm">New user?<span className="font-bold"> Create an account</span></p>

                    <div>
                        {/* <label htmlFor="email" className="text-sm font-medium text-gray-700">Email</label> */}
                        <Controller
                            name="email"
                            control={control}
                            rules={{
                                required: 'Email is required',
                                pattern: {
                                    value: /^\S+@\S+$/i,
                                    message: 'Invalid email format',
                                },
                            }}
                            render={({ field }) => (
                                <Input {...field} placeholder="Email" size="large" className="rounded-[10px] bg-gray-200" />
                            )}
                        />
                        {errors.email && (
                            <p className="text-red-500 text-sm mt-1">{errors?.email?.message}</p>
                        )}
                    </div>


                    <div>
                        {/* <label htmlFor="password" className="text-sm font-medium text-gray-700">Password</label> */}
                        <Controller
                            name="password"
                            control={control}
                            rules={{
                                required: 'Password is required',
                                minLength: {
                                    value: 6,
                                    message: 'Password must be at least 6 characters',
                                },
                            }}
                            render={({ field }) => (
                                <Input.Password
                                    {...field}
                                    placeholder="Password"
                                    size="large"
                                    iconRender={(visible) =>
                                        visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />
                                    }
                                    className="rounded-[10px] bg-gray-200"
                                />
                            )}
                        />
                        {errors.password && (
                            <p className="text-red-500 text-sm mt-1">{errors?.password?.message}</p>
                        )}
                    </div>


                    <div>
                        {/* <label htmlFor="password" className="text-sm font-medium text-gray-700">Password</label> */}
                        <Controller
                            name="confirm_password"
                            control={control}
                            rules={{
                                required: 'Password is required',
                                minLength: {
                                    value: 6,
                                    message: 'Password must be at least 6 characters',
                                },
                            }}
                            render={({ field }) => (
                                <Input.Password
                                    {...field}
                                    placeholder="Confirm Password"
                                    size="large"
                                    iconRender={(visible) =>
                                        visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />
                                    }
                                    className="rounded-[10px] bg-gray-200"
                                />
                            )}
                        />
                        {errors.password && (
                            <p className="text-red-500 text-sm mt-1">{errors?.confirm_password?.message}</p>
                        )}
                    </div>




                    <button

                        size="large"
                        type='submit'
                        className="py-2 transition-all delay-100 duration-300 bg-black hover:bg-gray-400 text-white rounded-3xl w-full"
                    >
                        Sign Up
                    </button>
                </form>

                <div className=" w-10/12 text-center pb-10 space-y-4">
                    <p className="text-sm">Already have an account?</p>
                    <div className="">
                        <Link to={'/signin'}>
                            <button

                                size="large"
                                type='submit'
                                className="py-2 border transition-all delay-100 duration-300 hover:bg-black hover:text-white border-black text-black rounded-3xl w-full"
                            >
                                Sign In
                            </button>
                        </Link>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default SignUp;