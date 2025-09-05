import { useState, useEffect } from 'react';
import styled from 'styled-components'
import axios from 'axios';
import SearchResults from './components/searchResult/SearchResults';
export const BASE_URL = "http://localhost:9000";
const App = () => {
  const [data, setData] = useState(null);
  const [search, setSearch] = useState(null);
  const [filteredData, setFilteredData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedBtn,setSelectedBtn]=useState(null)
  // const fetchFoodData = async () => {
  //   const response = await fetch('https://jsonplaceholder.typicode.com/posts/1');
  //   const json = await response.json();
  //   console.log(json);
  // }


  useEffect(() => {
    const fetchFoodData = async () => {
      setLoading(true);
      try {
        const response = await axios.get(BASE_URL);
        setData(response.data);
        setLoading(false);

      } catch (error) {
        setError('unable to fetch Error', + error.message);
      }
    }
    fetchFoodData();
  }, []);

  const searchFood = (e) => {
    const searchValue = e.target.value;
    if (searchValue === "") {
      setFilteredData(null)
    }
    const filter = data?.filter((food) =>
      food.name.toLowerCase().includes(searchValue.toLowerCase())
    )
    setFilteredData(filter)

  }

  const filterByBtn = (value) => {

    const category = value.name.toLowerCase();
    if (category === 'all') {
      setFilteredData(null);
      setSelectedBtn(value.type);
      return;

    }
    const filter = data?.filter((food) =>
      food.type.toLowerCase() === category
    )
    setFilteredData(filter)
   setSelectedBtn(value.type);
    
  }
  const btnArray = [
    {
      name: 'All',
      type: 'All'
    },
    {
      name: 'Breakfast',
      type: 'Breakfast'
    },
    {
      name: 'Lunch',
      type: 'Lunch'
    },
    {
      name: 'Dinner',
      type: 'Dinner'
    }
  ]

  if (error) {
    return <div>{error}</div>
  }
  if (loading) {
    return <div>loading...</div>
  }
  return (
    <>
      <Container>
        <TopContainer>
          <div className='logo'>
            <img src="/Foody Zone.svg" alt="logo" />
          </div>
          <div className='search'>
            <input onChange={(e) => (
              setSearch(e.target.value),
              searchFood(e)
            )} type="text" placeholder='Search Food...' value={search} />
          </div>
        </TopContainer>

        <FilterContainer>
          {btnArray.map((value) => (
            <Button key={value.name} isSelected={selectedBtn===value.type} onClick={()=>
              filterByBtn(value)}>{value.name}</Button>
          ))}


        </FilterContainer>

      </Container>
      <SearchResults data={filteredData ? filteredData : data} />
    </>

  )


};

export default App;
export const Container = styled.div`
max-width: 1280px;
margin: 0 auto;

`;
const TopContainer = styled.section`
height: 130px;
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
@media (max-width: 600px) {
  flex-direction: column;
 height: 110px;
}
`;
const FilterContainer = styled.section`
display: flex;
justify-content: center;
gap: 12px;
padding-bottom: 20px;
`;
export const Button = styled.button`
  /* background-color: #ff4343; */
  background-color: ${({isSelected})=> (isSelected)? "black": "#ff4343"};
  border-radius: 5px;
  padding: 6px 12px;
  border: none;
  color: white;
  cursor: pointer;
  &:hover{
    background-color: #a32f2f;
  }
`
