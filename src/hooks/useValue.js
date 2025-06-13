import { AllValueContext } from "@/context"
import { useContext } from "react"


export const useValue = () => {
    return useContext(AllValueContext);
}