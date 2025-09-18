import React from 'react'
import { PulseLoader } from 'react-spinners'
const override = {
 position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  display: "flex",
  gap: "15px",
}

function Spinner({color="#fff", size=25}) {
  return (
    <div>
      <PulseLoader 
      color={color}
      size={size}
      cssOverride={override}
      aria-label='Loading...'
      />
    </div>
  )
}

export default Spinner
