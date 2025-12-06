//register popup page:
//Nested popup:
// Show main popup
function openMainPopup() {
  document.getElementById("mainPopup").style.display = "block";
}

// Hide main popup
function closeMainPopup() {
  document.getElementById("mainPopup").style.display = "none";
}

// Show nested popup
function openNestedPopup() {
  document.getElementById("nestedPopup").style.display = "block";
}

// Hide nested popup
function closeNestedPopup() {
  document.getElementById("nestedPopup").style.display = "none";
}

// Close popups if clicked outside
window.onclick = function (event) {
  let main = document.getElementById("mainPopup");
  let nested = document.getElementById("nestedPopup");
  if (event.target == main) main.style.display = "none";
  if (event.target == nested) nested.style.display = "none";
}


//autofill mail and password when click input field:
function fillEmail() {
  document.getElementById("email").value = "amjaann@gmail.com";
}

function fillPassword() {
  document.getElementById("password").value = "mypassword123";
}


//autofill searchbox:
document.getElementById("searchInput").addEventListener("click", function () {
  if (this.value === "") {
    this.value = "Weight loss program";
  }
});


function toggleHeart(element) {
  element.classList.toggle("active");
}





//imgedropdown top:
function myFunction() {
  document.getElementById("myDropdown").classList.toggle("show");
}

// Close the dropdown if the user clicks outside of it
window.onclick = function (event) {
  if (!event.target.matches('.dropbtn')) {
    var dropdowns = document.getElementsByClassName("dropdown-content");
    var i;
    for (i = 0; i < dropdowns.length; i++) {
      var openDropdown = dropdowns[i];
      if (openDropdown.classList.contains('show')) {
        openDropdown.classList.remove('show');
      }
    }
  }
}

//single popup bell:
document.addEventListener('DOMContentLoaded', function () {
  const openPopupBtn = document.getElementById('openPopupBtns');
  const closePopupBtn = document.getElementById('closePopupBtns');
  const popupOverlay = document.getElementById('popupOverlayinfo');

  // Open the popup
  openPopupBtn.addEventListener('click', function () {
    popupOverlay.style.display = 'flex'; // Use flex to center content
  });

  // Close the popup when 'x' is clicked
  closePopupBtn.addEventListener('click', function () {
    popupOverlay.style.display = 'none';
  });

  // Close the popup when clicking outside the content
  popupOverlay.addEventListener('click', function (event) {
    if (event.target === popupOverlay) {
      popupOverlay.style.display = 'none';
    }
  });
});





///filter radio group hide:program page:

document.getElementById("filterBtn").addEventListener("click", function() {
  document.getElementById("bottomImage").style.display = "none"; // hide image
  document.getElementById("radioGroups").style.display = "block"; // show radios
  this.style.display = "none"; // hide button if needed
});



// //personal information:
// // Autofill data
// const autofillData = {
//   fname: "Amjath",
//   lname: "Althaf",
//   femail: "amjaan@gmail.com",
//   fphone: "787980688",
//   gender: "Male"
// };

// // Add click event listeners for each field
// document.querySelectorAll("input").forEach(input => {
//   input.addEventListener("click", function() {
//     const id = this.id;
//     if (autofillData[id]) {
//       this.value = autofillData[id];
//     }
//   });
// });



//password:
function fillOldPassword() {
  document.getElementById("oldpassword").value = "mypassword123";
}
function fillNewPassword() {
  document.getElementById("npassword").value = "newpassword123";
}
function fillConfirmPassword() {
  document.getElementById("cpassword").value = "newpassword123";
}



// // Show Credit Card Form
// document.getElementById("paymentSelect").addEventListener("change", function () {
//   if (this.value === "creditCard") {
//       document.getElementById("cardForm").classList.remove("hidden");
//   }
// });

// // Auto fill logic
// const fields = [
//   { id: "cardName", value: "John Carter" },
//   { id: "cardNumber", value: "4111 2222 3333 4444" },
//   { id: "expiry", value: "12/28" },
//   { id: "cvv", value: "123" }
// ];

// fields.forEach(f => {
//   document.getElementById(f.id).addEventListener("click", () => {
//       document.getElementById(f.id).value = f.value;
//       document.getElementById("msg" + f.id.charAt(0).toUpperCase() + f.id.slice(1)).textContent = f.msg;
//       document.getElementById("msg" + f.id.charAt(0).toUpperCase() + f.id.slice(1)).style.display = "block";
//   });
// });

// // Proceed button → show success + spinner → auto redirect
// document.getElementById("proceedBtn").addEventListener("click", () => {
//   document.getElementById("cardForm").classList.add("hidden");
//   document.getElementById("loading").classList.remove("hidden");

//   setTimeout(() => {
//       window.location.href = "nextPage.html"; // auto redirect after success
//   }, 2500);
// });