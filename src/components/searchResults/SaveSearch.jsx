import React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button"


import { Title20, Title30 } from "../common/Title";
import { DialogClose } from "@radix-ui/react-dialog";
const SaveSearch = () => {
  return (
    <div>
      <Dialog>
        <DialogTrigger>
          <button className="px-14 py-[10px] rounded-full bg-black text-white w-full md:w-auto">
            Save this search
          </button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <Title30 className={"pb-6 text-center border-b "}>
              Save Search
            </Title30>
            <DialogDescription>
              <Title20 className={"pt-6"}>Give your search a name</Title20>
              <input
                type="text"
                name=""
                id=""
                className="w-full py-3 outline-none px-2 text-primary rounded-md border-[1px] border-[#6B6B6B] bg-[#DFDFDF] mt-4"
              />
              <div className="flex items-center justify-end">
              <DialogClose asChild>
              <Button className={'mt-6 bg-primary text-lg duration-300 text-white rounded-full    flex items-center justify-center px-20'} variant="outline">Save Search</Button>
          </DialogClose>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default SaveSearch;
