import React from 'react'
import styled from 'styled-components'

const Button=styled.button `
background-color: black;
color: white;
padding: 10px;
`
const App = () => {
  return (
    <div>
      <Button>This is Styled Button</Button>
    </div>
  )
}

export default App