import React from 'react'

const Input = ({type, className, onChange, name, id, placeholder, value}) => {
  return (
    <input type={type} name={name} onChange={onChange} placeholder={placeholder} id={id} value={value} className={`${className}`}/>
  )
}

export default Input