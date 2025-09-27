function change()
{

  var btn1 =  document.getElementById("btn1");
  var password =   document.getElementById("password");




  if(password.type === "text")
  {
    password.type = "password";
    btn1.value = "Show Password";
  }else
  {
     password.type = "text";
     btn1.value = "Hide Password";
      btn1.style.width = "120px";
    

  }  
  



  }
    
