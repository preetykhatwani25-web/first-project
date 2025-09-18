function printname() {
    const name= document.getElementById("nameinput").value;
    console.log(name)
    document.getElementById("output").innerText= name;
    const number=document.getElementById("hey").value;
    document.getElementById("heyoutput").innerText= number;
    const email=document.getElementById("hello").value;
    document.getElementById("hellooutput").innerText= email;
    const password=document.getElementById("pretty").value;
    document.getElementById("prettyoutput").innerText= password;
   }