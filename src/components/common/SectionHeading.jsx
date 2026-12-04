import React from 'react'

const SectionHeading = ({className, text}) => {
  return (
    <h2 className={`text-[39px] text-black1 capitalize font-bold ${className}`}>{text}</h2>
  )
}

export default SectionHeading