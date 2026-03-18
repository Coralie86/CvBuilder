import { useState } from "react";
import styles from '../styles/GeneralInfo.module.css'
import shared from '../styles/CommonStyles.module.css'

export default function GeneralInfo({infoHeader, setInfoHeader}){
    const [info, setInfo] = useState({name: "Chuck Norris", email: "test@test.com", phone: "11111111"})

    function handleName(e){
        setInfo({...info, name:e.target.value})
    }

    function handlePhone(e){
        setInfo({...info, phone:e.target.value})
    }

    function handleEmail(e){
        setInfo({...info, email:e.target.value})
    }

    function handleSubmit(e){
        e.preventDefault();
        const formClicked = document.querySelector("#formGeneral");
        const header = document.querySelector("#header");
        const curri = document.querySelector("#curriculum");
        
        if(!formClicked.checkValidity()){
            formClicked.reportValidity();
            return;
        }

        // switch from Submit to Edit button
        const editBtn = formClicked.querySelector("#editGeneral");
        const submitBtn = formClicked.querySelector("#submitGeneral");
        editBtn.hidden = false;
        submitBtn.hidden = true;

        // input as read only
        formClicked.querySelectorAll("input").forEach(input => input.setAttribute("readOnly", true))

        header.hidden = false;
        curri.hidden = false;
        setInfoHeader({...infoHeader, name: info.name, phone: info.phone, email: info.email})
    }

    function handleEdit(e){
        e.preventDefault();

        // input editable
        const formClicked = document.querySelector("#formGeneral")
        formClicked.querySelectorAll("input").forEach(input => input.removeAttribute("readOnly"))

        // switch from Edit to Submit button
        const editBtn = formClicked.querySelector("#editGeneral");
        const submitBtn = formClicked.querySelector("#submitGeneral");
        editBtn.hidden = true;
        submitBtn.hidden = false;
    }

    return(
        <div className={styles.general}>
            <h1 className={styles.titleGeneralInfo}  >General Information</h1>
            <form className={shared.formSection} id="formGeneral">
                <Input label="Name" type="text" text={info.name} onChange={handleName} placeholder="Chuck Norris"/>
                <Input label="Email" type="email" text={info.email} onChange={handleEmail} placeholder="ChuckNorris@test.com"/>
                <Input label="Phone" type="number" text={info.phone} onChange={handlePhone} placeholder="123456789"/>
                <div className={shared.btn_div}>
                    <button id="submitGeneral" type="submit" className={shared.btnSection} onClick={(e) => {handleSubmit(e)}}>SUBMIT</button>
                    <button id="editGeneral" className={shared.btnSection} onClick={handleEdit} hidden>EDIT</button>
                </div>
            </form>
        </div>
    )
}

function Input({label, text, onChange, type, placeholder}){
    return(
    <div className={shared.label_input}>
        <label className={shared.label}>{label + ' '} </label>
        <input value={text} onChange={onChange} type={type} placeholder={placeholder} required/>
    </div>
    )
}
