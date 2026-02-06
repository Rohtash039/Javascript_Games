let Todo = [];
let req = prompt("please enter your request");

while(true){
    if(req == 'List'){
        for(list of Todo){
            console.log(list);
        }
    }
    else if(req == 'Add'){
        let add = prompt("please enter your submission");
        Todo.push(add);
        console.log("task added");
    }
    else if(req == 'delete'){
        let idx = prompt("please enter your idx that you have to delete");
        Todo.splice(idx, 1);
        console.log("task deleted");
    }
    else if(req == 'quit'){
        console.log("you are exit");
        break;
    }

    req = prompt("please renter your request");
}