import React, { useContext } from 'react'
import { StoreContext } from '../../context/StoreContext'
import FoodItem from '../FoodItem/FoodItem'

const FoodDisplay = ({category, searchText}) => {
  
  const { foodList =[] } = useContext(StoreContext)
  const filterFoods = foodList.filter(food => {
    const matchesCategory = category === 'All' || food.category === category;
    const searchLower = searchText.toLowerCase().trim();
    const matchesSearch = food.name.toLowerCase().includes(searchLower) || 
                          food.category.toLowerCase().includes(searchLower);
    return matchesCategory && matchesSearch;
  })

  return (
    <div className="container mt-4">
      <div className="row">
        {filterFoods.length > 0 ? (
          filterFoods.map((food, index)=>(
            <FoodItem key={food.id} name={food.name} description={food.description} category={food.category} imageUrl={food.imageUrl} price={food.price} id={food.id}/>
          ))
        ) : (
          <div className='text-center'>
            <h4>No food Found</h4>
          </div>
        )}
      </div>
    </div>
  )
}

export default FoodDisplay