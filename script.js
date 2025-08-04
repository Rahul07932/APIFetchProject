const input = document.getElementById("input");
const btn = document.getElementById("btn");
const toggleDarkMode = document.getElementById("darkModeToggle");

const idElement = document.getElementById("id");
const firstnameElement = document.getElementById("firstname");
const lastnameElement = document.getElementById("lastname");
const ageElement = document.getElementById("age");
const errorElement = document.getElementById("error");
const userImage = document.getElementById("userImage");
const userCard = document.getElementById("userCard");
const titleElement=document.getElementById("title")

userCard.style.display = "none";


async function getData() {
    const userId = input.value.trim();
    errorElement.innerText = "";
    userCard.style.display = "none"; 

    if (!userId) {
        errorElement.innerText = "Please enter an ID";
        return;
    }

    try {
        const response = await axios.get(`https://dummyjson.com/users/${userId}`);
        const data = response.data;

        idElement.innerText = `ID: ${data.id}`;
      
        firstnameElement.innerText = `First Name: ${data.firstName}`;
        lastnameElement.innerText = `Last Name: ${data.lastName}`;
        ageElement.innerText = `Age: ${data.age}`;
        
   
        userImage.src = data.image;

        userCard.style.display = "inline-block";
    } 
    catch (error) {
        errorElement.innerText = "User not found";
        userCard.style.display = "none"; 
    }
}

btn.addEventListener("click", getData);


toggleDarkMode.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
});










