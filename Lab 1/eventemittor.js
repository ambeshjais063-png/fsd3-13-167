<<<<<<< HEAD
import{EventEmitter}from "node:events";
const task = new EventEmitter();

const sayHi = (name) => {
    console.log(`Logged in ${name}`);
};
const starts = (name) => {
    console.log(`System Started `);
};
task.once("greet", starts);
task.on("greet", sayHi);

task.emit("greet", "Adarsh Singh");
task.emit("greet", "Ankur Singh");
=======
import{EventEmitter}from "node:events";
const task = new EventEmitter();

const sayHi = (name) => {
    console.log(`Logged in ${name}`);
};
const starts = (name) => {
    console.log(`System Started `);
};
task.once("greet", starts);
task.on("greet", sayHi);

task.emit("greet", "Adarsh Singh");
task.emit("greet", "Ankur Singh");
>>>>>>> 416e2e3d2006dce0b614a5c917b7393e4a245e7b
task.emit("greet", "Kushagra Singh");