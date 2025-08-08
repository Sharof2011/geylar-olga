// addEventlistner
// qoshish
// xodisa
// eshituvchi
// xodisalar eshituvchisi qoshish

// let bnt = document.getElementById('btn')


// bnt.addEventListener('click', ()=> {
//     console.log('btn bosildi');
    
// })


// input.addEventListener
  const button = document.querySelector("button");
  const inputs = document.querySelectorAll("input[type='search']");
  const tbody = document.getElementById("userTableBody");

  let userCount = 0;

  button.addEventListener("click", () => {
    const name = inputs[0].value.trim();
    const lastName = inputs[2].value.trim();
    const age = inputs[2].value.trim();

    if (!name || !lastName || !age) {
      alert("Toldir chumorik 🍌🤣");
      return;
    }

    userCount++;

    const row = document.createElement("tr");
    row.innerHTML = `
        <th>${userCount}</th>
        <td>${name}</td>
        <td>${lastName}</td>
        <td>${age}</td>
      `;

    tbody.appendChild(row);

    inputs.forEach((input) => (input.value = ""));
  });