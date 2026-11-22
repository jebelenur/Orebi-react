import React from 'react'
import { Link } from 'react-router-dom'
import Container from './Container'
import { useNavigate } from 'react-router-dom'
import PrimaryButton from '../ui/PrimaryButton'
import Para from '../ui/Para'
import Input from '../ui/Input'

const CustomError = () => {
    
    let navigate = useNavigate()
    const handleRedirect= ()=>{
        navigate("/")
    }

  return (
    <div>
        <Container>
            <div className='min-h-[80vh] flex items-center'>
                <div className='max-w-[652px]'>
                    <span className='text-primary text-[200px] font-bold'>404</span>
                    <Para text="The page you were looking for couldn't be found. The page could be removed or you misspelled the word while searching for it. Maybe try a search?"/>
                    <div className='border border-input p-5 mt-12.5'>
                        <Input type="text" placeholder="search here" className='outline-0 w-[88%]'/>
                    </div>
                    <PrimaryButton text={"back to home"} onClick={handleRedirect} className="mt-13"/>
                </div>

            </div>
        </Container>
    </div>
  )
}

export default CustomError