import React, { useState } from 'react'
import Button from '../components/ui/Button'

const Host = () => {
  const [loading, setLoading] = useState(false)

  const handleClick = () => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
    }, 1500)
  }

  return (
    <>
      <section id='host'>
          <div className="container">
            <p>BECOME A HOST</p>
            <h3>Become a host</h3>
            <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quasi nam facilis odit officiis quod fuga, aut expedita nostrum perferendis molestiae.</p>
            <Button loading={loading} onClick={handleClick}>JOIN TODAY</Button>
          </div>
        </section> 
    </>
  )
}

export default Host