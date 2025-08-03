const mostrar = document.querySelector("#mostrar");
const button = document.querySelectorAll("button");

button.forEach((btn) => {
    btn.addEventListener("click",() =>{
        if(btn.id === "="){
            mostrar.value = eval(mostrar.value);
            }else if (btn.id === "ac") {
                mostrar.value = "";
            }else if (btn.id == "de"){
                mostrar.value = mostrar.value.slice(0, -1)
            }else {
                mostrar.value += btn.id
            }
    })
})