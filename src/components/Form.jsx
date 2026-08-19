import React from 'react'

function Form() {
  return (
    <div className='form'>
        <h1>Add New Doctor</h1>
        <form>
            <input type='text' placeholder='Enter Doctor Name'/><br/>
            <input type='digit' placeholder='Enter Age'/><br/>
            <select>
                <option>Select Gender</option>
                <option>Male</option>
                <option>Female</option>
            </select>
        </form>
    </div>
  )
}

export default Form