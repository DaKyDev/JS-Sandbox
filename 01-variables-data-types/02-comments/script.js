// This is a single line of code

/*
Multi-line comment

console.log(100); 
console.log('Hello, World!');
console.log(20, 'Bye!', true);
*/
const x = 100;

console.log(x);

console.error('This is an error message');

console.warn('This is a warning message');

console.table({ name: 'Alice', age: 30, city: 'New York' });

console.group('simple');
console.log(x);
console.error('This is an error message');
console.warn('This is a warning message');
console.groupEnd('simple');

const styles = 'padding: 10px; background-color: white; color: red';
console.log('%cStyled Text', styles);

