import { useState } from "react";
import styles from '../styles/Education.module.css'
import shared from '../styles/CommonStyles.module.css'

export default function Education(){
    const [educations, setEducation] = useState([{id: 0, schoolName: "", study:"", start:"", end:""}]);

    function handleChange(e){
        setEducation(educations.map(item => {
            if(e.target.id === "schoolName_"+item.id){
                return {...item, schoolName: e.target.value}
            } else if(e.target.id === "study_"+item.id){
                return {...item, study: e.target.value}
            } else if(e.target.id === "entry_"+item.id){
                return {...item, start: e.target.value}
            } else if(e.target.id === "end_"+item.id){
                return {...item, end: e.target.value}
            }else {
                return item
            }
        }))
    }

    function handleAddEducation(){
        setEducation([...educations, {
            id: educations.length,
            schoolName: '', 
            study:'', 
            start:'', 
            end:''
        }])        
    }

    function handleDelete(e){
        setEducation(educations.filter(item => "delete_"+item.id != e.target.id))
    }

    function handleSubmit(newEducation, e){
        e.preventDefault();
        const formClicked = document.querySelector("#form_"+newEducation.id);
        
        if(!formClicked.checkValidity()){
            formClicked.reportValidity();
            return;
        }

        setEducation(educations.map(item => {
            if("submit_"+item.id === newEducation.id){
                return newEducation
            }else {
                return item
            }
        }))
        console.log(educations)

        // switch from Submit to Edit button
        const editBtn = formClicked.querySelector("#edit_"+ newEducation.id);
        const submitBtn = formClicked.querySelector("#submit_"+ newEducation.id);
        editBtn.hidden = false;
        submitBtn.hidden = true;

        // input as read only
        formClicked.querySelectorAll("input").forEach(input => input.setAttribute("readOnly", true))
    }

    function handleEdit(e){
        e.preventDefault();

        // input editable
        const formClicked = document.querySelector("#form_"+e.target.id.split("_")[1])
        formClicked.querySelectorAll("input").forEach(input => input.removeAttribute("readOnly"))

        // switch from Edit to Submit button
        const editBtn = formClicked.querySelector("#edit_"+ e.target.id.split("_")[1]);
        const submitBtn = formClicked.querySelector("#submit_"+ e.target.id.split("_")[1]);
        editBtn.hidden = true;
        submitBtn.hidden = false;
    }

    return(
        <>        
        <div className={shared.section}>
            <h1 className={shared.titleSection} >Education</h1>
            <EducationList list={educations} onChange={handleChange} onDelete={handleDelete} onSubmit={handleSubmit} onEdit={handleEdit}/>
            <button className={shared.btnAddSection} onClick={handleAddEducation} >ADD EDUCATION</button>
        </div>
        </>
    )
}

function Input({label, text, onChange, type, id}){
    return(
    <div className={shared.label_input}>
        <label className={shared.label}>{label + ' '}</label>
        <input id={id} value={text} onChange={onChange} type={type} placeholder={label} required/>
    </div>
    )
}

function EducationList({list, onChange, onDelete, onSubmit, onEdit}){
    return(
        <ul>
            {list.map(item => (
                <form key={item.id} id={"form_"+item.id} className={shared.formSection}>
                    <Input id={"schoolName_"+item.id} label="School Name" type="text" text={item.schoolName} onChange={onChange} />
                    <Input id={"study_"+item.id} label="Level of Study" type="text" text={item.study} onChange={onChange} />
                    <div className={shared.datesStyle}>
                        <Input id={"entry_"+item.id} label="Entry Date" type="date" text={item.entry} onChange={onChange} />
                        <Input id={"end_"+item.id} label="End Date" type="date" text={item.end} onChange={onChange} />
                    </div>
                    <div className={shared.btn_div}>
                        <button id={"submit_"+item.id} type="submit" className={`${shared.btnSection}`} onClick={(e) => {onSubmit(item, e)}}>SUBMIT</button>
                        <button id={"edit_"+item.id} className={`${shared.btnSection}`} onClick={onEdit} hidden>EDIT</button>
                        <button id={"delete_"+item.id} className={`${shared.btnDelete}`} onClick={onDelete}>DELETE</button>
                    </div>
                </form>
            ))}
        
        </ul>
    )
}
