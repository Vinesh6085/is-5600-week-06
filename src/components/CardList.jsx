import React, { useState, useEffect } from "react";
import Card from './Card';
import Button from './Button';
import Search from './Search';

const CardList = ({data}) => {
  // define the limit state variable and set it to 10
  const limit = 10;
  // Define the default dataset, using slice to get the first 10 products
  const defaultDataset = data.slice(0, limit);

  // Define the offset state variable and set it to 0
  const [offset, setOffset] = useState(0);
  // Define the products state variable and set it to the default dataset
  const [products, setProducts] = useState(defaultDataset);

  // Define the filterTags function
  const filterTags = (searchTerm) => {
    // Filter the data by tags
    const filtered = data.filter((product) => {
      // Check if any tag includes the search term
      return product.tags && product.tags.some((tag) => 
        tag.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    });
    
    // Reset offset to 0 and update products
    setOffset(0);
    setProducts(filtered.slice(0, limit));
  }

  // Define the handlePageChange function (replaces handlePrevious and handleNext)
  const handlePageChange = (direction) => {
    // Calculate new offset based on direction
    const newOffset = direction === 'next' ? offset + limit : offset - limit;
    setOffset(newOffset);
  }

  // Define the useEffect hook
  // This hook will run every time the offset or limit state variables change
  // It will update the products state variable to the next 10 products
  useEffect(() => {
    // set the products state variable to the next 10 products
    setProducts(data.slice(offset, offset + limit));
  }, [offset, limit, data]);

  return (
    <div className="cf pa2">
      <Search handleSearch={filterTags} />
      
      <div className="mt2 mb2">
        {products.map((product) => (
          <Card key={product.id} {...product} />
        ))}
      </div>
      
      <div className="flex items-center justify-center pa4">   
        <Button 
          text="Previous" 
          handleClick={() => handlePageChange('previous')}
          disabled={offset === 0}
        />
        <Button 
          text="Next" 
          handleClick={() => handlePageChange('next')}
          disabled={offset + limit >= data.length}
        />
      </div>
    </div>
  )
}

export default CardList;