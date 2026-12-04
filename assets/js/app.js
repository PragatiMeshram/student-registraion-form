const cl = console.log;

      //select HTML
const stdForm = document.getElementById("stdForm");
const stdContainer = document.getElementById("stdContainer");
const addStdBtn = document.getElementById("addStdBtn");
const updateStdBtn = document.getElementById("updateStdBtn");
const stdTableBody = document.getElementById("stdTableBody");
const fnameControl = document.getElementById("fname");
const lnameControl = document.getElementById("lname");
const emailControl = document.getElementById("email");
const phoneControl = document.getElementById("phone");
const addressControl = document.getElementById("address");
const ageControl = document.getElementById("age");
const courseControl = document.getElementById("course");


// Array of object 

let stdArr = [
      {
            fname : "Lina",
            lname : "Singh",
            email : "ls@gmail.com",
            phone : 5682732798,
            address : "Delhi",
            age : 10,
            course : "Katthak",
            stdId : 101
      },
      {
            fname : "Sunil",
            lname : "Rao",
            email : "shs@gmail.com",
            phone : 4378282934,
            address : "Bihar",
            age : 20,
            course : "Bharatnatyam",
            stdId : 102

      },
      {
            fname : "Sujata",
            lname : "Nim",
            email : "sn@gmail.com",
            phone : 6788634455,
            address : "UP",
            age : 21,
            course : "Kuchipudi",
            stdId : 103
      },
      {
            fname : "Kesar",
            lname : "Kum",
            email : "kek@gmail.com",
            phone : 3556278389,
            address : "Assam",
            age : 25,
            course : "Manipuri",
            stdId : 104
      }
];

    // create + read function

function createTable(arr){
      let result = " ";
      arr.forEach((std,i)=>{
           result += `
           <tr>
           <td>${i+1}</td>
           <td>${std.fname}</td>
           <td>${std.lname}</td>
           <td>${std.email}</td>
           <td>${std.phone}</td>
           <td>${std.address}</td>
           <td>${std.age}</td>
           <td>${std.course}</td>
           <td>
              <button class="btn btn-sm btn-info"
              data-std-id="${std.stdId}"
              onclick="onEdit(this)">
              <i class="fa-solid fa-pen-to-square"></i></button>
           </td>

           <td>
              <button class="btn btn-sm btn-danger"
              data-id="${std.stdId}" 
              onclick="onRemove(this)">
              <i class="fa-solid fa-trash"></i></button>
           </td>
           </tr>
           `;
      })
      stdTableBody.innerHTML = result;
}

createTable(stdArr);
  

     // add function
function onStdAdd(eve){
      eve.preventDefault();
      const newStd = {
            fname : fnameControl.value,
            lname : lnameControl.value,
            email : emailControl.value,
            phone : phoneControl.value,
            address : addressControl.value,
            age : ageControl.value,
            stdId : Date.now(),
            course : courseControl.value
      };
       stdArr.push(newStd);
       
       createTable(stdArr);
       stdForm.reset()
}


    //Edit function 

function onEdit(ele){
      let EDIT_ID = ele.dataset.stdId
      let EDIT_OBJ = stdArr.find(course=>{
            return course.stdId == EDIT_ID;
      })

      fnameControl.value = EDIT_OBJ.fname;
      lnameControl.value = EDIT_OBJ.lname;
      emailControl.value = EDIT_OBJ.email;
      phoneControl.value = EDIT_OBJ.phone;
      addressControl.value = EDIT_OBJ.address;
      ageControl.value = EDIT_OBJ.age;
      courseControl.value = EDIT_OBJ.course;

      stdForm.setAttribute('edit-id',EDIT_ID);

      addStdBtn.classList.add('d-none');
      addStdBtn.classList.remove('d-none');
}


    // update function

function onStdUpdate(){
      let UPDATE_ID = stdForm.getAttribute('edit-id');
      let UPDATE_OBJ = {
            stdId: Number(UPDATE_ID),
            fname: fnameControl.value,
            lname: lnameControl.value,
            email: emailControl.value,
            phone: phoneControl.value,
            address: addressControl.value,
            age: ageControl.value,
            course: courseControl.value
      };

      let getIndex = stdArr.findIndex(std=>{
            return std.stdId == UPDATE_ID;
      });

      stdArr[getIndex] = UPDATE_OBJ;
      createTable(stdArr);
      stdForm.reset();
      submitbtn.classList.remove('d-none');
      updateStdBtn.classList.add('d-none');

      stdForm.removeAttribute('edit-id');

}



// Remove

function onRemove(ele){
      let getConfirm = confirm('Are you sure?');

      if(getConfirm){
            let REMOVE_ID =Number(ele.dataset.stdId); 
            let removeIndex = stdArr.findIndex(std=>{
                  return (std.stdId===REMOVE_ID)
            })
                  stdArr.splice(removeIndex,1)

                  createTable(stdArr);

            
      }
}



stdForm.addEventListener("submit",onStdAdd);
updateStdBtn.addEventListener('click',onStdUpdate);