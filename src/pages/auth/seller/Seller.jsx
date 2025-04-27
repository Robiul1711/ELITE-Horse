import banner from '@/assets/images/authBanner.png';
import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { EyeInvisibleOutlined, EyeTwoTone } from '@ant-design/icons';
import { Input, Button } from 'antd';
import toast from 'react-hot-toast';
import AuthNav from '@/shared/navbar/AuthNav';
import { Link } from 'react-router-dom';

const Seller = () => {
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
            <div className='absolute top-1/2 left-1/2   w-11/12 flex flex-col justify-center items-center -translate-x-1/2 -translate-y-1/2 px-2  rounded-3xl'>
                <div className="flex">

                    <div className="bg-white">
                        <p className="">asdfsad</p>
                    </div>

                   
                </div>


            </div>


        </div>
    );
};

export default Seller;