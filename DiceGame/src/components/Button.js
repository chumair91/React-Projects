import styled from "styled-components"


export const Button = styled.button`
background-color: black;
color: white;
padding: 10px 18px;
font-size: 16px;
font-weight: bold;
min-width: 220px;
border: none;
border-radius: 5px;
cursor: pointer;
border: 1px solid transparent;
transition: all 0.4s ease;
&:hover{
background-color: white;
border: 1px solid black;
color: black;
/* transform: scale(1.1); */
transition: all 0.4s ease;
}
`
export const OutlineBtn=styled(Button)`
background-color: white;
color: black;
border: 1px solid black;
&:hover{
background-color: black;
border: 1px solid black;
color: white;

}
`