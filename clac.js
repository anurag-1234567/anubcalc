


function register()
{
   emp={
      un:uname.value,
      em:email.value,
      pa:pass.value,
   }
  
   if(emp.un in localStorage)
   {
      alert('this user name already exist')
   }
   else{
      localStorage.setItem(emp.un,JSON.stringify(emp))
      alert('registered')
      window.location='/index.html'
   }
   }



// function login()
// {
//    empl={
         
//    us:user.value,
//    pss:pass.value,
//    }


//    if(empl.us in localStorage)
//    {
   
//       window.location='calc.html'
    
//    }
//    else 
//    {
// alert('you need to registert first')
// user.value=""
// pass.value=""

//    }
// }

function login() {
    const username = document.getElementById('user').value;
    const password = document.getElementById('pass').value;

    const stored = JSON.parse(localStorage.getItem(username));

    if(username==="" || password===""){
        alert("Both Field Are Required")
        return;
    }
    if (stored) {
        // if (stored.username === username) {
             if (stored.pa === password) {
                alert("Login Successfully");
                window.location='/calc.html'
            } else {
                  alert("Incorrect Password");
            }
        } else {
            alert("Invalid User.Please register first");
           
           
        }
    //  else {
    //     alert("No user found. Please register first.");
    // }
}