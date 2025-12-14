
const firebaseConfig = {
  apiKey: "AIzaSyCZkh3czMF2NZhMkWv9ixbIvDRkNnd6Ti4",
  authDomain: "softwerinzinjering.firebaseapp.com",
  databaseURL: "https://softwerinzinjering-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "softwerinzinjering",
  storageBucket: "softwerinzinjering.firebasestorage.app",
  messagingSenderId: "579771022466",
  appId: "1:579771022466:web:34505681037b31e891089b",
  measurementId: "G-DYP2HH8ESR"
};


firebase.initializeApp(firebaseConfig);
const database = firebase.database();
const booksRef = database.ref("books");


const titleInput = document.getElementById("titleInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("bookList");


addBtn.addEventListener("click", () => {
  if (titleInput.value.trim() === "") return;

  booksRef.push({
    title: titleInput.value
  });

  titleInput.value = "";
});

booksRef.on("value", snapshot => {
  list.innerHTML = "";

  snapshot.forEach(child => {
    const data = child.val();
    const li = document.createElement("li");
    li.textContent = data.title;


    const del = document.createElement("button");
    del.textContent = "X";
    del.addEventListener("click", e => {
      e.stopPropagation();
      booksRef.child(child.key).remove();
    });

    li.appendChild(del);
    list.appendChild(li);
  });
});
