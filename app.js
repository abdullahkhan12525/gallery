
let page = 2
let fet = ()=>{

let gallery = document.getElementById('gallery')

    fetch(`https://picsum.photos/v2/list?page=${page}&limit=12`).then( async (rep)=>{
         
       let data =  await rep.json();
       console.log(page);

       gallery.innerHTML=""

       data.map((elem,i)=>{


        gallery.innerHTML+=`
        
         <div id="card" class="card">
        <img src=${data[i].download_url}>
        <div class="card-content">
          <div  class="card-title">${data[i].author}</div>
        </div>
      </div>
        `       
       })
   })
}



let prev = ()=>{

   if(page>1){

page = page-1

fet()
   }
    

}
let next = ()=>{

    page = page+1

    fet()
}

fet()