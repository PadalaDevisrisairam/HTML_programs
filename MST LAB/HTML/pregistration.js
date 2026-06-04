let object=JSON.parse(localStorage.getItem('object'));
if(object === null)
{
     object = {
            a1 : [],
            a2 : [],
            name : [],
            mobile : [],
            password : []
             }
}
var click=document.getElementById('click');
function xyz()
{
     let pos=0;
     for(var i=0;i<object.a1.length;i++)
     {
         if(object.a2[i] === document.getElementById('email').value)
         {
             pos += 1;
         }
     }
     
     if(pos > 0)
     {
         alert('user with this email is already exist');
     }
     else{
         if(document.getElementById('password').value === document.getElementById('conform').value )
         {
             object.a1.push(document.getElementById('conform').value);
             object.a2.push(document.getElementById('email').value);
             object.name.push(document.getElementById('name').value);
             object.mobile.push(document.getElementById('mobile').value);
             object.password.push(document.getElementById('password').value);
    
             localStorage.setItem('object',JSON.stringify(object));
             for(var i=0;i<object.a1.length;i++)
             {
                 console.log(object.a1[i]);
                 console.log(object.a2[i]);
             }
             alert('account created');
             window.location.href="plogin.html";
         }
         else
         {
             alert('password and conform password must be same');
         }
     }
     
}
       
            
            