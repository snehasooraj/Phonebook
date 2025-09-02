const apiUrl = "../data/contacts.json"; // mock API file
let contacts = [];

// Fetch contacts
async function fetchContacts() {
  try {
    const res = await fetch(apiUrl);
    if (!res.ok) throw new Error("Failed to fetch contacts");
    contacts = await res.json();
    displayContacts(contacts);
  } catch (err) {
    alert(err.message);
  }
}

// Display contacts
function displayContacts(data) {
  const list = document.getElementById("contactList");
  list.innerHTML = "";
  data.forEach(contact => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span>${contact.name} - ${contact.phone}</span>
      <div class="actions">
        <button onclick="editContact(${contact.id})">Edit</button>
        <button onclick="deleteContact(${contact.id})">Delete</button>
      </div>
    `;
    list.appendChild(li);
  });
}

// Add or Update contact
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const id = document.getElementById("contactId").value;
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();

  if (!name || !phone) {
    alert("Please fill all fields");
    return;
  }

  if (id) {
    // update
    const index = contacts.findIndex(c => c.id == id);
    contacts[index].name = name;
    contacts[index].phone = phone;
  } else {
    // add new
    const newContact = {
      id: Date.now(),
      name,
      phone
    };
    contacts.push(newContact);
  }

  displayContacts(contacts);
  this.reset();
});

// Edit contact
function editContact(id) {
  const contact = contacts.find(c => c.id === id);
  document.getElementById("contactId").value = contact.id;
  document.getElementById("name").value = contact.name;
  document.getElementById("phone").value = contact.phone;
}

// Delete contact
function deleteContact(id) {
  contacts = contacts.filter(c => c.id !== id);
  displayContacts(contacts);
}

// Search contacts
document.getElementById("searchInput").addEventListener("input", function() {
  const q = this.value.toLowerCase();
  const filtered = contacts.filter(c =>
    c.name.toLowerCase().includes(q) || c.phone.includes(q)
  );
  displayContacts(filtered);
});

// Init
fetchContacts();
