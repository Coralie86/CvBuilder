import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import style from '../styles/Form.module.css'
import shared from '../styles/CommonStyles.module.css'
import GeneralInfo from './GeneralInfo.jsx'
import Education from './Education.jsx'
import Profession from './Professional.jsx'

function Form() {
  const [infoHeader, setInfoHeader] = useState({name: "", email: "", phone: ""})
  const [educationBody, setEducationBody] = useState([{id: 0, schoolName: "", study:"", start:"", end:""}]);
  const [professionBody, setProfessionBody] = useState([{id: 0, companyName: "", positionTitle:"", postDescription: "", start:"", end:""}]);

  return (
    <div id="curriApp" className={style.app} >
      <div id="aside">
        <GeneralInfo infoHeader={infoHeader} setInfoHeader={setInfoHeader} />
        <Education setEducationBody={setEducationBody} />
        <Profession setProfessionBody={setProfessionBody} />
      </div>
      <div id="curriculum" className={style.curriculum} hidden>
        <Header obj={infoHeader}/>
        <EducBody arr={educationBody}/>
        <ProfesBody arr={professionBody}/>
      </div>
    </div>
  )
}

export default Form


function Header({obj}){
    return(
        <div id="header" className={style.header} hidden>
            <h1>{obj.name}</h1>
            <div className={style.infoUser}>
              <p>{obj.email}</p>
              <p>{obj.phone}</p>
            </div>            
        </div>
    )
}

function EducBody({arr}){
    return(
        <div id="education" className={style.education} hidden>
          <h2>Education</h2>
          <ul>
            {arr.map(item => (
              <>
              <div className={style.educ} key={item.id} >
                <div className={style.cellDate}>{item.end}</div>
                <div className={style.cell +" "+ style.span}>{item.study}
                  <div className={style.cell +" "+ style.study}>{item.schoolName}</div>
                </div>
                <div className={style.cellDate}>{item.start}</div>                          
              </div>
              <div className={style.separation} key={"sep_"+ item.id}></div>
              </>
            ))}
          </ul>
        </div>
    )
}

function ProfesBody({arr}){
  return(
    <div id="profession" className={style.education} hidden>
        <h2>Professional Experience</h2>
        <ul>
          {arr.map(item => (
            <>
            <div className={style.educ} key={item.id} >
              <div className={style.cellDateEnd}>{item.end}</div>
              <div className={style.cell +" "+ style.compPosi}>{item.positionTitle}
                <div className={style.cell +" "+ style.study}>{item.companyName}</div>
              </div>
              <div className={style.cellDate}>{item.start}</div>
              <div className={style.cell +" "+ style.descr}>{item.postDescription}</div>                       
            </div>
            <div className={style.separation} key={"sep_"+ item.id}></div>
            </>
          ))}
        </ul>
    </div>    
    )
}