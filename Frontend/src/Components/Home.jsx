import React from 'react'
import Header from '../Screens/Header'
import Card from '../Screens/Card'
import ExploreMenu from './ExploreMenu';
import FoodDisplay from './FoodDisplay';
import AppDownload from './AppDownload';

function Home() {
  const [category, setCategory] = React.useState('All');
  console.log(category);
  return (
    <>
    <Header />
    <ExploreMenu category={category} setCategory={setCategory} />
    <FoodDisplay  category={category} />
    <AppDownload />

    </>
  )
}

export default Home