fetch("https://jsonplaceholder.typicode.com/users/1")
.then(response => {
    if (!response.ok) {
        throw new Error("Something went wrong");
    }
    return response.json();
})
.then(data => {
    console.log(data);
})
.catch(error => {
    console.log("Error:", error.message);
});