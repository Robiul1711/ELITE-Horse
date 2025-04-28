import React from "react";
import sellerLogo from "@/assets/images/sellerLogo.png";
import { Title18, Title20, Title24, Title48 } from "../common/Title";
import { Mail, Phone } from "lucide-react";
const ProfileLeft = () => {
  return (
    <div className="flex flex-col gap-[100px]">
      <div className="flex flex-col items-center xxs:flex-row gap-5 xmd:gap-[60px]">
        <img src={sellerLogo} alt="" className="size-40" />
        <div className="flex flex-col gap-8">
          <div>
            <Title48>Company Name</Title48>
            <Title24>James Smith</Title24>
          </div>
          <div className="flex flex-col  gap-3">
            <Title20 className="flex items-center gap-2">
              <Phone /> 123-456-789
            </Title20>
            <Title20 className="flex items-center gap-2">
              <Mail /> Smithmrs@gmail.com
            </Title20>
          </div>
        </div>
      </div>
      <div>
        <Title24>About Seller</Title24>
        <Title18 className="mt-2">
        Lorem ipsum dolor sit amet consectetur. Egestas commodo fermentum quam aliquam morbi nibh magnis laoreet pharetra. Augue in lorem amet sapien pulvinar sit diam. Morbi pellentesque proin porttitor egestas lobortis dictum. Tristique consequat nisi ullamcorper vel eget velit. Nibh neque viverra ultricies et ultrices ornare aliquam vitae. Rutrum massa nec a vitae cum elementum ullamcorper nulla. Ornare vulputate ultrices posuere augue amet.Lorem ipsum dolor sit amet consectetur. Egestas commodo fermentum quam aliquam morbi nibh magnis laoreet pharetra. Augue in lorem amet sapien pulvinar sit diam.
         Morbi pellentesque proin porttitor egestas lobortis dictum. Tristique consequat nisi ullamcorper vel eget velit. Nibh neque viverra ultricies et ultrices ornare aliquam vitae. Rutrum massa nec a vitae cum elementum ullamcorper nulla. Ornare vulputate ultrices posuere augue amet.
        </Title18>
      </div>
    </div>
  );
};

export default ProfileLeft;
