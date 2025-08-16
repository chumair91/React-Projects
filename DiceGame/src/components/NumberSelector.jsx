import React from 'react'
import styled from 'styled-components'

const arr = [1, 2, 3, 4, 5, 6]

const NumberSelector = ({selectedNumber,setSelectedNumber,error,seterror}) => {


   const setValues=(value)=>{
      setSelectedNumber(value)
      seterror("")
   }

    return (
        <SelectorContainer>
            <p className='errorP'>{error}</p>
            <div className='flex'>
                  {arr.map((value,i) => (
                <Box isselected={value===selectedNumber} key={i} onClick={()=>setValues(value)} >{value}</Box>
            ))}
            </div>
          <p>Select Number</p>

        </SelectorContainer>
    )
}

export default NumberSelector

const SelectorContainer=styled.div`
display: flex; 
flex-direction: column;
align-items: end; 
.errorP{
    color: red;
}
    .flex{
        display: flex;
        gap: 24px;
    }
    p{
        font-size: 24px;
        font-weight: bold;
        color: #000000;
    }
`
const Box = styled.div`
    height: 72px;
    width: 72px;
    border: 1px solid black;
    display: grid;
    place-items: center;
    font-size: 24px;
    font-weight: 700;
    cursor: pointer;

    background-color: ${(props)=>(props.isselected? 'black':'white')};
    color:${(props)=>(props.isselected? 'white':'black')} ;
    transition: all 0.4s ease;
`