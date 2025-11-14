
    


       // const name = "Wunmi";
       // let department = "Software Engineering";
       // let matricNo = "24/0501";
       // let gender ="Female";
       // <div>
           // <p style={{color: "#17252a", fontSize:"18px"}}>My name is {name}</p>
           // <p style={{color: "#3aafa9", fontSize:"18px"}}>I am in the department of {department}</p>
           // <p style={{color:"#17252a", fontSize:"18px"}}>My matric number is {matricNo}</p>
           // <p style={{color: "#3aafa9", fontSize:"18px"}}>My gender is {gender}</p>
        //</div>
    const Child=(props) => {
        return(
            <div>
                <h2>
                    This is {props.name} component
                </h2>
            </div>
        )
    }


export default Child;