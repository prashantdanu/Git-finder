import { getUser } from "./api.js";
import { displayUser } from "./ui.js";


const userName = document.getElementById('username');
const searchForm = document.getElementById('searchForm');


searchForm.addEventListener('submit' ,async (event) =>{
  event.preventDefault();
  const name = userName.value.trim();
  if(!name){
    console.log('enter username');
    return;
  }

try {
  const userData = await getUser(name);
  displayUser(userData);
  } catch(error){
    console.log(error.message);
    
  }

  

})