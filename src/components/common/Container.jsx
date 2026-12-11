import React from 'react'

const Container = ({className, children}) => {
  return (
    <div className={`max-w-[1604px] px-4 md:px-5 x1:px-0 mx-auto ${className}`}>
        {children}
    </div>
  )
}

export default Container