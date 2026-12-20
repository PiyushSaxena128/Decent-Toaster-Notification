function MakeToster(){
    let toster = document.createElement("div");
    // toster.classList.add("toast-container","toast");
    toster.classList.add("toast");
    return function(notifications){
        toster.textContent= notifications;
        document.querySelector(".parant").appendChild(toster);
        // document.body.appendChild(toster);
        setTimeout(function(){
            // document.body.removeChild(toster);
            document.querySelector(".parant").removeChild(toster);
        },3000)
    }

}
let cToster1 = MakeToster();
cToster1("Hy I am Piyush");
let cToster2 = MakeToster();
cToster2("It is a Dummy Notification");
// setTimeout(function(){
    // cToster2("Yes");
// },4000)

