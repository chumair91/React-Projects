import React from 'react'
import styled from 'styled-components'

const RoleDice = ({ currentDice, roleDice }) => {

    return (
        <DiceContainer>
            <div onClick={roleDice}>
                <img src={`images/dice/dice_${currentDice}.png`} alt="dice 1 pic" />

            </div>
            <p>Click on Dice to roll</p>
        </DiceContainer>
    )
}

export default RoleDice

const DiceContainer = styled.div`
    display: flex;
    align-items: center;
    margin-top: 2%;
    flex-direction: column;
    p{
        font-family: Poppins;
        font-size: 24px;
        font-weight: 500px;
    }
`