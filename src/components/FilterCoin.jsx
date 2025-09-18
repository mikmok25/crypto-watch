import React from 'react'

function FilterCoin({filter, setFilter}) {
  return (
    <div className='filter'>
      <input placeholder="Search coin name or symbol" type="text" value={filter} onChange={((e) => setFilter(e.target.value))}/>
    </div>
  )
}

export default FilterCoin
