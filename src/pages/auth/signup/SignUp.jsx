import banner from '@/assets/images/authBanner.png';
import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { EyeInvisibleOutlined, EyeTwoTone } from '@ant-design/icons';
import { Input, Button } from 'antd';
import classNames from 'classnames';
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
        reset();
    };

    return (
        <div className='w-full relative overflow-hidden'>
            <img
                src={banner}
                alt="Banner"
                className='w-full h-[100vh] object-cover object-center'
            />
            <div className='absolute top-1/2 left-1/2 max-w-[490px] w-full flex flex-col justify-center items-center -translate-x-1/2 -translate-y-1/2 px-2'>
                <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 w-full bg-white px-8 py-10 rounded-3xl">
                    <p className="text-6xl font-semibold">Sign Up</p>
                    <div>
                        <label htmlFor="username" className="text-sm font-medium text-gray-700">Username</label>
                        <Controller
                            name="username"
                            control={control}
                            rules={{ required: 'Username is required' }}
                            render={({ field }) => (
                                <Input {...field} placeholder="Username" size="large" className="rounded-[10px]" />
                            )}
                        />
                        {errors.username && (
                            <p className="text-red-500 text-sm mt-1">{errors.username.message}</p>
                        )}
                    </div>


                    <>
                        <div>
                            <label htmlFor="fullname" className="text-sm font-medium text-gray-700">Full Name</label>
                            <Controller
                                name="fullname"
                                control={control}
                                rules={{
                                    required: 'FullName is required',
                                }}
                                render={({ field }) => (
                                    <Input {...field} placeholder="Full Name" size="large" className="rounded-[10px]" />
                                )}
                            />
                            {errors.fullname && (
                                <p className="text-red-500 text-sm mt-1">{errors.fullname.message}</p>
                            )}
                        </div>

                        <div>
                            <label htmlFor="email" className="text-sm font-medium text-gray-700">Email</label>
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
                                    <Input {...field} placeholder="Email" size="large" className="rounded-[10px]" />
                                )}
                            />
                            {errors.email && (
                                <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                            )}
                        </div>
                    </>


                    <div>
                        <label htmlFor="password" className="text-sm font-medium text-gray-700">Password</label>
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
                                    className="rounded-[10px]"
                                />
                            )}
                        />
                        {errors.password && (
                            <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
                        )}
                    </div>

                   

                    <Button
                        type="primary"
                        size="large"
                        htmlType="submit"
                        className="bg-black rounded-3xl w-full"
                    >
                        Sign Up
                    </Button>
                </form>
            </div>
        </div>
    );
};

export default SignUp;