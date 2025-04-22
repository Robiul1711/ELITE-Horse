import React from 'react'
import { Title24 } from './Title'

const TagLine = ({children}) => {
  return (
    <Title24 className={`flex items-center gap-6`}>{children} <p className="max-w-[590px] w-full h-[1px] bg-[#BABABA]"></p> </Title24>
  )
}

export default TagLine