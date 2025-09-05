import { useState,useEffect } from 'react';
import styled from 'styled-components'
// import axios from 'axios';
const BASE_URL = "http://localhost:9000";
const App = () => {
  const [data, setData] = useState(null);

  const fetchFoodData = async () => {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts/1');
    const json = await response.json();
    console.log(json);

  }

  // const fetchFoodData = async () => {
  //   try {
  //     const response = await axios.get(BASE_URL);
  //     console.log("Full response:", response);
  //     console.log("Data only:", response.data);

  //   } catch (error) {
  //     console.log(error);
  //   }
  // }
  useEffect(() => {
  fetchFoodData();
}, []);

  return <Container>
    <TopContainer>
      <div className='logo'>
        <img src="/Foody Zone.svg" alt="logo" />
      </div>
      <div className='search'>
        <input type="text" placeholder='Search Food...' />
      </div>
    </TopContainer>

    <FilterContainer>
      <Button>All</Button>
      <Button>Breakfast</Button>
      <Button>Lunch</Button>
      <Button>Dinner</Button>
    </FilterContainer>

    <FoodCardContainer>
      <FoodCards></FoodCards>
    </FoodCardContainer>
  </Container>;
};

export default App;
const Container = styled.div`
max-width: 1280px;
margin: 0 auto;

`;
const TopContainer = styled.section`
min-height: 110px;
padding: 13px;
display: flex;
justify-content: space-between;
align-items: center;

.search{
  input{
    background-color: transparent;
    padding: 4px 12px;
    border: 1px solid red;
   
    border-radius: 4px;
    font-size: 16px;
     color: white;
  }
}
`;
const FilterContainer = styled.section`
display: flex;
justify-content: center;
gap: 12px;
padding-bottom: 20px;
`;
const Button = styled.button`
  background-color: #ff4343;
  border-radius: 5px;
  padding: 6px 12px;
  border: none;
  color: white;
`
const FoodCardContainer = styled.section`
  background-image: url('/bg.png');
  background-size: cover;
  background-position: center;
  height: calc(100vh - 158px); 
`;

const FoodCards = styled.div``