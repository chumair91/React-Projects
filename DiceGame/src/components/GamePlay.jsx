import React, { useEffect, useState } from 'react'
import TotalScore from './TotalScore'
import NumberSelector from './NumberSelector'
import styled from 'styled-components'
import RoleDice from './RoleDice'
import { Button, OutlineBtn } from './Button'
import Rules from './Rules'

const GamePlay = () => {
  const [score, setscore] = useState(0)
  const [currentDice, setCurrentDice] = useState(1);
  const [selectedNumber, setSelectedNumber] = useState()
  const [error, seterror] = useState("")
  const [show, setshow] = useState(false);
  const generateRandomNumber = () => {
    return Math.floor(Math.random() * 6) + 1;
  }
  const roleDice = () => {
    if (!selectedNumber) {
      seterror("You have not selected any Number");
      return;
    }
    seterror("");
    const random = generateRandomNumber();
    setCurrentDice((prev) => random);

    if (selectedNumber === random) {
      setscore((prev) => prev + random)
    } else {
      setscore((prev) => prev - 2);
    }
    setSelectedNumber()
  }

  const resetScore = () => {
    setscore(0)
  }
  const setShowHere = () => {
    setshow(!show);
  }

  useEffect(() => {
    if (score >= 15) {
      alert('You won')
    }


  }, [score])


  return (
    <MainContainer>
      <div className='top-section'>
        <TotalScore score={score} />
        <NumberSelector error={error} seterror={seterror} selectedNumber={selectedNumber} setSelectedNumber={setSelectedNumber} />
      </div>
      <RoleDice currentDice={currentDice} roleDice={roleDice} />
      <div className='btns'>
        <OutlineBtn onClick={resetScore}>Reset score</OutlineBtn>
        <Button onClick={setShowHere}>Show Rules</Button>
      </div>
      <div className={show ? 'ruleDiv show' : 'ruleDiv'}>
        <Rules />
      </div>

    </MainContainer>

  )
}

export default GamePlay

const MainContainer = styled.main`

padding: 30px 25px 0px 25px;
margin-right: auto;
margin-left: auto;
max-width: 1280px;
.top-section{
   display: flex;
  justify-content: space-between;
  align-items: end;
}
.btns{
  display: flex;
  flex-direction: column;
  gap: 10px;
  /* max-width: 220px; */
  /* justify-content: center; */
  align-items: center;
  margin-top: 15px;
} 
.ruleDiv{
  display: none;
  margin-top: 10px;
}
  
.show{
  display: block;
}
`