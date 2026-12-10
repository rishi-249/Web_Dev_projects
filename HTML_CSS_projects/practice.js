let list = document.querySelector("#parent");
list.addEventListener("click", (event)=>{
  if(event.target.classList.contains("btn")){
    alert(`you Clicked ${event.target.innerText}`)
  }
});
