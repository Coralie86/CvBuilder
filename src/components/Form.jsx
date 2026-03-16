// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import '../styles/Form.css'
import GeneralInfo from './GeneralInfo.jsx'
import Education from './Education.jsx'
import Profession from './Professional.jsx'

function Form() {
  return (
    <>
      <GeneralInfo />
      <Education />
      <Profession />
    </>
  )
}

export default Form