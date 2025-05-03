import banner from '@/assets/images/authBanner.png';
import { useForm, Controller } from 'react-hook-form';
import { EyeInvisibleOutlined, EyeTwoTone } from '@ant-design/icons';
import { Input } from 'antd';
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
        console.log(data);
        if (data?.password !== data?.confirm_password) {
            toast.error('Password does not match');
            return;
        }
        reset();
    };

    return (
        <div className='w-full relative min-h-screen'>
            {/* Background image - visible on all screens */}
            <div className='fixed inset-0 z-0'>
                <img
                    src={banner}
                    alt="Banner"
                    className='w-full h-full object-cover object-center'
                />
            </div>
            
            {/* Content */}
            <div className='relative z-10'>
                {/* Navigation */}
                <div className="w-full">
                    <AuthNav />
                </div>
                
                {/* Form Container */}
                <div className='max-w-[490px] w-11/12 mx-auto my-8 md:my-16 flex flex-col justify-center items-center px-2 bg-white bg-opacity-90 rounded-3xl backdrop-blur-sm'>
                    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 w-full px-4 md:px-8 py-6 md:py-10 rounded-3xl space-y-3">
                        <p className="text-4xl md:text-6xl font-semibold text-center">Sign Up</p>
                        <p className="text-sm text-center">New user? <span className="font-bold">Create an account</span></p>

                        {/* Email Field */}
                        <div>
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
                                    <Input 
                                        {...field} 
                                        placeholder="Email" 
                                        size="large" 
                                        className="rounded-[10px] bg-gray-200" 
                                    />
                                )}
                            />
                            {errors.email && (
                                <p className="text-red-500 text-sm mt-1">{errors?.email?.message}</p>
                            )}
                        </div>

                        {/* Password Field */}
                        <div>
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

                        {/* Confirm Password Field */}
                        <div>
                            <Controller
                                name="confirm_password"
                                control={control}
                                rules={{
                                    required: 'Please confirm your password',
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
                            {errors.confirm_password && (
                                <p className="text-red-500 text-sm mt-1">{errors?.confirm_password?.message}</p>
                            )}
                        </div>git 
                        {/* Submit Button */}
                        <Link to={'/seller'}
                            type='submit'
                            className="py-3 transition-all delay-100 duration-300 text-center bg-black hover:bg-gray-800 text-white rounded-3xl w-full text-lg"
                        >
                            Sign Up
                        </Link>
                    </form>

                    {/* Sign In Section */}
                    <div className="w-10/12 text-center pb-6 md:pb-10 space-y-4">
                        <p className="text-sm">Already have an account?</p>
                        <div>
                            <Link to={'/signin'}>
                                <button
                                    type='button'
                                    className="py-3 border transition-all delay-100 duration-300 hover:bg-black hover:text-white border-black text-black rounded-3xl w-full text-lg"
                                >
                                    Sign In
                                </button>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SignUp;