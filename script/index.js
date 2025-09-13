const loadlevel=()=>{
    fetch('https://openapi.programming-hero.com/api/levels/all')
    .then(res=>res.json())
    .then(data=>{
       
        loadlevelNO(data.data)})
}


const getLessons=(level_no)=>{
   const lessonCnotainer= document.getElementById('lesson-container')
   const spinner = document.getElementById("spinner");
   lessonCnotainer.classList.add("grid", "grid-cols-3", "gap-3")
    showSpinner();
    fetch(`https://openapi.programming-hero.com/api/level/${level_no}`)
    .then(res=>res.json())
    .then(data=>{
        const lessons=data.data
    lessonCnotainer.innerHTML=''
     if (lessons.length === 0) {
  const p = document.createElement("p");
  p.innerText = "No Lesson here";
  p.classList.add("text-center", "text-gray-500", "mt-4"); // optional styling
  lessonCnotainer.appendChild(p);
   hideSpinner()
  return
}
        lessons.forEach(lesson=>{
            showlesson(lesson,lessonCnotainer)

            
        })
        hideSpinner()
    })
        
    }
 const showlesson=(lesson,lessonCnotainer)=>{

     const div = document.createElement('div');
     div.classList.add(
  "w-11/12",
  "mx-auto",
  "bg-white",
  "rounded-2xl",
  "shadow-lg",
  "p-6"
);

      div.innerHTML = `
      <h2 class="font-bold text-xl mb-2">Lesson Details</h2>
      <p><b>ID:</b> ${lesson.id}</p>
      <p><b>Level:</b> ${lesson.level}</p>
      <p><b>Word:</b> ${lesson.word}</p>
      <p><b>Meaning:</b> > ${lesson.meaning ? lesson.meaning : "No meaning"}</p>
      <p><b>Pronunciation:</b> ${lesson.pronunciation}</p>
    `
     lessonCnotainer.appendChild(div)
 }



const loadlevelNO=(data)=>{
       const leveContainer=document.getElementById('levelcontainer')
         leveContainer.innerHTML=""
    data.forEach(element => {
        

        
// create wrapper div
    const div = document.createElement('div');
    div.classList.add(
      "p-4", "mb-3", "rounded", "shadow", "flex", "justify-between", "items-center", "bg-gray-100"
    );

    // add dynamic HTML
    div.innerHTML = `
      
      <button 
        class="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
        onclick="getLessons(${element.level_no})"> Lesson - ${element.level_no}
      
       
      </button>
    `

    leveContainer.appendChild(div);
  });
};


function showSpinner() {
  spinner.classList.remove("hidden");
}

function hideSpinner() {
  spinner.classList.add("hidden");
}

loadlevel()






