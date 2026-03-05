const email = document.getElementById('emailaddress1-1669977007902');

document.addEventListener('click', function(event) {
                   alert("hi");
                });
document.addEventListener("d365mkt-afterformload", (event) => {
    const form = event.target.querySelector("form");
    if (!form) return;
    if(!email){
      alert("email");
      return;
    }
    alert("stop");
    return;
}