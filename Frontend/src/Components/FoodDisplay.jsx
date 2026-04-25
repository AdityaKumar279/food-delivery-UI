import React, { useContext } from 'react'
import { StoreContext } from './StortContects';
import Card from '../Screens/Card';

function FoodDisplay({category}) {
  const { food_list } = useContext(StoreContext);

  return (
    <>
    <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 p-5'>

    {food_list.map((item, index) => {
      if(category === "All" || category === item.category){
         return (
        
        <Card 
          key={index}
          id={item._id}
          name={item.name}
          image={item.image}
          description={item.description}
          price={item.price}
        />
      )

      }
    })}
    </div>
    </>
  )
}

export default FoodDisplay