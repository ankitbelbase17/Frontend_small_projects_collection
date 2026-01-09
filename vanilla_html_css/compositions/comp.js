

function Multiply(args){
  return args[0] * args[1];
}

function Add(a ,b){
  return parseInt(a + b);
};

function Square(nums){
  return nums * nums;
};

const composeFunctions = (...fns) => (...value) => fns.reduce((a,b) => b(a), value);
const task = composeFunctions(Add, Square);
console.log(task(2 ,4)); 