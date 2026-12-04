import React from 'react'

const Testing = ({value, changeState}) => {

    console.log(value)
    let finalValue = JSON.stringify(value)

    const handleClick = ()=>{
        changeState(!value)
    }

  return (
    <div>
        <h1>
            state value is: {finalValue}
        </h1>
        <button onClick={handleClick} className='bg-red-600 text-white px-5 py-3 cursor-pointer'>change</button>
    </div>
  )
}

export default Testing