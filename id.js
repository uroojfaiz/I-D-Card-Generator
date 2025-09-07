
// let form = document.getElementById("idcardform");
//     let charts = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
//     let idLength = 8;

//     form.addEventListener("submit", function(event) {
//       event.preventDefault();

//       // Get values
//       let Name = document.getElementById("name").value.trim();
//       let fName = document.getElementById("fname").value.trim();
//       let dob = document.getElementById("date").value;
//       let email = document.getElementById("email").value.trim();
//       let phone = document.getElementById("tel").value.trim();
//       let photoInput = document.getElementById("file");

//       // Validation
//       if (Name === "" || fName === "" || dob === "" || email === "" || phone === "" 
//           || photoInput.files.length === 0) {
//           alert("Please fill in all fields and upload a photo.");
//           return;
//       }
//       if (phone.length !== 11 || isNaN(phone)) {
//           alert("Please enter a valid 11-digit phone number.");
//           return;
//       }
//       if (!email.includes("@") || !email.includes(".")) {
//           alert("Please enter a valid email address.");
//           return;
//       }

//       // Generate random ID
//       let id = "";
//       for (let i = 0; i < idLength; i++) {
//           let randomIndex = Math.floor(Math.random() * charts.length);
//           id += charts[randomIndex];
//       }

//       // Show ID card
//       let showDiv = document.getElementById("show");
//       showDiv.style.display = "block"; // Show the card
//       showDiv.innerHTML = `
//           <div class="id-card">
//               <h2>ID CARD</h2>
//               <p><b>ID:</b> ${id}</p>
//               <p><b>Name:</b> ${Name}</p>
//               <p><b>Father's Name:</b> ${fName}</p>
//               <p><b>Date Of Birth:</b> ${dob}</p>
//               <p><b>Email:</b> ${email}</p>
//               <p><b>Phone:</b> ${phone}</p>
//               <div class="photo-container">
//                   <img src="${URL.createObjectURL(photoInput.files[0])}" alt="Photo">
//               </div>
//           </div>
//       `;
      
       
//       alert("ID Card Generated Successfully!");
//       form.reset();
//     //   open new page
//     let newpage=window.open('','_blank');
//     let imageurl=document.getElementById("show").innerHTML;
//     newpage.document.write(imageurl);
//     newpage.document.title="ID Card";
//     newpage.focus();
//     newpage.print();
//     newpage.close();
//     });
  


let form = document.getElementById("idcardform");
let charts = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let idLength = 8;

form.addEventListener("submit", function(event) {
  event.preventDefault();

  // Values
  let Name = document.getElementById("name").value.trim();
  let fName = document.getElementById("fname").value.trim();
  let dob = document.getElementById("date").value;
  let email = document.getElementById("email").value.trim();
  let phone = document.getElementById("tel").value.trim();
  let photoInput = document.getElementById("file");

  // Validation
  if (
    Name === "" ||
    fName === "" ||
    dob === "" ||
    email === "" ||
    phone === "" ||
    photoInput.files.length === 0
  ) {
    alert("Please fill in all fields and upload a photo.");
    return;
  }

  if (phone.length !== 11 || isNaN(phone)) {
    alert("Please enter a valid 11-digit phone number.");
    return;
  }

  if (!email.includes("@") || !email.includes(".")) {
    alert("Please enter a valid email address.");
    return;
  }

  // Generate ID
  let id = "";
  for (let i = 0; i < idLength; i++) {
    let randomIndex = Math.floor(Math.random() * charts.length);
    id += charts[randomIndex];
  }

  // Convert photo to Base64 and open new page
  let reader = new FileReader();
  reader.onload = function (e) {
    let imgURL = e.target.result;

    let newPage = window.open("", "_blank");
    newPage.document.write(`
      <html>
      <head>
        <title>ID Card</title>
        <style>
          body {
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            background: linear-gradient(135deg,#ff9a9e 0%,#fad0c4 100%);
            margin: 0;
            font-family: Arial, sans-serif;
          }
          .id-card {
            width: 340px;
            height: 200px;
            background: #fff;
            border: 2px solid #333;
            border-radius: 12px;
            box-shadow: 0 6px 15px rgba(0,0,0,0.3);
            padding: 15px;
            position: relative;
          }
          .id-card h2 {
            text-align: center;
            margin: 0 0 6px;
            font-size: 16px;
            color: #111;
            border-bottom: 1px solid #333;
            padding-bottom: 4px;
          }
          .id-card p {
          padding:5px;
            margin: 2px 0;
            font-size: 12px;
            color: #222;
          }
          .photo-container {
            position: absolute;
            top: 65px;
            right: 25px;
            width: 90px;
            height: 90px;
            border: 2px solid #333;
            border-radius: 6px;
            overflow: hidden;
          }
          .photo-container img {
            width: 100%;
            height: 100%;
            object-fit: cover;
          }
        </style>
      </head>
      <body>
        <div class="id-card">
            <h2>IDENTITY CARD</h2>
            <p><b>ID:</b> ${id}</p>
            <p><b>Name:</b> ${Name}</p>
            <p><b>Father's:</b> ${fName}</p>
            <p><b>DOB:</b> ${dob}</p>
            <p><b>Email:</b> ${email}</p>
            <p><b>Phone:</b> ${phone}</p>
            <div class="photo-container">
                <img src="${imgURL}" alt="Photo">
            </div>
        </div>
      </body>
      </html>
    `);
    newPage.document.close();
  };
  
  reader.readAsDataURL(photoInput.files[0]); // Convert to Base64
  form.reset();
});