import React from 'react'

const Para = ({text, title, className}) => {
  return (
    <p className={`font-normal text-base text-secondary ${className}`} title={title}>
        {text}
    </p>
  )
}

export default Para