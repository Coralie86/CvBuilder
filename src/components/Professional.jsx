import { useState } from "react";
import styles from '../styles/Professional.module.css'
import shared from '../styles/CommonStyles.module.css'

export default function Profession({setProfessionBody}){
    const [professions, setProfession] = useState([{id: 0, companyName: "company", positionTitle:"position", postDescription: "description", start:"2026-03-02", end:"2026-03-06"}]);

    function handleChange(e){
        setProfession(professions.map(item => {
            if(e.target.id === "companyName_"+item.id){
                return {...item, companyName: e.target.value}
            } else if(e.target.id === "positionTitle_"+item.id){
                return {...item, positionTitle: e.target.value}
            } else if(e.target.id === "postDescription_"+item.id){
                return {...item, postDescription: e.target.value}
            } else if(e.target.id === "entryProfession_"+item.id){
                return {...item, start: e.target.value}
            } else if(e.target.id === "endProfession_"+item.id){
                return {...item, end: e.target.value}
            }else {
                return item
            }
        }))
    }

    function handleAddProfession(){
        setProfession([...professions, {
            id: professions.length,
            companyName: '', 
            positionTitle:'',
            postDescription:'', 
            start:'', 
            end:''
        }])        
    }

    function handleDelete(e){
        const updatedList = professions.filter(item => "deleteProfession_"+item.id != e.target.id)
        setProfession(updatedList)
        setProfessionBody(updatedList);
    }

    function handleSubmit(newProfession, e){
        e.preventDefault();
        const formClicked = document.querySelector("#formProfession_"+newProfession.id);
        const professionSection = document.querySelector("#profession");
        
        if(!formClicked.checkValidity()){
            formClicked.reportValidity();
            return;
        }

        const updatedList = professions.map(item => {
            if("submitProfession_"+item.id === newProfession.id){
                return newProfession
            }else {
                return item
            }
        })
        setProfession(updatedList)

        // switch from Submit to Edit button
        const editBtn = formClicked.querySelector("#editProfession_"+ newProfession.id);
        const submitBtn = formClicked.querySelector("#submitProfession_"+ newProfession.id);
        editBtn.hidden = false;
        submitBtn.hidden = true;

        // input as read only
        formClicked.querySelectorAll("input").forEach(input => input.setAttribute("readOnly", true))

        professionSection.hidden = false;
        setProfessionBody(updatedList);
    }

    function handleEdit(e){
        e.preventDefault();

        // input editable
        const formClicked = document.querySelector("#formProfession_"+e.target.id.split("_")[1])
        formClicked.querySelectorAll("input").forEach(input => input.removeAttribute("readOnly"))

        // switch from Edit to Submit button
        const editBtn = formClicked.querySelector("#editProfession_"+ e.target.id.split("_")[1]);
        const submitBtn = formClicked.querySelector("#submitProfession_"+ e.target.id.split("_")[1]);
        editBtn.hidden = true;
        submitBtn.hidden = false;
    }

    return(
        <>        
        <div className={shared.section}>
            <h1 className={shared.titleSection} >Profession</h1>
            <ProfessionList list={professions} onChange={handleChange} onDelete={handleDelete} onSubmit={handleSubmit} onEdit={handleEdit}/>
            <button className={shared.btnAddSection} onClick={handleAddProfession} >ADD PROFESSION</button>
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

function TextArea({label, text, onChange, id}){
    return(
    <div className={shared.label_input}>
        <label className={shared.label} >{label + ' '}</label>
        <textarea id={id} value={text} onChange={onChange} placeholder={label} required></textarea>
    </div>
    )
}

function ProfessionList({list, onChange, onDelete, onSubmit, onEdit}){
    return(
        <ul>
            {list.map(item => (
                <form key={item.id} id={"formProfession_"+item.id} className={shared.formSection}>
                    <Input id={"companyName_"+item.id} label="Company Name" type="text" text={item.companyName} onChange={onChange} />
                    <Input id={"positionTitle_"+item.id} label="Position Title" type="text" text={item.positionTitle} onChange={onChange} />
                    <TextArea id={"postDescription_"+item.id} label="Post Description" text={item.postDescription} onChange={onChange}/>
                    <div className={shared.datesStyle}>
                        <Input id={"entryProfession_"+item.id} label="Entry Date" type="date" text={item.entry} onChange={onChange} />
                        <Input id={"endProfession_"+item.id} label="End Date" type="date" text={item.end} onChange={onChange} />
                    </div>
                    <div className={shared.btn_div}>
                        <button id={"submitProfession_"+item.id} type="submit" className={shared.btnSection} onClick={(e) => {onSubmit(item, e)}}>SUBMIT</button>
                        <button id={"editProfession_"+item.id} className={shared.btnSection} onClick={onEdit} hidden>EDIT</button>
                        <button id={"deleteProfession_"+item.id} className={shared.btnDelete} onClick={onDelete}>DELETE</button>
                    </div>
                </form>
            ))}        
        </ul>
    )
}