import React from 'react'
import styled from 'styled-components';
import { Button } from './Button';



const StartGame = ({ toggleGamePlay }) => {
    return (
        <Container>
            <div>
                <img src="../../images/dices 1.png" alt="" />
            </div>
            <div className='content'>
                <h1>Dice Game</h1>
                <div className='btnDiv'>
                <Button onClick={toggleGamePlay}>Play Now</Button>
                </div>


            </div>
        </Container>
    )
}

export default StartGame;

const Container = styled.div`
    max-width: 1180px;
    display: flex;
    align-items: center;
    height: 100vh;
    margin-left: auto;
    margin-right: auto;
    
.content{
     display: flex;
     flex-direction: column;
    h1{
        font-size: 96px;
        white-space: nowrap;
    }
    .btnDiv{
    display: flex;
    justify-content: end;
}
}

`
