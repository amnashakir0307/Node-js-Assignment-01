const fs = require('fs');

function addTask(myTask, callback) {
    fs.readFile('tasks.json', 'utf8', (err, data) => {
        let list = [];
        
        if (!err && data) {
            list = JSON.parse(data);
        }

        list.push(myTask);

        fs.writeFile('tasks.json', JSON.stringify(list), (err) => {
            if (err) {
                callback("Error");
            } else {
                callback(null, "Task saved!");
            }
        });
    });
}

function showTasks() {
    fs.readFile('tasks.json', 'utf8', (err, data) => {
        if (err) {
            console.log("No tasks.");
        } else {
            console.log(JSON.parse(data));
        }
    });
}

addTask("Node assignment", (err, msg) => {
    if (err) {
        console.log(err);
    } else {
        console.log(msg);
        showTasks();
    }
});