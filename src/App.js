import { useEffect, useState } from "react";
import "./App.css";


function App(){
  const initialValues = { username: "", email: "", password: "" };


  const[formValues,setFormValues]=useState(initialValues);
  const[formErrors,setFormErrors]=useState({});
  const[isSubmit,setIsSubmit]=useState(false);

  const handleChange=(e)=>{
    const{name,value}=e.target;
    setFormValues({...formValues,[name]:value});
  };

  const handleSubmit=(e)=>{
    e.preventDefault();
    setFormErrors(validate(formValues));
    setIsSubmit(true);
  };

  useEffect(()=>{
    console.log(formErrors);
    if(Object.keys(formErrors).length===0 && isSubmit){
       console.log(formValues);

        setTimeout(() => {
      setFormValues(initialValues); // Clear the form
      setIsSubmit(false);           // Hide success message
    }, 5000);
    }

  },[formErrors]);



  const validate=(values)=>{
    const errors={};
    const regx=/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if(!values.username){
      errors.username="Username is Required";
    }
    if(!values.email){
      errors.email="Email is Required";
    }else if(!regx.test(values.email)){
      errors.email="This is not a valid Email Format";
    }
    if(!values.password){
      errors.password="Password is Required";
    }else if(values.password.length < 4){
      errors.password="Password must be more the 4 Characters";
    }else if(values.password.length > 10){
      errors.password="Password not more than 10 characters ";
    }
    return errors;
  };



  return(
    <div className="container">
      {Object.keys(formErrors).length===0 && isSubmit ? (<div className="ui message success">Signed in successfully</div>):
      
      (<pre>{JSON.stringify(formValues,undefined,2)}</pre>)}



      <form onSubmit={handleSubmit}>

        <h1>Login Form</h1>
        <div className="ui divider"></div>


        <div className="ui form">
          <div className="field">
            <label>Username</label>
            <input type="text" name="username" value={formValues.username} onChange={handleChange}/>
          </div>
          <p>{formErrors.username}</p>


          <div className="field">
            <label>Email </label>
            <input type="text" name="email" value={formValues.email} onChange={handleChange}/>
          </div>
          <p>{formErrors.email}</p>



          <div className="field">
            <label>Password</label>
            <input type="password" name="password" onChange={handleChange} value={formValues.password}/>
          </div>
          <p>{formErrors.password}</p>


          <button className="fluid ui button blue">Submit</button>

        </div>



      </form>

    </div>

  );


}
export default App
