async function info() {
    const response = await fetch(`https://dummyjson.com/todos`);
    const data = await response.json();
    console.log(data);
    const div = document.querySelector(`.task`);
    data.todos.forEach(element => {
        div.innerHTML += `<p id=${element.id}><button onClick="deleteToDo()">Удалить</button> ${element.id}: ${element.todo}</p>`
    });
}

info();

document.querySelector(`button`).addEventListener(`click`, async () => {
    const obj = {
        todo: document.querySelector(`input`).value,
        completed: false,
        userId: 5,
    }
    const request = await fetch(`https://dummyjson.com/todos/add`, {
        method: "POST",
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(obj)
    })
    const json = await request.json();
    console.log(json);
    const div = document.querySelector(`.task`);
    div.innerHTML += `<p id=${tast.id}><button onClick="deleteToDo()">Удалить</button> ${div.children.length + 1}: ${json.todo}</p>`;
})

async function deleteToDo() {
    const idDel = document.activeElement.parentNode.id;
    const request = await fetch(`https://dummyjson.com/todos/${idDel}`, {
        method: 'DELETE',
    })
    const json = await request.json();
    console.log(json);
    document.activeElement.parentNode.style = "display: none";
}