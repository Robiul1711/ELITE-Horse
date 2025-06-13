import { AllValueContext } from '@/context'
import React,{useState} from 'react'

const AllValueProvider = ({children}) => {
    const [chooseOption,setChooseOption] =useState('');
    const [cardOption,setCardOption] =useState('');

  return (
    <AllValueContext.Provider value={{chooseOption,setChooseOption,cardOption,setCardOption}}>
         {children}
    </AllValueContext.Provider>
  )
}

export default AllValueProvider