/*
"use strict";
alert('hi,bro!');//rкак ты
норм

let num =123;
alert(num)



let a =1;
let b =2;
let c=3;

let a=1,b=2,c=3;

let a,b,c;
a=1;
b=2;
c=3;

let a ;
a=10;
alert(a);
a=20;
alert(a);

let a= 1+2+3;
alert(a)

let a=10;
let b=2;
alert(a+b);
alert(a-b);
alert(a*b);
alert(a/b);

let c=10;
let d=5;
let result=c+d;
alert(result)

let a=1;
let b =2;
let c =3;
alert(a+b+c);

let a=10;
let b =5;
let c =a-b;
let d =7;
let result =c+d;
alert(result);

let a = 5 + 5 * 3;
alert(a);// выведет 20 (результат 5+15)

let a = 5 + 5 * 3 + 3;
alert(a);// выведет 23 (результат 5+15+3)

let a = 8 / 2 + 2;
alert(a);// выведет 4 (результат 4+2)

let a = 8 + 2 / 2;
alert(a);// выведет 9 (результат 8+1)


let a = 8 / 2 * 2;
alert(a);// выведет 8 (результат 4*4)


let a = 8 * 4 / 2 / 2;
alert(a); // выведет 8 (результат 32/4)


let a = (2 + 3) * (2 + 3);
alert(a);//выведет 25 (результат 5*5)

let a = (2 + 3) * 2 + 3;
alert(a);//выведет 13 (результат 10+3)

let a = 2 * (2 + 4 * (3 + 1));
alert(a);//выведет 36 (результат 18*2)

let a = 2 * 8 / 4;
alert(a);//выведет 4

let a = (2 * 8) / 4;
alert(a);//выведет 4

let a = 2 * (8 / 4);
alert(a);//выведет 4

let a=1.5;
let b =0.75;
alert(a+b);


let a = -100;
alert(a);
 

let a =67;
let b = -a;
alert(b);





let a = 13;
let b = 5;
alert(a/b);





let a =10;
let b = 2;
alert(b**a);

let a = 3 * 2 ** 3;
alert(a);//выведет 24 

let a = (3 * 2) ** 3;
alert(a);//выведет 216

let a = 3 * 2 ** (3 + 1);
alert(a);//выведет 48


let a = 2 ** 3 * 3;
alert(a);//выведет 24 


let a = 3 * 2 ** 3 * 3;
alert(a);//выведет 72

let str = 'Хасанов Эрлан';
alert(str);

let str = 'abc';
alert(str + '!!!')

let str1 ='java';
let str2='script';
alert(str1+str2);


let str1='hello';
let str2 = 'world';
alert(str1+' '+str2);


let str ='abc';
alert(str.length);

let str1 = 'xxx';
let str2 = 'yyy';
let txt = `aaa ${str1} bbb ${str2} ccc`;

let str = `a
b
c`;

alert(str);


let a = undefined;
alert(a);

let a = null;
alert(a);

let a = true;
alert(a);

let a=false;
alert(a);

let str1='abc';
let str2 = 'ert';
alert(str1*str2);


alert(10/0)

alert(-10/0)


let a =6767;
console.log(a);

let a=6;
let b =7;
let c =67;
console.log(a,b,c);


let a=6;
console.log(a);
let str ='ertetr';
console.log("str");


alert(eee);


const PI =3.14;
let r = 10;

let length = 2 * PI * r;


alert(length);


let a = '5' + '2';
alert(a);//52



let a = '5' + 2;
alert(a);//52


let a = 5 + '2';
alert(a);//52


let a = 5 + 2;
alert(a);//7


let a = '5' * '2';
alert(a);//10


let a = '5' - '2';
alert(a);//3


let a = '5' / '2';
alert(a);//2.5


let a = '5' % '2';
alert(a);//1


let a = '5s' * '2';
alert(a);//NaN


let a = '5s' + '2';
alert(a);//5s2


let a = (-'5') + (-'2');
alert(a);//-7



let a = '5' * 1 + '2' * 1;
alert(a);//7


let a = '5' * '1' + '2' * '1';
alert(a);//7


let a = '' + 3 + 1;
alert(a);//31



let a = Number('10');
let b = Number('20');
alert(a+b);

alert( Number('2') + Number('3') );//5


alert( 2 + Number('3') );//5


alert( '2' + Number('3') );//23


let a = '2';
let b = '3';
alert(+a + +b); 


let num1= parseInt('5px');
let num2= parseInt('6px');
alert(num1+num2)




let num1 = parseFloat('5.5px');
let num2= parseFloat('6.25px');
alert(num1+num2)




let num1 = parseFloat('5.5px');
let num2= parseFloat('6.25px');
let num = num1+num2;
let resul=num + 'px';

alert(resul);
console.log(resul);


let a =1;
let b =2;
alert(String(a)+String(b));

let a=123456;
alert(String(a).length);



let a=123456;
let b=123456;

let a1=String(a);
let b1 =String(b);

alert(a1.length + b1.length);


alert(true + 3);//4



alert(true + true);//2

alert(true - true);//0

alert(true + false);//1

alert('1' + true);//1true


alert( String(true) + 1 );//true1


alert( String(true) + Number(true) );//true1

let test = Boolean(3);
alert(test);//true



let test = Boolean(0);//false
alert(test);


let test = Boolean(-1);//true
alert(test);


let test = Boolean(-0);//false
alert(test);


let test = Boolean(+0);//false
alert(test);


let test = Boolean('abc');//true
alert(test);



let test = Boolean('');//false
alert(test);


let test = Boolean('0');//true
alert(test);


let test = Boolean(true);//true
alert(test);


let test = Boolean(false);//false
alert(test);


let test = Boolean('true');//true
alert(test);


let test = Boolean('false');//true
alert(test);

let test = Boolean(null);//false
alert(test);

let test = Boolean('null');//true
alert(test);

let test = Boolean(undefined);//false
alert(test);

let test = Boolean('undefined');//true
alert(test);

let test = Boolean(NaN);//false
alert(test);




let test = Boolean('NaN');//true
alert(test);

let test = Boolean(3 * 'abc');//false
alert(test);


let test = Boolean(Infinity);//true
alert(test);


let test = Boolean(1 / 0);//true
alert(test);


let str ='abcde';

alert(str[0]);
alert(str[2]);
alert(str[4]);

let str ='abcde';
let num=str[4] + str[3] + str[2] + str[1] + str[0];
alert(num)


let str ='abcde';

let num =3;

alert(str[num]);


let str ='abcde';
alert(str[str.length-1])


let str ='abcde';
alert(str[str.length-2])

let str ='abcde';
alert(str[str.length-3])


let test = '12345';
alert(Number(test[0])+Number(test[1])+Number(test[2])+Number(test[3])+Number(test[4]))


let test=String(12345);
alert(Number(test[0])+Number(test[1])+Number(test[2])+Number(test[3])+Number(test[4]))


let test=String(12345);
alert(Number(test[0])*Number(test[1])*Number(test[2])*Number(test[3])*Number(test[4]))


let test=String(12345);
let tutu= test[4]+test[3]+test[2]+test[1]+test[0];
alert(tutu);


let num = 1;
num = num + 1;
num = num + 1;

alert(num);//3

let num = 1;
num = num + 2;
num = num + 3;

alert(num);//6


let num = 47;
num +=7;
num -=18;
num *=10;
num /=15;
alert(num);


let num = 10;
num++;
num++
num--;

alert(num);

let num = 3;
alert(++num);//4

let num = 3;
alert(num++);//3


let num = 3;
alert(--num);//2


let num = 3;
alert(num--);//3


let num1 = 3;
let num2 = ++num1;
alert(num1);//4
alert(num2);//4

let num1 = 3;
let num2 = num1++;
alert(num1);//4
alert(num2);//3




let num1 = 3;
let num2 = --num1;
alert(num1);//2
alert(num2);//2


let num1 = 3;
let num2 = num1--;
alert(num1);//2
alert(num2);//3

let num1 = 3;
num1++;
let num2 = num1--;
alert(num1++);
alert(--num2);


alert(0.1 * 0.2);

alert(0.3 - 0.1);




let name =prompt('Ваш возраст?');
alert('Ваш возраст: ' + name);



let num1 = prompt('nam');
let num2 = prompt('username');
alert(Number(num1) + Number(num2))


let num1 = prompt('nam');
alert(Number(num1)*Number(num1))



let num1 = prompt('длина');
let num2 = prompt('ширина');
alert(Number(num1)+Number(num2)+Number(num1)+Number(num2))



document.write('hi');


document.write('<i>hi<i/>');

let str = 'text';
document.write('<i>'+str+'<i/>')

document.write('1<br>');
document.write('2<br>');
document.write('3<br>');
document.write('4<br>');
document.write('5<br>');



let num1 = 1;
let num2 = 2;
console.log('сумма: ' + (num1 + num2));

let a = 1;
let b = 2;
console.log(a + b );

let num = '123';
let sum = Number(num[0]) + Number(num[1]) + Number(num[2]);
console.log(sum);

let num = '123';
console.log(num[0]);


let a = 0;
console.log(++a);

let num = '123';
console.log(num.length);


let a = 24 * 60 * 60;
console.log(a);

let num = '123';
let str = String(num);
console.log(num.length);


let num = '123';
let str = String(num);
console.log(num[num.length-1]);


let num = '123';
let str = String(num);
console.log(str.length);

let num = '123';
let str = String(num);
console.log(str.length);


let num = '123';
let str = String(num);
console.log(str[str.length-1]);


let a = '123';
let b = '456';
let s = Number(a) + Number(b);

console.log(s);


alert(60 * 60*24);

alert(60 * 60*24*30);

alert(60 * 60*24*365);

alert(60*24);
alert(60*24*365);



alert(1024 * 1024); 


alert(1024 * 1024 * 1024); 


alert(10 * 1024 * 1024 * 1024); 

alert(1024 * 1024 * 1024);


alert(1024 * 1024 * 1024 * 1024);




let r = 5; 


let s = Math.PI * (r * r); 

alert(s);


let a =5;
let s = a*a;
alert(s)

let a =5;
let b =2;
let s = a*b;
alert(s)

let a =5;
let b =2;
let p = a+b+a+b;
alert(p)



let tc=1;
let fc= tc*(9/5)+32;
alert(fc)

let fc=1;
let tc= (fc-32) *(5/9);
alert(tc)



























Массивы


let arr=[ 6 ,7 ,6 ,7 ,67];
alert(arr);
console.log(arr);


let arr=[ 'a','r','r'];
alert(arr);
console.log(arr);

let arr=[1,2,3];
console.log(arr[0]);
console.log(arr[1]);
console.log(arr[2]);




let arr = [1, 2, 3];
let b = Number(arr[0])+Number(arr[1])+Number(arr[2]);

alert(b)


let arr = ['a', 'b', 'c', 'd'];
let mas=arr[0] + '+'+arr[1]+'+'+arr[2]+'+'+arr[3];
alert(mas)



let arr = ['a', 'b', 'c'];
console.log(arr.length)

let arr = ['a', 'b', 'c'];
console.log(arr[arr.length - 1])



let arr = ['a', 'b', 'c'];
arr[0]=1;
arr[1]=2;
arr[2]=3;
alert(arr)


let arr = [1,2];
arr[0]=arr[0]+3;
arr[1]=arr[1]+3;

alert(arr)


let arr = [1, 2, 3];
arr[0]++;
arr[1]++;
arr[2]++;
alert(arr)


let arr = [];
arr[0]=1;
arr[1]=2;
arr[2]=3;
alert(arr)


let arr = [1, 2, 3];
arr[3]=4;
arr[4]=5;
alert(arr);


let arr = [];

arr[3] = 'a';
arr[8] = 'b';

alert(arr.length)

let arr = [];

arr.push('1');
arr.push('2');
arr.push('3');
alert(arr);



let arr = [1, 2, 3];
arr.push('4');
arr.push('5');
alert(arr);

let arr = ['a', 'b', 'c'];
let key = 2;
alert(arr[key]);



let arr = [1, 2, 3, 4, 5];

let key1 = 1;
let key2 = 2;

alert(arr[key1]+arr[key2]);



let arr = ['a', 'b', 'c', 'd', 'e'];

delete arr[1];
delete arr[2];

alert(arr.length)


let arr = [1, 2, 3, 4, 5];
console.log(arr[arr.length-1]);

let arr = [1, 2, 3, 4, 5];
console.log(arr[1] + arr[2] + arr[3] + arr[4] + arr[0]);



let arr = [1, 2, 3, 4, 5];
console.log(arr.length);



let arr = [1, 2, 3, 4, 5];
console.log(arr.length);

*/


























































////Объекты в JavaScript

/*
let odj={1: 'Понедельник', 2:'Вторник', 3:'Среда' ,4:'Четверг',5:'Пятница',6:'Суббота',7:'Воскресенье'};
console.log(odj);



let months = {1: 'Январь',2: 'Февраль',3: 'Март',4: 'Апрель',5: 'Май',6: 'Июнь',7: 'Июль',8: 'Август',9: 'Сентябрь',10: 'Октябрь',11: 'Ноябрь', 12: 'Декабрь'
};

console.log(months);


let user ={name:'Имя',surname:'Фамилия',patronymic: 'Отчество'};
console.log(user.name +' '+ user.surname+' '+user.patronymic);



let date ={ year:'Год',month:'Месяц',day:'день'};
console.log(date.day+'-'+date.month+'-'+date.day);


let obj = {
	'1a': 1,
	b2: 2,
	'c-c': 3,
	'd 4': 4,
	e5: 5
};


let obj = {
	'1a': 1,
	b2: 2,
	'c-c': 3,
	'd 4': 4,
	e5: 5
};

console.log(obj['1a']);
console.log(obj['b2']);
console.log(obj['c-c']);
console.log(obj['d 4']);
console.log(obj['e5']);



let obj = {x: 1, y: 2, z: 3};

obj.x = obj.x ** 2;
obj.y = obj.y ** 2;
obj.z = obj.z ** 2;

console.log(obj);




let odj ={};
odj['a']=1;
odj['b']=2;
odj['c']=3;
console.log(odj);



let user = {
    age: 67,
    name: 'Дима',
    city: 'Крым'
};

console.log(user.name);  
console.log(user.age);   
console.log(user.city);  





let obj = {x: 1, y: 2, z: 3};


let keys=Object.keys(obj);

console.log(keys);





let obj = {x: 1, y: 2, z: 3};

let keys=Object.keys(obj);
console.log(Object.keys(obj).length);



let obj = {x: 1, y: 2, z: 3};

let key= 'x';
console.log(obj[key]);

 

let obj = {x: 1, y: 2, z: 3};
console.log(obj.x);




let obj = {x: 1, y: 2, z: 3};
let key = 'x';
console.log(obj[key]);


92
let obj = {x: 1, y: 2, z: 3};

let prop = 'x';
console.log(obj[prop]);



let obj = {x: 1, y: 2, z: 3};

let prop = 'x';
console.log(obj[prop]);




let key = 'x';

let obj = {
	[key]: 1,
	y: 2,
	z: 3
};



let obj = {
	[key1]: 1,
	[key2]: 2,
	[key3]: 3
};


let key1 = 'x';
let key2 = 'y';
let key3 = 'z';



let odj={
	x: 1,
	y: 2,
	z: 3
};
console.log('x' in odj);// выведет true
console.log('w' in odj);// выведет false





let obj = {x: 1, y: 2, z: 3};
delete obj.x;

console.log('x' in obj);//false





console.log(typeof{x: 1, y: 2, z: 3 });//object



console.log( typeof {} );//object


let obj={x: 1, y: 2, z: 3};
console.log(typeof odj);//undefined



let obj = {x: 1, y: 2, z: 3};
console.log( typeof obj['x'] );//number


console.log( typeof {x: 1, y: 2, z: 3} );//object



console.log( typeof [1, 2, 3] );//object




let arr = [1, 2, 3];
console.log( typeof arr );//object


let arr = [1, 2, 3];
console.log( typeof arr[0] );//number


let arr = ['1', '2', '3'];
console.log( typeof arr[0] );//string


console.log(Array .isArray([1,2,3]));//true



console.log( Array.isArray({x: 1, y: 2, z: 3}) );//false


let test = {x: 1, y: 2, z: 3};
console.log(test);//объект


let test = {x: 1, y: 2, z: 3};
console.log(test.x);//примитив



let test = [1, 2, 3];
console.log(test);//объект


let test = [1, 2, 3];
console.log(test[1]);//примитив



let test1 = [1, 2, 3];
let test2 = 1;

console.log(test1);//объект



let test1 = [1, 2, 3];
let test2 = 1;

console.log(test1[test2]);//примитив


String, Number,null, undefined,Boolean,Symbol,BigInt




let arr1 = [1, 2, 3];
let arr2 = arr1;

arr1[0] = 'a';
console.log(arr2);//['a', 2, 3]



let arr1 = [1, 2, 3];
let arr2 = arr1;

arr1[0] = 'a';
arr2[1] = 'b';

console.log(arr1);//['a', 'b', 3]



let arr1 = [1, 2, 3];
let arr2 = arr1;

arr1[0] = 'a';
arr2[0] = 'b';

console.log(arr2);//['b', 2, 3]





const arr = ['a', 'b', 'c'];
arr[1] = '!';
console.log(arr);//['a', '!', 'c']


const arr = ['a', 'b', 'c'];
arr = [1, 2, 3];
console.log(arr);//ошибка



const arr = ['a', 'b', 'c'];
arr = ['a', 'b', 'c'];
console.log(arr);//ошибка


const arr=[1,2,3,4,5]
const res= arr[1]+arr[2];
console.log(res);



let obj = {x: 1, y: 2, z: 3};
console.log(obj['x']);



let obj = {x: 1, y: 2, z: 3};
let key = 'x';

console.log(obj[key]);



let obj = {x: 1, y: 2, z: 3};
let sum = obj.x + obj.y + obj.x;

console.log(sum);


let obj = {x: 1, y: 2, z: 3};
console.log(Object.keys(obj).length);
















































































														Условия
														
														
																		
														
														
														
let test = 0; 
														
if (test > 10) {
	console.log('+++');
} else {
console.log('---');
													}
													
													
													
													
let test = 0; 
													
	if (test > 10) {
  console.log('+++');
} else {
	console.log('---');
}







let test = 0; 
														
if (test => 10) {
	console.log('+++');
} else {
console.log('---');
}
													
	

let test = 0; 
														
if (test <= 10) {
	console.log('+++');
} else {
console.log('---');
}





let test = 10; 

if (test == 10) {
	console.log('+++');
} else {
	console.log('---');
}



let test = 1; 

if (test != 10) {
	console.log('+++');
} else {
	console.log('---');
}





let test1=67;
let test2=99;
if (test1>test2){
	console.log('test1');
}else {
	console.log('test2');

}





let test1=67;
let test2=99;
if (test1==test2){
	console.log('+++');
}else {
	console.log('---');

}





let test1='qqq';
let test2='qqq';

if(test1==test2){
	console.log('+++');
	
}else{
	console.log('---');

}






let test1 = '123';
let test2 = 123;
if(test1==test2){
	console.log('+++');
	
}else{
	console.log('---');

}





let test1 = '3';
let test2 = '3';
		
if (test1 == test2) {
	console.log('+++');
} else {
	console.log('---');
}+++

let test1 = '3';
let test2 = '3';

if (test1 === test2) {
	console.log('+++');
} else {
	console.log('---');
}+++




let test1 = 3;
let test2 = '3';

if (test1 == test2) {
	console.log('+++');
} else {
	console.log('---');
}+++





let test1 = 3;
let test2 = '3';
		
if (test1 === test2) {
	console.log('+++');
} else {
	console.log('---');
}---

let test1 = 3;
let test2 = 3;
		
if (test1 === test2) {
	console.log('+++');
} else {
	console.log('---');
}+++



let test1 = '3';
let test2 = '3';

if (test1 != test2) {
	console.log('+++');
} else {
	console.log('---');
}---


let test1 = '3';
let test2 = '3';

if (test1 !== test2) {
	console.log('+++');
} else {
	console.log('---');
}---





let test1 = 3;
let test2 = '3';

if (test1 != test2) {
	console.log('+++');
} else {
	console.log('---');
}---










let test1 = 3;
let test2 = '3';

if (test1 !== test2) {
	console.log('+++');
} else {
	console.log('---');
}+++



let test1 = 3;
let test2 = 2;

if (test1 !== test2) {
	console.log('+++');
} else {
	console.log('---');
}++






let num =59;
if(num >0 && num <5){
	console.log('+++');
} else {
	console.log('---');
}



let num =67;
if (num =>10 && num<=20){
	console.log('+++');
} else {
	console.log('---');
}+++




let num1 = 1; 
let num2 = 3;

if (num1 <= 1 && num2 >= 3) {
	console.log('+++');
} else {
	console.log('---');
}+++




let num1 = -10;
let num2 = -10;

if (num1 >= 0 || num2 >= 0) {
	console.log('+++');
} else {
	console.log('---');
} ---





let num1 = 0;
let num2 = 0;

if (num1 >= 0 || num2 >= 0) {
	console.log('+++');
} else {
	console.log('---');
}+++



let num1 = 0;
let num2 = 5;

if (num1 >= 0 || num2 >= 0) {
	console.log('+++');
} else {
	console.log('---');
}+++


let num1 = 5;
let num2 = 5;

if (num1 >= 0 || num2 >= 0) {
	console.log('+++');
} else {
	console.log('---');
}+++





let num1 = -5;
let num2 = 15;

if (num1 >= 0 || num2 >= 0) {
	console.log('+++');
} else {
	console.log('---');
}+++




let num = 1;

if (num == 0 || num == 1) {
	console.log('+++');
} else {
	console.log('---');
}+++




let num = 2;

if (num == 0 || num == 1) {
	console.log('+++');
} else {
	console.log('---');
}---



let num = 2;

if (num == 0 || num == 1 || num == 2) {
	console.log('+++');
} else {
	console.log('---');
}+++




if (num == 0 || num > 1 && num < 5 ) {
	console.log('+++');
} else {
	console.log('---');
}//работает && 






let num = 3;

if (num > 5 && num < 10 || num == 20) {
	console.log('+++');
} else {
	console.log('---');
}//приоритет &&



let num = 3;

if (num > 5 || num > 0 && num < 3) {
	console.log('+++');
} else {
	console.log('---');
}//приоритет &&





let num = 3;

if (num == 9 || num > 10 && num < 20 || num > 20 && num < 30) {
	console.log('+++');
} else {
	console.log('---');
}



if (!( num1 < 0 && num2 > 10 ) ){
	console.log('+++');
} else {
	console.log('---');
}





let test = true;

if (test === true) {
	console.log('+++');
} else {
	console.log('---');
}


let test = true;

if (test = false) {
	console.log('+++');
} else {
	console.log('---');
}




false,0,  null, undefined, NaN




let test = 1;
		
if (test == true) {
	console.log('+++');
} else {
	console.log('---');
}+++


let test = 0;
		
if (test == true) {
	console.log('+++');
} else {
	console.log('---');
}//---




let test = 1;

if (test == false) {
	console.log('+++');
} else {
	console.log('---');
}---


let test = 1;

if (test != true) {
	console.log('+++');
} else {
	console.log('---');
}---





let test = '';

if (test == false) {
	console.log('+++');
} else {
	console.log('---');
}+++


let test;

if (test == true) {
	console.log('+++');
} else {
	console.log('---');
}---





let test = 3 * 'a';

if (test == true) {
	console.log('+++');
} else {
	console.log('---');
}---




let test = true;

if (test ) {
	console.log('+++');
} else {
	console.log('---');
}



let test = true;

if (!test ) {
	console.log('+++');
} else {
	console.log('---');
}


let test = true;

if (test != true) {
	console.log('+++');
} else {
	console.log('---');
}





let test = true;

if (test != true) {
	console.log('+++');
} else {
	console.log('---');
}




let test = true;

if (test) {
	console.log('+++');
} else {
	console.log('---');
}





let test = 3;

if (test) {
	console.log('+++');
} else {
	console.log('---');
}//+++








let test = 'abc';

if (test) {
	console.log('+++');
} else {
	console.log('---');
}+++





let test = '';

if (test) {
	console.log('+++');
} else {
	console.log('---');
}---



let test = 3 * 'abc';

if (test) {
	console.log('+++');
} else {
	console.log('---');
}---





let test = null;

if (test) {
	console.log('+++');
} else {
	console.log('---');
}---




let test = false;

if (test) {
	console.log('+++');
} else {
	console.log('---');
}---





let test;

if (test) {
	console.log('+++');
} else {
	console.log('---');
}---






let test = 0;

if (test) {
	console.log('+++');
} else {
	console.log('---');
}---



let test = '0';

if (test) {
	console.log('+++');
} else {
	console.log('---');
}+++





let test = -1;

if (test) {
	console.log('+++');
} else {
	console.log('---');
}+++




let test1 = true;
let test2 = true;

if (test1  && test2 ) {
	console.log('+++');
} else {
	console.log('---');
}



let test1 = true;
let test2 = true;

if (test1  && !test2 ) {
	console.log('+++');
} else {
	console.log('---');
}



let test1 = true;
let test2 = true;

if (!test1  && !test2 ) {
	console.log('+++');
} else {
	console.log('---');
}





let test1 = true;
let test2 = true;

if (test1  && test2 ) {
	console.log('+++');
} else {
	console.log('---');
}




let test1 = true;
let test2 = true;
let test3 = true;

if (test1  && test2  && test3 ) {
	console.log('+++');
} else {
	console.log('---');
}






let test1 = true;
let test2 = true;
let test3 = true;

if (test1  || test2  && test3 ) {
	console.log('+++');
} else {
	console.log('---');
}





let test1 = true;
let test2 = true;
let test3 = true;

if (test1  || !test2  && !test3 ) {
	console.log('+++');
} else {
	console.log('---');
}






let test=10;
if(test==10){
	console.log('yes');
	
}





if (test > 0) 
console.log('+++');
else 
	console.log('---');



if (test > 0) console.log('+++');




let day =15;
if(day<=10){
	console.log('первая декада')
	
}else if (day<=20){
	console.log('вторая декада')
}else if (day<=31){
	console.log('третья декада')
}else{
	console.log('----')
}



let day =32;
if(day<=10){
	console.log('первая декада')
	
}else if (day<=20){
	console.log('вторая декада')
}else if (day<=31){
	console.log('третья декада')
}else{
	console.log('ошибка')
}




let num =67;

if (num >=10 && num <=99){
	let sum=Number(String(num)[0]) + Number(String(num)[1]);
	
	
	if(sum<=9){
		console.log('сумма цифр однозначна');
		
	}else{
		console.log('сумма цифр двухзначна');
	
}
}
else {
    console.log('число не попадает в диапазон от 10 до 99');
}








let lang = 'ru';

switch (lang){
case 'ru':
	console.log('rus');
	break;
	case 'en':
	console.log('eng');
	break;
	case 'de':
	console.log('deu');
	break;
	default:
	console.log('ошибка');
	break;
	}
				








let num = 1;
let res = num >= 0 ? '1' : '2';

console.log(res);





let a = 2 * (3 - 1);
let b = 6 - 2;




console.log(a==b);


let a = 5 * (7 - 4);
let b = 1 + 2 + 7;


console.log(a>b);

let a = 2 ** 4;
let b = 4 ** 2;

console.log(a!==b);


let ok = confirm('Есть вам 18?');

if(ok){
	console.log('Добро пожаловать! ');
	
}else {
	console.log('Доступ к пользователю запрещён');
}


let age = 17;
let adult;
if (age >= 18) {
	adult = true;
} else {
	adult = false;
}

console.log(adult);




let age = 17;
let adult;

if (age >= 18) {
	adult = true;
} else {
	adult = false;
}

console.log(adult);




let age = 17;
let adult;

if (age >= 18) {
	adult = true;
} else {
	adult = false;
}

console.log(adult);




let age = 17;
let res;

if (age >= 18) {
	if (age <= 23) {
		res = 'от 18 до 23';
	} else {
		res = 'больше 23';
}
} else {
	res = 'меньше 18';
}

console.log(res);





let age = 19;
let res;

if (age >= 18) {
	res;
	
	if (age <= 23) {
		res = 'от 18 до 23';
	} else {
		res = 'больше 23';
}
} else {
	res = 'меньше 18';
}

console.log(res);






let min = 22;

if (min >= 0 && min <= 19) {
	console.log('1 ');
}

if (min >= 20 && min <= 39) {
	console.log('2 ');
}

if (min >= 40 && min <= 59) {
	console.log('3 ');
}





let arr='6767';

if (arr.length>=3){
	sum=Number(String( arr)[0])+Number(String(arr)[1])+Number(String(arr)[2])+Number(String(arr)[3]);
	console.log(sum);
	
}







let str ='asdfg';
if (str[0]=='a'){
	console.log('+++');
	
}



let str ='asdfx';
let tutu=str[str.length-1];
if (tutu=='x'){
	console.log('+++');
	
}


let str='abcde';
if (str[0]=='a'|| str[0]=='b'){
	console.log('+++');
	
}




let num = 1234;
let str = String(num);

if (str[3]==0){
	console.log('+++');
	
}else{
	console.log('---');

}


let num =1234;
let str = String(num);

if (str%2==0){
	console.log('+++');
	
}else{
	console.log('---');
	
}





let a =11;
let b =2;

if (a%b==0){
	console.log('чётное');
	
}else{
	console.log('не чётное');
	
}





let a =14;

if (a%3==0){
	console.log('делится на 3');
	
}else{
	console.log('не делитсяна 3');
	
}





let num1 = 1;
let num2 = 2;

if (num1 + num2 === 3) {
	console.log('+++');
} else {
	console.log('---');
}






let num1 = '1';
let num2 = '2';

if (Number(num1) + Number(num2) === 3) {
	console.log('+++');
} else {
	console.log('---');
}



let num1 = '1';
let num2 = '2';

if (Number(num1) + Number(num2) === 3) {
	console.log('+++');
} else {
	console.log('---');
}




let num = 123;

if (String(num)[0] === '1') {
	console.log('+++');
} else {
	console.log('---');
}




let num = 123;

if (String(num)[0] === '1') {
	console.log('+++');
} else {
	console.log('---');
}





let num = 123;

if (String(num)[0] === '1') {
	console.log('+++');
} else {
	console.log('---');
}





let num = 123;
let first = String(num)[0];

if (first === '1') {
	console.log('+++');
} else {
	console.log('---');
}




let num = 12;

if (String(num.length === 2)) {
	console.log('+++');
} else {
	console.log('---');
}






let num = 12;
let str = String(num);

if (str.length === 2) {
	console.log('+++');
} else {
	console.log('---');
}





let num = 12;

if (String(num.length === 2)) {
	console.log('+++');
} else {
	console.log('---');
}









let num = 12;

if (String(num.lenght === 2)) {
	console.log('+++');
} else {
	console.log('---');
}






let num = '123033'; // берем в кавычки, чтобы обращаться к цифрам

let sum1 = Number(num[0]) +  Number(num[1]) +  Number(num[2]);
let sum2 =  Number(num[3]) +  Number(num[4]) +  Number(num[5]);

if (sum1 == sum2) {
	console.log('суммы равны');
} else {
	console.log('суммы не равны');
}






let month = 6;

if (month == 12 || month == 1 || month == 2) {
    console.log('зима');
} else if (month >= 3 && month <= 5) {
    console.log('весна');
} else if (month >= 6 && month <= 8) {
    console.log('лето');
} else if (month >= 9 && month <= 11) {
    console.log('осень');
} else {
    console.log('ошибка');
}





let str ='abcde';
if (str[0]=='a'){
	console.log('+++');
	
}else{
	console.log('---');
	
}



let num = 12345;


let tutu = String(num)[0];


if (tutu === '1' || tutu === '2' || tutu === '3') {
    console.log('Первая цифра — 1, 2 или 3');
} else {
    console.log('Первая цифра — другая');
}







let num = 123;


let str = String(num);


let sum = Number(str[0]) + Number(str[1]) + Number(str[2]);

console.log( sum);





let num ='123456';

let num1 = Number(num)[0]+Number(num)[1]+Number(num)[2];
let num2 = Number(num)[3]+Number(num)[4]+Number(num)[5];

if (num1==num2){
	console.log('+++');
	
}else{
	console.log('---');
	
}








































































































































Циклы







let arr = ['a', 'b', 'c', 'd', 'e'];
for(let elem of arr){
	console.log(elem);
	
}


let obj = {x: 1, y: 2, z: 3};

for (let key in obj) {
	console.log(key); 
}




let obj = {x: 1, y: 2, z: 3};

for (let key in obj) {
	console.log(obj[key]); 
}





let i =1;
while(i<=100){
	console.log(i);
	i++;
	
}



let i =11;
while(i<=33){
	console.log(i);
	i++;
	
}





let i =100;
while(i>0){
	console.log(i);
	i--;
	
}



let num = 67;
let iterations = 0;
while (num < 1000) {
    num = num * 3;
    iterations++;
}
console.log(num);        
console.log(iterations); 


 for (let i=1; i<=100;i++){
	console.log(i);
	
 }



 for (let i=0; i<=100;i += 2){
	console.log(i);
	
 }



 for (let i=1; i<=99;i += 2){
	console.log(i);
	
 }


for (let i = 100; i > 0; i--) {
	console.log(i); 
}



let arr = ['a', 'b', 'c', 'd', 'e'];

for(let i =0; i<arr.length;i++ ){
	console.log(arr[i]);
	
}






let arr = ['a', 'b', 'c', 'd', 'e'];

for (let i = 1; i < arr.length - 1; i++) {
    console.log(arr[i]);
}



let arr = ['a', 'b', 'c', 'd', 'e'];
for (let i = arr.length - 1; i >= 0; i--) {
	console.log(arr[i]);
}



let arr = ['a', 'b', 'c', 'd', 'e'];
		
for (let i = 0; i < arr.length; i++) {
	console.log(arr[i]);
}



let arr = [2, 5, 9, 15, 1, 4];

for(let elem of arr){
	if (elem >3 && elem <10){
		console.log(elem);
		
	}
}



let obj = {a: 1, b: 2, c: 3, d: 4, e: 5};

for (let key in obj) {
    if (obj[key] % 2 !== 0) {
        console.log(obj[key]);
    }
}



let res =0;

for(let i = 2; i<=100; i += 2){
	res=res+i;

}
console.log(res);




let res =0;

for(let i = 1; i<=99; i += 2){
	res=res+i;

}
console.log(res);


let product = 1;

for (let i = 1; i <= 20; i++) {
    product *= i;
}

console.log(product); 



let arr = [2, 5, 9, 3, 1, 4];
let res = 0;
for(let tutu of arr ){
	res+=tutu;
}
console.log(res);




let arr = [2, 5, 9, 3, 1, 4];
let sum = 0;

for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
        sum += arr[i];
    }
}

console.log(sum); 



let arr = [2, 5, 9, 3, 1, 4];
let sum = 0;

for (let i = 0; i < arr.length; i++) {
    sum += arr[i] * arr[i]; 
}

console.log(sum); // 136 





let arr = [2, 5, 9, 3, 1, 4];
let product = 1;

for (let i = 0; i < arr.length; i++) {
    product *= arr[i];
}

console.log(product); 





let str='';


for (i=0;i<5;i++){
	str+='-';
}

console.log(str);







let str='';


for (i=1;i<=9;i++){
	str+=i;
}

console.log(str);




let str='';

for(i=9;i>=1;i--)
{
	str+=i;
}

console.log(str);





let str = '-';

for (let i = 1; i <= 9; i++) {
    str += i + '-';
}

console.log(str); 




for (let i = 10; i <= 1000; i++) {
    let str = String(i);        
    console.log(str[0]);        
}



for (let i = 10; i <= 1000; i++) {
    let str = String(i); 
   
    let sum = Number(str[0]) + Number(str[1]); 
    console.log(sum);        
}


for (let i = 10; i <= 1000; i++) {
    let str = String(i); 
    if (str[0] === '1') { 
        console.log(i);
    }

}



for (let i = 10; i <= 1000; i++) {
    let str = String(i);
    
    
    let sum = Number(str[0]) + Number(str[1]); 
    
    if (sum === 5) {
        console.log(i);
    }
}





let arr = [1, 2, 3, 4, 5];

for (let elem of arr) 
	console.log(elem);






let arr = [1, 2, 3, 4, 5];

for (let elem of arr);
	console.log(elem);//ошибка



let arr = [5, 12, 8, 0, 4, 9];

for (let elem of arr) {
    if (elem === 0) {
        break; 
    }
    console.log(elem);
}



let arr = [10, 20, 30, -50, 40, 50];
let sum = 0;

for (let i = 0; i < arr.length; i++) {
    if (arr[i] < 0) {
        break; 
    }
    sum += arr[i];
}

console.log(sum); 



let arr = [1, 4, 3, 5, 3, 8]; 
let position = -1;

for (let i = 0; i < arr.length; i++) {
    if (arr[i] === 3) {
        position = i; 
        break;        
    }
}

console.log(position); 



let sum = 0;
let count = 0; 
let num = 1;   

while (sum <= 100) {
    sum += num; 
    num++;      
    count++;    
}

console.log(count); 
console.log(sum);   



for (let i = 1; i <= 100; i++) {
    if (i % 2 !== 0) {
        continue; // Если число нечётное, пропускаем его
    }
    console.log(i); 
}



for (let i = 1; i <= 9; i++) {
	for (let j = 1; j <= 3; j++) {
		document.write(i);
	}
}


for (let i = 1; i <= 3; i++) {
    for (let j = 1; j <= 3; j++) {
        document.write(i.toString() + j.toString() + ' ');
    }
}


let arr =[];

for(i=1;i<=10;i++){
	arr.push(i);
}

console.log(arr);




let arr =[];

for(i=1;i<=10;i++){
	arr.push('x');
}

console.log(arr);


let arr = [5, -2, 10, -8, 0, 3, -1, 7];
let newarr = []; 

for (let i = 0; i < arr.length; i++) {
    if (arr[i] > 0) { 
        newarr.push(arr[i]);
    }
}

console.log(newarr); 

let arr = [1, 2, 3, 4, 5];

for (let i = 0; i < arr.length; i++) {
     arr[i] = arr[i] * arr[i];
}

console.log(arr); // [1, 4, 9, 16, 25]


let arr = [2, 3, 4, 5, 6]; 

for (let i = 0; i < arr.length; i++) {
    arr[i] = arr[i] - 1;
}

console.log(arr); // [1, 2, 3, 4, 5]




let arr = [10, 20, 30]; 

for (let i = 0; i < arr.length; i++) {
    arr[i] = arr[i] + 10;
}

console.log(arr); // [20, 30, 40]


let arr1 = ['a', 'b', 'c', 'd', 'e'];
let arr2 = [1, 2, 3, 4, 5];
let obj = {}; 

for (let i = 0; i < arr1.length; i++) {
    
    obj[arr1[i]] = arr2[i]; 
}

console.log(obj); 




let obj = {a: 1, b: 2, c: 3, d: 4, e: 5};
let newObj = {}; 

for (let key in obj) {
    
    if (obj[key] % 2 === 0) {
        newObj[key] = obj[key]; 
    }
}

console.log(newObj); 




let obj = {a: 1, b: 2, c: 3, d: 4, e: 5};
let newObj = {}; 

for (let key in obj) {
    
    
    newObj[obj[key]] = key;
}

console.log(newObj);




let obj = {x: 1, y: 2, z: 3};

for (let key in obj) {
    
    obj[key] = obj[key] ** 2; 
}

console.log(obj); 




let obj = {x: 1, y: 2, z: 3};

for (let key in obj) {
   
    obj[key] = obj[key] + 1; 
}

console.log(obj); 



let arr = ['a', 'b', 'c', 'd', 'e'];

for(let elem of arr){
	if (elem == 'c') {
		console.log('+++');
	}else{
		console.log('---');
	}
	break;
}




let num = 17;
let arr = true;

if (num <= 1) {
    arr = false;
} else {
    for (let i = 2; i < num; i++) {
        if (num % i === 0) {
            arr = false;
            break;
        }
    }
}

if (arr) {
    console.log('простое');
} else {
    console.log('не простое');
}




let arr = [10, 20, 30, 40, 21, 32, 51];
let sum = 0;

for (let i = 0; i < arr.length; i++) {
    
    let first = String(arr[i])[0];
    
    
    if (first === '1' || first === '2') {
        sum += arr[i];
    }
}

console.log(sum); 



let obj = {a: 10, b: 20, c: 30, d: 40, e: 50};
let sum = 0;

for (let elem in obj) {
	if (String(obj[elem])[0] === '1' || String(obj[elem])[0] === '2') {
		sum += obj[elem];
	}
}

console.log(sum);





for (let i = 0; i <= 10; i++) {
    console.log(i);
}



for (let i = 10; i >= 0; i--) {
    console.log(i);
}



for (let i = 10; i >= 0; i--) {
    console.log(i);
}



let i = 0;
while (i <= 10) {
    console.log(i);
    i++;
}


let res = 0;
for (let j = 1; j <= 10; j++) { 
    res += j;
}
console.log(res); 




let res6 = 1; 

for (let i = 1; i <= 10; i++) {
    res6 *= i;
}

console.log(res6); 





let arr7 = [1, 2, 3, 4, 5];
let sum7 = 0;

for (let elem of arr7) {
    sum7 += elem;
}

console.log(sum7); 




let arr8 = ['1', '2', '3', '4', '5'];
let sum8 = 0; 

for (let elem of arr8) {
    sum8 += +elem; 
}
console.log(sum8); 



let arr9 = ['1', '2', '3', '4', '5'];
let sum9 = 0;

for (let elem of arr9) {
    sum9 += +elem; 
}

console.log(sum9); 






let arr10 = ['1', '2', '3', '4', '5'];
let sum10 = 0;

for (let i = 0; i < arr10.length; i++) {
    sum10 += +arr10[i]; 
}

console.log(sum10); 



let arr11 = ['1', '2', '3', '4', '5'];
let sum11 = 0;

for (let i = 0; i < arr11.length; i++) { 
    sum11 += +arr11[i];
}

console.log(sum11); 




let arr12 = ['1', '2', '3', '4', '5'];
let sum12 = 0;

for (let i = 0; i < arr12.length; i++) {
    sum12 += +arr12[i]; 
}

console.log(sum12); // 15





let arr13 = [1, 2, 3, 4, 5];

for (let i = 0; i < arr13.length; i++) { 
    arr13[i] = arr13[i] ** 2;
}

console.log(arr13); 







let arr14 = []; 
for (let i = 1; i <= 5; i++) {
    arr14.push(i);
}
console.log(arr14); 




let obj15 = {a: 1, b: 2, c: 3};
let sum15 = 0;
for (let elem in obj15) {
    sum15 += obj15[elem]; 
}
console.log(sum15); 




let obj16 = {a: 1, b: 2, c: 3};
let sum16 = 0;
for (let key in obj16) {
    sum16 += obj16[key]; 
}
console.log(sum16); 




let arr17 = [1, 2, 3, 4, 5];
let res17 = '---';
for (let elem of arr17) {
    if (elem === 3) {
        res17 = '+++';
        break; 
    }
}
console.log(res17); 




let arr18 = []; 
for (let i = 1; i <= 5; i++) {
    arr18.push(i);
}
console.log(arr18); 



let arr19 = [1, 2, 3, 4, 5];
let res19 = false;
for (let elem of arr19) {
    if (elem === 3) {
        res19 = true; 
        break;
    }
}
console.log(res19); 



let arr20 = [1, 2, 3, 4, 5];
for (let elem of arr20) {
    if (elem % 2 === 0) { 
        console.log(elem); 
    }
}




let arr21 = [1, 2, 3, 4, 5, 6, 7, 8, 9];
let res21 = []; 
for (let elem of arr21) {
    if (elem % 2 !== 0) { 
        res21.push(elem);
    }
}
console.log(res21); 




for (let i = 1; i <= 100; i++) {
    console.log(i);
}


for (let i = 100; i >= 1; i--) {
    console.log(i);
}


for (let i = 2; i <= 100; i += 2) {
    console.log(i);
}


let arr4 = [];
for (let i = 0; i < 10; i++) {
    arr4.push('x');
}
console.log(arr4);


let arr5 = [];
for (let i = 1; i <= 10; i++) {
    arr5.push(i);
}
console.log(arr5);


let arr6 = [5, 12, 3, 8, 15, -2];
for (let elem of arr6) {
    if (elem > 0 && elem < 10) {
        console.log(elem);
    }
}


let arr7 = [1, 2, 3, 4, 5];
let hasFive = false;
for (let elem of arr7) {
    if (elem === 5) {
        hasFive = true;
        break;
    }
}
console.log(hasFive);

let arr8 = [1, 2, 3, 4, 5];
let sum8 = 0;
for (let elem of arr8) {
    sum8 += elem;
}
console.log(sum8);


let arr9 = [1, 2, 3, 4, 5];
let sum9 = 0;
for (let elem of arr9) {
    sum9 += elem ** 2;
}
console.log(sum9);


let arr10 = [1, 2, 3, 4, 5];
let sum10 = 0;
for (let elem of arr10) {
    sum10 += elem;
}
let avg = sum10 / arr10.length;
console.log(avg);


let num = 5;
let factorial = 1;
for (let i = 1; i <= num; i++) {
    factorial *= i;
}
console.log(factorial);


let arr12 = [];
for (let i = 10; i >= 1; i--) {
    arr12.push(i);
}
console.log(arr12);


let arr13 = [-5, 10, -3, 8, -1];
let sum13 = 0;
for (let elem of arr13) {
    if (elem > 0) {
        sum13 += elem;
    }
}
console.log(sum13);

let arr14 = [10, 20, 30, 50, 235, 3000];
for (let elem of arr14) {
    let str = String(elem);
    if (str[0] === '1'  str[0] === '2'  str[0] === '5') {
        console.log(elem);
    }
}


let arr15 = [1, 2, 3, 4, 5];
for (let i = arr15.length - 1; i >= 0; i--) {
    console.log(arr15[i]);
}


let arr16 = [5, 1, 3, 2, 7];
for (let i = 0; i < arr16.length; i++) {
    if (arr16[i] === i) {
        console.log(arr16[i]);
    }
}


let arr17 = [1, 2, 3, 4, 5];
for (let elem of arr17) {
    document.write(elem + '<br>');
}


let arr18 = [1, 2, 3, 4, 5];
for (let elem of arr18) {
    document.write('<p>' + elem + '</p>');
}

let days = ['Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота', 'Воскресенье'];
for (let i = 0; i < days.length; i++) {
    if (i === 5  i === 6) {
        document.write('<b>' + days[i] + '</b><br>');
    } else {
        document.write(days[i] + '<br>');
    }
}


let days20 = ['Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота', 'Воскресенье'];
let day = 2;
for (let i = 0; i < days20.length; i++) {
    if (i === day) {
        document.write('<i>' + days20[i] + '</i><br>');
    } else {
        document.write(days20[i] + '<br>');
    }
}


let obj21 = {
    employee1: 100,
    employee2: 200,
    employee3: 300,
    employee4: 400,
    employee5: 500,
    employee6: 600,
    employee7: 700
};
for (let key in obj21) {
    obj21[key] = obj21[key] + obj21[key] * 0.1;
}
console.log(obj21);


let obj22 = {
    employee1: 100,
    employee2: 200,
    employee3: 300,
    employee4: 400,
    employee5: 500,
    employee6: 600,
    employee7: 700
};
for (let key in obj22) {
    if (obj22[key] <= 400) {
        obj22[key] = obj22[key] + obj22[key] * 0.1;
    }
}
console.log(obj22);


let arr1 = [1, 2, 3, 4, 5];
let arr2 = [6, 7, 8, 9, 10];
let obj23 = {};
for (let i = 0; i < arr1.length; i++) {
    obj23[arr1[i]] = arr2[i];
}
console.log(obj23);


let obj24 = {1: 6, 2: 7, 3: 8, 4: 9, 5: 10};
let sumKeys = 0;
let sumValues = 0;
for (let key in obj24) {
    sumKeys += Number(key);
    sumValues += obj24[key];
}
console.log(sumKeys / sumValues);


let obj25 = {'a': 1, 'b': 2, 'c': 3, 'd': 4, 'e': 5};
let keysArr = [];
let valuesArr = [];
for (let key in obj25) {
    keysArr.push(key);
    valuesArr.push(obj25[key]);
}
console.log(keysArr);
console.log(valuesArr);


let obj26 = {
    1: 125,
    2: 225,
    3: 128,
    4: 356,
    5: 145,
    6: 281,
    7: 452
};
let res26 = [];
for (let key in obj26) {
    let str = String(obj26[key]);
    if (str[0] === '1'  str[0] === '2') {
        res26.push(obj26[key]);
    }
}
console.log(res26);


let arr27 = ['a', 'b', 'c', 'd', 'e'];
let obj27 = {};
for (let i = 0; i < arr27.length; i++) {
    obj27[i + 1] = arr27[i];
}
console.log(obj27);


let arr28 = ['a', 'b', 'c', 'd', 'e'];
let obj28 = {};
for (let i = 0; i < arr28.length; i++) {
    obj28[arr28[i]] = i + 1;
}
console.log(obj28);































































































































































































































Многомерность


let arr = [
	['a', 'b', 'c'],
	['d', 'e', 'f'],
	['g', 'h', 'i'],
	['j', 'k', 'l'],
];




console.log(arr[3][2]);
console.log(arr[1][1]);
console.log(arr[2][0]);
console.log(arr[0][0]);




let arr = [
[1, 2], 
[3, 4], 
[5, 6]];
let sum = arr[0][0] + arr[0][1] + arr[1][0] + arr[1][1] + arr[2][0] + arr[2][1];
console.log(sum);



let arr = [
	[
		[1, 2],
		[3, 4],
	],
	[
		[5, 6],
		[7, 8],
	],
];
let sum = 
  arr[0][0][0] + arr[0][0][1] + 
  arr[0][1][0] + arr[0][1][1] + 
  arr[1][0][0] + arr[1][0][1] + 
  arr[1][1][0] + arr[1][1][1];

console.log(sum); 







let arr = [[1, 2, 3, [4, 5, [6, 7]]], [8, [9, 10]]];

let sum = arr[0][0] + arr[0][1] + arr[0][2] + arr[0][3][0] + arr[0][3][1]  + arr[0][3][2][0] + arr[0][3][2][1] + arr[1][0] + arr[1][1][0] + arr[1][1][1];

console.log(sum); 



let arr = [[1, 2, 3], [4, 5], [6]];

let sum = 0;


for (let i = 0; i < arr.length; i++) {
    
    for (let j = 0; j < arr[i].length; j++) {
        sum += arr[i][j]; 
    }
}

console.log(sum);




let arr = [[[1, 2], [3, 4]], [[5, 6], [7, 8]]];

let sum = 0;


for (let i = 0; i < arr.length; i++) {
    
    for (let j = 0; j < arr[i].length; j++) {
        
        for (let k = 0; k < arr[i][j].length; k++) {
            sum += arr[i][j][k];
        }
    }
}

console.log(sum);











let arr = [];

for (let i = 0; i < 3; i++) {
	arr[i] = []; 
	
	for (let j = 0; j < 5; j++) {
		arr[i].push(j + 1); 
	}
}

console.log(arr);







let arr = [];


for (let i = 0; i < 3; i++) {
    arr[i] = []; 
    
    
    for (let j = 0; j < 4; j++) {
        arr[i].push('x');
    }
}

console.log(arr);



let arr = [];


for (let i = 0; i < 3; i++) {
    arr[i] = []; 
    
   
    for (let j = 0; j < 2; j++) {
        arr[i][j] = []; 
        
        
        for (let k = 0; k < 5; k++) {
            arr[i][j].push(k + 1);
        }
    }
}

console.log(arr);








let arr = [];

for (let i = 0; i < 3; i++) {
	arr[i] = [];
	for (let j = 1; j <= 5; j++) {
		arr[i].push(j);
	}
}

console.log(arr);











let arr = [];

for (let i = 0; i < 3; i++) {
	arr[i] = [];
	
	for (let j = 1; j <= 5; j++) {
		arr[i].push(j);
	}
}

console.log(arr);





let arr = [];

for (let i = 0; i < 3; i++) {
	arr[i]=[];
	
	for (let j = 1; j <= 5; j++) {
		arr[i].push(j);
	}
}

console.log(arr);




let arr = [];

for (let i = 0; i < 3; i++) {
	arr[i]=[];
	
	for (let j = 1; j <= 5; j++) {
		arr[i].push(j);
	}
}

console.log(arr);










let arr = [];

for (let i = 0; i < 3; i++) {
	arr[i] = [];
	
	for (let j = 1; j <= 5; j++) {
		arr[i].push(j);
	}
}

console.log(arr);








let arr = [];

for (let i = 0; i < 3; i++) {
	arr[i] = [];
	
	for (let j = 1; j <= 5; j++) {
		arr[i].push(j);
	}
}

console.log(arr);




let arr1 = [];
let count = 1;

for (let i = 0; i < 4; i++) {
    let innerArr = [];
    for (let j = 0; j < 2; j++) {
        innerArr.push(count);
        count++;
    }
    arr1.push(innerArr);
}

console.log(arr1);


let arr2 = [];
let count = 2;

for (let i = 0; i < 4; i++) {
    let innerArr = [];
    for (let j = 0; j < 3; j++) {
        innerArr.push(count);
        count += 2;
    }
    arr2.push(innerArr);
}

console.log(arr2);


let arr3 = [];
let count = 1;

for (let i = 0; i < 2; i++) {
    let level1 = []; 
    for (let j = 0; j < 2; j++) {
        let level2 = []; 
        for (let k = 0; k < 2; k++) {
            level2.push(count);
            count++;
        }
        level1.push(level2);
    }
    arr3.push(level1);
}

console.log(arr3);





let arr = [];
let k = 1; 

for (let i = 0; i < 3; i++) {
    arr[i] = [];
    
    for (let j = 0; j < 3; j++) {
        arr[i][j] = k; 
        k++;           
    }
}

console.log(arr); 


let arr = [];
let k = 1; 

for (let i = 0; i < 3; i++) {
    arr[i] = [];
    
    for (let j = 0; j < 3; j++) {
        arr[i][j] = k; 
        k++;           
    }
}

console.log(arr); 


let arr = [];
let k = 1; 

for (let i = 0; i < 3; i++) {
    arr[i] = [];
    
    for (let j = 0; j < 3; j++) {
        arr[i][j] = k; 
        k++;           
    }
}

console.log(arr); 


let arr = [];
let k = 1; 

for (let i = 0; i < 3; i++) {
    arr[i] = [];
    
    for (let j = 0; j < 3; j++) {
        arr[i][j] = k; 
        k++;           
    }
}

console.log(arr); 


let arr = [];
let k = 1; 

for (let i = 0; i < 3; i++) {
    arr[i] = [];
    
    for (let j = 0; j < 3; j++) {
        arr[i][j] = k; 
        k++;           
    }
}

console.log(arr); 


let arr = [];
let k = 1; 

for (let i = 0; i < 3; i++) {
    arr[i] = [];
    
    for (let j = 0; j < 3; j++) {
        arr[i][j] = k; 
        k++;           
    }
}

console.log(arr); 


let arr = [];
let k = 1; 

for (let i = 0; i < 3; i++) {
    arr[i] = [];
    
    for (let j = 0; j < 3; j++) {
        arr[i][j] = k; 
        k++;           
    }
}

console.log(arr); 


let arr = [];
let k = 1; 

for (let i = 0; i < 3; i++) {
    arr[i] = [];
    
    for (let j = 0; j < 3; j++) {
        arr[i][j] = k; 
        k++;           
    }
}

console.log(arr); 


let arr = [];
let k = 1; 

for (let i = 0; i < 3; i++) {
    arr[i] = [];
    
    for (let j = 0; j < 3; j++) {
        arr[i][j] = k; 
        k++;           
    }
}

console.log(arr); 


let arr = [];
let k = 1; 

for (let i = 0; i < 3; i++) {
    arr[i] = [];
    
    for (let j = 0; j < 3; j++) {
        arr[i][j] = k; 
        k++;           
    }
}

console.log(arr); 


let arr = [];
let k = 1; 

for (let i = 0; i < 3; i++) {
    arr[i] = [];
    
    for (let j = 0; j < 3; j++) {
        arr[i][j] = k; 
        k++;           
    }
}

console.log(arr); 




let obj = {
	key1: {
		key1: 1,
		key2: 2,
		key3: 3,
	},
	key2: {
		key1: 4,
		key2: 5,
		key3: 6,
	},
	key3: {
		key1: 7,
		key2: 8,
		key3: 9,
	},
};
let sum = obj.key1.key1 + obj.key1.key2 + obj.key1.key3 +
          obj.key2.key1 + obj.key2.key2 + obj.key2.key3 +
          obj.key3.key1 + obj.key3.key2 + obj.key3.key3;

console.log(sum); 





let obj = {
	1: {
		1: 'a1',
		2: 'a2',
		3: 'a3',
	},
	2: {
		1: 'b1',
		2: 'b2',
		3: 'b3',
	},
	3: {
		1: 'c1',
		2: 'c2',
		3: 'c3',
	},
}

console.log(obj['2']['2']);
console.log(obj['3']['1']);










let obj = {
	key1: {
		a: 1, b: 2, c: {
			d: 3,
			e: 4,
		}, f: 5,
	},
	key2: {
		g: 6, h: 7,
	},
}


let sum = obj.key1.a+obj.key1.b+obj.key1.c.d+obj.key1.c.e+obj.key1.f+obj.key2.g+obj.key2.h;
console.log(sum);




let obj = {
	1: {
		1: 11,
		2: 12,
		3: 13,
	},
	2: {
		1: 21,
		2: 22,
		3: 23,
	},
	3: {
		1: 24,
		2: 25,
		3: 26,
	},
}

let sum=0;


for(let key1 in obj){
	for(let key2 in obj[key1]){
		sum=sum+obj[key1][key2]
	}
}
console.log(sum);





let obj = {
	1: {
		1: {
			1: 111,
			2: 112,
			3: 113,
		},
		2: {
			1: 121,
			2: 122,
			3: 123,
		},
	},
	2: {
		1: {
			1: 211,
			2: 212,
			3: 213,
		},
		2: {
			1: 221,
			2: 222,
			3: 223,
		},
	},
	3: {
		1: {
			1: 311,
			2: 312,
			3: 313,
		},
		2: {
			1: 321,
			2: 322,
			3: 323,
		},
	},
}


let sum=0;

for (let key1 in obj){
	for (let key2 in obj[key1]){
		for(let key3 in obj[key2]){
			sum=sum+obj[key1][key2][key3]
		}
	}
}

console.log(sum);







let students = {
	'group1': ['name11', 'name12', 'name13'],
	'group2': ['name21', 'name22', 'name23'],
	'group3': ['name31', 'name32', 'name33'],
};

console.log(students['group3'][0]);






let data = {
	1: [
		'data11',
		'data12',
		'data13',
	],
	2: [
		'data21',
		'data22',
		'data23',
	],
	3: [
		'data31',
		'data32',
		'data33',
	],
	4: [
		'data41',
		'data42',
		'data43',
	],
};

for (let key1 in data){
	for(let key2 of data[key1]){
		console.log(key2);
		
	}

}







let data = [
	{
		1: 'data11',
		2: 'data12',
		3: 'data13',
	},
	{
		1: 'data21',
		2: 'data22',
		3: 'data33',
	},
	{
		1: 'data31',
		2: 'data32',
		3: 'data33',
	},
];

for (let i = 0; i < data.length; i++) {
    
    
    for (let key in data[i]) {
        
        
        console.log(data[i][key]);
    }
}






let employees = [
	{
		name: 'name1',
		salary: 300,
	},
	{
		name: 'name2',
		salary: 400,
	},
	{
		name: 'name3',
		salary: 500,
	},
];


for(let key of employees){
	console.log(key.name+' '+key.salary);
	
}



let employees = [
  { name: 'name1', salary: 300 },
  { name: 'name2', salary: 400 },
  { name: 'name3', salary: 500 },
];

let sum = 0;

for (let employee of employees) {
    
    sum = sum + employee.salary;
}

console.log(sum); 








let employees = [
	{
		name: 'name1',
		salary: 300,
		age: 28,
	},
	{
		name: 'name2',
		salary: 400,
		age: 29,
	},
	{
		name: 'name3',
		salary: 500,
		age: 30,
	},
	{
		name: 'name4',
		salary: 600,
		age: 31,
	},
	{
		name: 'name5',
		salary: 700,
		age: 32,
	},
];


let sum = 0;

for (let employee of employees) {
    
    if (employee.age >= 30) {
        
        sum = sum + employee.salary;
    }
}

console.log(sum); 





let affairs = {
  '2018': {
    11: {
      29: ['name111', 'name112', 'name113'],
      30: ['name121', 'name122', 'name123'],
    },
    12: {
      30: ['name211', 'name212', 'name213'],
      31: ['name221', 'name222', 'name223'],
    },
  },
  '2019': {
    12: {
      29: ['name311', 'name312', 'name313'],
      30: ['name321', 'name322', 'name323'],
      31: ['name331', 'name332', 'name333'],
    }
  },
};

let year = '2019';
let month = 12;
let day = 30;


let dayAffairs = affairs[year][month][day];

console.log(dayAffairs); 



let obj = {
	key1: {
		key2: '12',
		key3: '13',
	},
	key2: {
		key4: '24',
		key5: '25',
	},
}

let key1 = 'key2';
let key2 = 'key4';
console.log(obj[key1][key2]);








let obj = {
	key1: {
		key2: '12',
		key3: '13',
	},
	key2: {
		key4: '24',
		key5: '25',
	},
}

let key1 = 'key2';
let key2 = 'key4';
console.log(obj[key1][key2]);






let obj = {
	key1: {
		key2: '12',
		key3: '13',
	},
	key2: {
		key4: '24',
		key5: '25',
	},
}

let key1 = 'key2';
let key2 = 'key4';
console.log(obj[key1][key2]);





let obj = {
	key1: {
		key2: '12',
		key3: '13',
	},
	key2: {
		key4: '24',
		key5: '25',
	},
}

let key1 = 'key2';
let key2 = 'key4';
console.log(obj[key1][key2]);






let employees = [
	{
		name: 'name1',
		salary: 300,
		age: 28,
	},
	{
		name: 'name2',
		salary: 400,
		age: 29,
	},
	{
		name: 'name3',
		salary: 500,
		age: 30,
	},
];



employees.push({
name: 'name4',
		salary: 600,
		age: 67,
});






let affairs = {
	'2019-12-28': ['data11', 'data12', 'data13'],
	'2019-12-29': ['data21', 'data22', 'data23'],
	'2019-12-30': ['data31', 'data32', 'data33'],
}


affairs['2019-12-29'].push('data24');


console.log(affairs['2019-12-29']); 





let students = {
	'group1': {
		'subgroup11': ['student111', 'student112', 'student113'],
		'subgroup12': ['student121', 'student122', 'student123'],
	},
	'group2': {
		'subgroup21': ['student211', 'student212', 'student213'],
		'subgroup22': ['student221', 'student222', 'student223'],
	},
	'group3': {
		'subgroup31': ['student311', 'student312', 'student313'],
		'subgroup32': ['student321', 'student322', 'student323'],
	},
};



students['group1']['subgroup11'].push('student114');


console.log(students['group1']['subgroup11']); 








students['group1']['subgroup13'] = ['student131', 'student132'];


console.log(students['group1']);



students['group4'] = {
	'subgroup41': ['student411', 'student412']
};

































































































































































































































Стандартные методы
















console.log(Math.pow(2,10));



console.log(Math.sqrt(245));






let arr = [4, 2, 5, 19, 13, 0, 10];

let sum = 0;


for (let i = 0; i < arr.length; i++) {
    
    sum = sum + arr[i] ** 3; 
}


let result = Math.sqrt(sum);

console.log(result); 





let num = 379;
let root = Math.sqrt(num); 


let roundInteger = Math.round(root);
console.log(roundInteger); 


let roundTenths = root.toFixed(1);
console.log(roundTenths); 


let roundHundredths = root.toFixed(2);
console.log(roundHundredths); 







let root = Math.sqrt(587);


let result = {
    floor: Math.floor(root), 
    ceil: Math.ceil(root)    
};

console.log(result); 





console.log(Math.min( 4, -2, 5, 19, -130, 0, 10));
console.log(Math.max( 4, -2, 5, 19, -130, 0, 10));








let randomNumber = Math.floor(Math.random() * 100) + 1;

console.log(randomNumber);


let arr = [];

for (let i = 0; i < 10; i++) {
    
    let randomNumber = Math.floor(Math.random() * 100) + 1;
    
    
    arr.push(randomNumber);
}

console.log(arr); 




let a = 10;
let b = 3;


let result = Math.abs(a - b);

console.log(result); 



let str ='js';
console.log(str.toUpperCase());


let str ='JS';
console.log(str.toLowerCase());








let str = 'i study javascript';


let sliceStudy = str.slice(2, 7);
let sliceJs = str.slice(8);
console.log(sliceStudy); 
console.log(sliceJs);   



let substringStudy = str.substring(2, 7);
let substringJs = str.substring(8);
console.log(substringStudy); 
console.log(substringJs);    



let substrStudy = str.substr(2, 5);
let substrJs = str.substr(8, 10);
console.log(substrStudy); 
console.log(substrJs);    






let res ='abcde'.includes('http://');
console.log(res);



let res ='abcde'.startsWith('.html');
console.log(res);




let str='1-2-3-4-5';
let res = str.replaceAll('-' , '.')
console.log(res);



let str='1-2-3-4-5';
let res=str.split('-');
console.log(res);



let str='12345';
let res=str.split('');
console.log(res);




let arr = [1, 2, 3, 4, 5];
let res= arr.join('-');
console.log(res);




let arr=[1, 2, 3];
console.log(arr[0]);
console.log(arr[2]);


let arr=[1, 2, 3];
arr.push(4,5,6);
console.log(arr);



let arr=[1, 2, 3];
arr.unshift(4, 5, 6);
console.log(arr);


let arr=[1, 2, 3, 4, 5];
let sub=arr.slice(0,3);
console.log(sub);




let arr=[1, 2, 3, 4, 5];
let sub=arr.slice(3,5);
console.log(sub);



let arr=[1, 2, 3, 4, 5];
arr.splice(1,2);
console.log(arr);


let arr=[1, 2, 3, 4, 5];
arr.splice(3,0,'a', 'b', 'c');
console.log(arr);



let arr = [1, 2, 3, 4, 5];


arr.splice(1, 0, 'a', 'b');
console.log(arr); 


arr.splice(6, 0, 'c');
console.log(arr); 


arr.splice(arr.length, 0, 'e');
console.log(arr); 




let arr =[1, 2, 3, 4, 5];
let sub=arr.includes(3);
console.log(sub);




let obj = {a: 1, b: 2, c: 3};
let keys = Object.keys(obj);

console.log(keys); 


let num = 12345;


let arr = String(num).split(''); 

let sum = 0;
for (let digit of arr) {
    
	sum += Number(digit); 
}

console.log(sum); 




let num = 12345;
let arr = String(num).split('');

let sum = 0;
for (let digit of arr) {
	sum += Number(digit);
}

console.log(sum);






let num = 12345;
let arr = String(num).split('');

let sum = 0;
for (let digit of arr) {
	sum += Number(digit);
}

console.log(sum);






let num = 12345;
let arr = String(num).split('');

let sum = 0;
for (let digit of arr) {
	sum += Number(digit);
}

console.log(sum);







let num = 12345;
let arr = String(num).split('');

let prod = 1; 
for (let digit of arr) {
	prod *= Number(digit); 
}

console.log(prod); 









































































































































































Пользовательские функции




Name();
function Name() {
    console.log('Ваше Имя'); 
}






function sum100() {
    let sum = 0;
    for (let i = 1; i <= 100; i++) {
        sum = sum+i;
    }
    console.log(sum); 
}

sum100(); 


function showCube(num) {
	
    let cube = num ** 3; 
    
    
    console.log(cube);
}


showCube(2); 
showCube(3); 







function checkNumber(num) {
    if (num > 0) {
        console.log('+++');
    } else if (num < 0) {
        console.log('---');
    } else {
        console.log('Число равно нулю');
}
}


checkNumber(5);   
checkNumber(-3);  






function func(num1,num2,num3){
	console.log(num1+num2+num3);
	
	
}
func(1,2,3);





function func(num1, num2, num3) {
    console.log(num1 + num2 + num3);
}


let param1 = 1;
let param2 = 2;
let param3 = 3;


func(param1, param2, param3); 




function func(num = 5) {
	console.log(num * num);
}



func(2);4 
func(3);9
func();25









function func(num1 = 0, num2 = 0) {
	console.log(num1 + num2);
}


func(2, 3);5
func(3);3
func();0






function func(num){
	return num**3;
}

let res = func(3);
console.log(res);









function func (num){
	return Math.sqrt(num);}

	
	let res1=func(3);
	let res2=func(4);
	
	let sum=res1+res2;
	
console.log(sum);
	
	
	
	




function sqrt(num) {
    return Math.sqrt(num);
}

function round(num) {
    return num.toFixed(3);
}


let result = round(sqrt(2));

console.log(result); 









function sqrt(num) {
    return Math.sqrt(num);
}

function sum(num1, num2, num3) {
    return num1 + num2 + num3;
}


let res = sum(sqrt(2), sqrt(3), sqrt(4));

console.log(res); 






function sqrt(num) {
    return Math.sqrt(num);
}

function sum(num1, num2, num3) {
    return num1 + num2 + num3;
}

function round(num) {
    return num.toFixed(3);
}

let res = round(sum(sqrt(2), sqrt(3), sqrt(4)));

console.log(res); 





function func(num) {
	return num;
	
	let res = num ** 2;
	return res;
}

console.log( func(3) );3





function func(num) {
	if (num <= 0) {
		return Math.abs(num);
	} else {
		return num ** 2;
	}
}

console.log( func(10) );100
console.log( func(-5) );5







function func(num) {
	let sum = 0;
	
	for (let i = 1; i <= num; i++) {
		sum += i;
		return sum;
	}
}
let res = func();
console.log( func(5) );




function func(num) {
    let car = 0; 

    
    while (num >= 10) {
        num = num / 2;
        car++; 
    }

    return car; 
}


console.log(func(100));
 




function func(num1, num2) {
	
	
	if (num1 > 0 && num2 > 0) {
		return  num1 * num2;
	} else {
		return  num1 - num2;
		
	}
	

}

console.log(func(3, 4));




function func(arr) {
    for (let num of arr) {
        
        if (num % 2 !== 0) {
            return false; 
        }
    }
    return true; 
}


console.log(func([2, 4, 6, 8]));   







function func(num) {
   
    let str = String(num);
   
    for (let digit of str) {
        
        if (Number(digit) % 2 === 0) {
            return false; 
        }
    }
    
    return true; 
}


console.log(func(13)); 







function func(arr) {
    
    for (let i = 0; i < arr.length - 1; i++) {
        if (arr[i] === arr[i + 1]) {
            return true; 
        }
    }
    
    return false; 
}


console.log(func([1, 2, 2, 3])); 








function func(a, b) {
	return a==b;
}



function func(a, b) {
	return a != b
		
}




function func(a, b) {
	return a+b>=10
	
}





function func(num) {
	return num >= 0
		
}






function sum(arr) {
	let res = 0;
	
	for (let elem of arr) {
		res += elem;
	}
	
	return res / arr.length;
}






function func(arr1, arr2) {
	let res1 = 0;
	for (let elem of arr1) {
		res1 += elem;
	}
	let res2 = 0;
	for (let elem of arr2) {
		res2 += elem;
	}
	
	
	return res1 / res2;
}


console.log(func([1, 2, 3], [3, 2, 1])); 





function getSum(arr) {
	let res = 0;
	
	for (let elem of arr) {
		res += elem; 
	}
	
	return res;
}


console.log(getSum([1, 2, 3, 4])); 






function func1() {
	return 3; 
}

function func2() {
	return 5; 
}

console.log( func1() + func2() ); 





function sum(arr) {
	let res = 0;
	
	for (let elem of arr) {
		res += elem;
       
	}
	
	return res; 
}

console.log(sum([1, 2, 3, 4, 5])); 





let arr = [1, 2, 3, 4, 5];

function func(arr) {
	let res = 0;
	
	for (let elem of arr) {
		res += elem;
	}
	
	return res; 
}


console.log(func(arr)); 


let doubledSum = func(arr) * 2;
console.log(doubledSum); 





function func1() {
	return 3;
}
function func2() {
	return 5;
}


console.log( func1() + func2() ); 







function sum(arr) {
	let total = 0; 
	
	for (let elem of arr) {
		total += elem;
	}
	
	return total; 
}

let result = sum([1, 2, 3, 4, 5]); 
console.log(result); 






let res = sum([1, 2, 3, 4, 5]);
console.log(res); 

function sum(arr) {
	let total = 0; 
	
	for (let elem of arr) {
		total += elem;
	}
	
	return total; 
}



function add(num) {
	if (num <= 9) {
		return '0' + num;
	}
	return num;
}




let arr = [1, 2, 3, 4, 5];
let total = sum(arr); 
console.log(total); 

function sum(arr) {
	let res = 0;
	
	for (let elem of arr) {
		res += elem;
	}
	
	return res;
}


let num = 12345;
let res = getDigitsSum(num);
console.log(res); 

function getDigitsSum(num) {
	
	let arr = String(num).split(''); 
	let sum = 0;
	
	for (let elem of arr) {
		
		sum += Number(elem); 
	}
	
	return sum;
}


console.log(isPrime(13)); 


function isPrime(num) {
    
    if (num < 2) {
        return false;
    }

    for (let i = 2; i < num; i++) {
        
        if (num % i === 0) {
            return false; 
        }
    }
    
   
    return true; 
}



function func(num) {
	let res = [];
	for (let i = 1; i <= num; i++) if (num % i === 0) res.push(i);
	return res;
}

function func(num1, num2) {
	let res = [];
	for (let i = 1; i <= Math.min(num1, num2); i++) {
		if (num1 % i === 0 && num2 % i === 0) res.push(i);
	}
	return res;
}

function func(num) {
	let sum = 0;
	for (let digit of String(num)) sum += +digit;
	return sum;
}

function func() {
    let days = ['воскресенье', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота'];
    let today = new Date(); 
    return days[today.getDay()]; 
}

console.log(func()); 



function func(dateString) {
    let days = ['воскресенье', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота'];
    let date = new Date(dateString);
    return days[date.getDay()];
}

console.log(func('2023-10-25')); 





function func(seconds) {
    
    return Math.floor(seconds / 86400); 
}

console.log(func(86400));  



function func(year) {
    if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
        return true;
    } else {
        return false;
    }
}


console.log(func(2024)); 






function isPrime(num) {
    if (num < 2) return false;
    for (let i = 2; i < num; i++) {
        if (num % i === 0) return false;
    }
    return true;
}












































































































































Переменные функций


let num = 1;

function func() {
	console.log(num);
}

func();1






let num = 1;

function func() {
	console.log(num);
}

num = 2;
func();2









function func() {
	console.log(num);
}

let num;

num = 1;
func();1

num = 2;
func();2







function func() {
	let num = 5;
	return num;
}

console.log(num);ошибка





function func() {
	let num = 5;
	return num;
}

console.log(func());5





let num = 1;

function func() {
	num = 2;
}
func();

console.log(num);2






let num = 1;

function func() {
	let num = 2;
}
func();

console.log(num);1








let num = 1;

function func() {
	num = 2;
}
func();

console.log(num);2






let num = 1;

function func() {
	num = 2;
}

console.log(num);1








let num = 1;

function func() {
	let num = 2;
}
func();

console.log(num);1








let num = 1;

function func() {
	let num = 2;
}

console.log(num);
func();1






let num = 1;

function func() {
	num = 2;
}

console.log(num);
func();1




let num = 1;

function func() {
	num++;
}

func();
func();
func();
console.log(num);4







function func() {
	num = 2;
}

let num = 1;
console.log(num);
func();1






function func() {
	num = 2;
}

let num = 1;
func();
console.log(num);2



function func(localNum) {
	console.log(localNum);
}

func(1);1






function func(localNum) {
	console.log(localNum);
}

let num = 1;
func(num);1




function func(localNum) {
	console.log(localNum);
}

let num = 1;
func(num);
num = 2;1




let num = 1;

function func(localNum) {
	console.log(localNum);
}

num = 2;
func(num);2






function func(localNum) {
	localNum = 2;
}

let num = 1;
func(num);
console.log(num);1





function func(localNum) {
	num = 2;
}

let num = 1;
func(num);
console.log(num);2





function func(localNum) {
	let num = 2;
}

let num = 1;
func(num);
console.log(num);1




function func(num) {
	num = 2;
}

let num = 1;
func(num);
console.log(num);1


function func() {
	num = 2;
}

let num = 1;
func();
console.log(num);2




function func() {
	let num = 2;
}

let num = 1;
func();
console.log(num);1





function func(obj) {
	obj.a = '!';
}

let obj = {a: 1, b: 2, c: 3};
func(obj);
console.log(obj);{a: '!', b: 2, c: 3}




function func(arg) {
	arg = '!';
}

let obj = {a: 1, b: 2, c: 3};
func(obj.a);
console.log(obj);{a: 1, b: 2, c: 3}






function func(obj) {
	obj = '!';
}

let obj = {a: 1, b: 2, c: 3};
func(obj.a);
console.log(obj);{a: 1, b: 2, c: 3}





function func(arr) {
	arr.splice(1, 1);
}

let arr = [1, 2, 3];
func(arr);
console.log(arr);1,3









function func(arr) {
	let newArr = arr;
	newArr[0] = '!';
}

let arr = [1, 2, 3];
func(arr);
console.log(arr);['!', 2, 3]
















































































































































Типы функций


function func(){
	return'!'
}
console.log(func);



function func(){
	return'Hello word'
}



function func(){
	return'Hello word'
}

console.log(func); 




function func() {
    return "Привет, мир!";
}

func = 123;        
console.log(func); 



function func1(){
	return 3;
}


console.log(func1());





function func1(){
	return 3;
}
let func2=func1;

console.log(func2);





function func1() {
    return 10;
}

function func2() {
    return 20;
}

console.log(func1() + func2()); 


let func1=function(){
	return 1;
};


console.log(func1());




let func2=function(){
	return 2;
};


console.log(func2());





let func1=function(){
	return 3;
};



let func2=function(){
	return 2;
};

console.log(func1()+func2());






function func() {
	console.log('!');
}Function Declaration







let func = function() {
	console.log('!');
}Function Expression





func(); 

function func() {
	console.log('Function Declaration');
}





func(); 

let func = function() {
	console.log('Function Expression');
};



let func1 = function() {console.log('!')};
let func2 = function() {
	console.log('!')
};
function func3() {
	console.log('!')
}




function func() {
	console.log('!');
}Function Declaration



let func = function() {
	console.log('!');
}Function Expression




+function() {
	console.log('!');
}Function Expression



!function func() {
	console.log('!');
}Function Expression




-function func() {
	console.log('!');
}Function Expression




1 + function func() {
	console.log('!');
}Function Expression



(function func() {
	console.log('!');
})Function Expression




console.log(
	function() {
		console.log('!');
	}
);Function Expression








let test = function func() {
	console.log('!');
}Function Expression



console.log(
	function func() {
		console.log('!');
	}
);Function Expression


+function func() {
	console.log('!');
}Function Expression


function func() {
	console.log('!');
}Function Declaration






-
function func() {
	console.log('!');
}Function Expression



-1;
function func() {
	console.log('!');
}Function Declaration




-1
function func() {
	console.log('!');
}Function Declaration





1
function func() {
	console.log('!');
}Function Declaration




-1-
function func() {
	console.log('!');
}Function Expression







function func() {
	console.log('!');
}
+1;Function Declaration





function func() {
	console.log('!');
} + 1;Function Declaration





+function func() {
	console.log('!');
} + 1;Function Expression




+
function func() {
	console.log('!');
} + 1; Function Expression




+ 1
function func() {
	console.log('!');
} + 1;Function Declaration



function func() {
	console.log('!');
} + console.log('!');
Function Declaration













let arr = [
    function() {
        return 1;
    },
    function() {
        return 2;
    },
    function() {
        return 3;
    }
];


console.log(arr[0]()); 
console.log(arr[1]()); 
console.log(arr[2]()); 





let arr = [
    function() {
        return 1;
    },
    function() {
        return 2;
    },
    function() {
        return 3;
    }
];


 
console.log(arr[2]()); 









let arr = [
    function() {
        return 1;
    },
    function() {
        return 2;
    },
    function() {
        return 3;
    }
];
let sum = arr[0]() + arr[1]() + arr[2]();

console.log(sum);





let arr = [
    function() {
        return 1;
    },
    function() {
        return 2;
    },
    function() {
        return 3;
    }
];






for (let i = 0; i < arr.length; i++) {
    console.log(arr[i]()); 
}





let obj = {
	func1: function() {return 1},
	func2: function() {return 2},
	func3: function() {return 3 },
};

let sum=obj.func1()+obj.func2()+obj.func3();
console.log(sum);




let obj = {
	func1: function() { return 1; },
	func2: function() { return 2; },
	func3: function() { return 3; }
};

for (let key in obj) {
    
    console.log(obj[key]()); 
}





let mathObj = {
    // 1. Сумма элементов
    Sum: function(arr) {
        let sum = 0;
        for (let i = 0; i < arr.length; i++) {
            sum += arr[i];
        }
        return sum;
    },

    // 2. Сумма квадратов
    kd: function(arr) {
        let sum = 0;
        for (let i = 0; i < arr.length; i++) {
            sum += arr[i] * arr[i]; 
        }
        return sum;
    },

    // 3. Сумма кубов
    Cubes: function(arr) {
        let sum = 0;
        for (let i = 0; i < arr.length; i++) {
            sum += arr[i] * arr[i] * arr[i]; 
        }
        return sum;
    }
};


let myArray = [1, 2, 3];

console.log(mathObj.Sum(myArray));          
console.log(mathObj.kd(myArray)); 
console.log(mathObj.Cubes(myArray));   


















































































































































Вложенные функции


function test(func1, func2, func3) {
    console.log(func1() + func2() + func3());
}

test(
    function() { return 1; },
    function() { return 2; },
    function() { return 3; }
);



let get1 = function() {
	return 1;
}
let get2 = function() {
	return 2;
}
let get3 = function() {
	return 3;
}
test(get1, get2,get3); 

function test(func1, func2,func3) {
	console.log( func1() + func2()+func3() );
}









function test(func1, func2, func3) {
    console.log(func1() + func2() + func3());
}

function func1() { return 1; }
function func2() { return 2; }
function func3() { return 3; }

test(func1, func2, func3);




function test(func1, func2, func3) {
    console.log(func1() + func2() + func3());
}

const func1 = function() { return 1; };
const func2 = function() { return 2; };
const func3 = function() { return 3; };

test(func1, func2, func3);







function test(func) {
    return func();
}


test(function(num) {
    return num ** 3;
});





function test(fn) {
    return fn();
}


function func(num) {
    return num ** 3;
}


test(func);




function test(fn) {
    return fn();
}


const func = function(num) {
    return num ** 3;
};


test(func);






function test(fn) {
    return fn(2, 3); 
}


const sum = function(a, b) {
    return a + b;
};


console.log(test(sum)); //










function test(num, func1, func2) {
    return func1(num) + func2(num);
}


let result = test(
    3, 
    function(num) { return num * num; },     
    function(num) { return num * num * num; } 
);


console.log(result); 







function test(arr, func) {
	for (let i = 0; i < arr.length; i++) {
		arr[i] = func(arr[i]);
	}
	
	return arr;
}


let result = test([1, 2, 3], function(num) {
	return num * num;
});

console.log(result);






function test(arr, func) {
	for (let i = 0; i < arr.length; i++) {
		arr[i] = func(arr[i]);
	}
	
	return arr;
}


let result = test([1, 2, 3], function(num) {
	return num **3;
});

console.log(result);










function kd(num) {
    return num * num;
}

function cube(num) {
    return num * num * num;
}

function func(a, b) {
    return kd(a) + cube(b);
}

console.log(func(2, 3));







function test() {
	let num = 1;
	
	function func() {
		console.log(num);
	}
	
	func();
}

test();
1






function test() {
	let num = 1;
	
	function func() {
		console.log(num);
	}
}

test();



function test() {
	let num = 1;
	
	function func() {
		console.log(num);
	}
	
	func();
}





function test() {
	let num;
	
	function func() {
		console.log(num);
	}
	
	num = 1
	func();
	
	num = 2
	func();
}

test();
1
2







function test(num1, num2) {
	function func() {
		console.log(num1 + num2);
	}
	
	func();
}

test(1, 2);3




function test(num1, num2) {
	function func() {
		console.log(num1 + num2);
	}
	
	num1 = 2;
	func();
}

test(1, 2);4






function test(num) {
	function func(localNum) {
		console.log(localNum);
	}
	
	func(num);
}

test(1);1





function test(num) {
	function func(localNum) {
		console.log(localNum);
	}
	
	func(num + 1);
}

test(1);
2




function test(num) {
	function func(localNum) {
		console.log(num);
	}
	
	func(num + 1);
}

test(1);1




function test(num) {
	function func(localNum) {
		localNum = 2;
	}
	
	func(num);
	console.log(num);
}

test(1);
1




function test(num) {
	function func(localNum) {
		localNum = 2;
	}
	
	func(num);
	console.log(localNum);
}

test(1);
ошибка





function test(num) {
	function func(localNum) {
		num = 2;
	}
	
	func(num);
	console.log(num);
}

test(1);
2




function test(num) {
	function func(num) {
		console.log(num);
	}
	
	func(num);
}

test(1);
1




function test(num) {
	function func(num) {
		num = 2;
	}
	
	func(num);
	console.log(num);
}

test(1);
1




function test(num) {
	function func(num) {
		console.log(num);
	}
	
	num = 2;
	func(num);
}

test(1);
2



function test(num) {
	function func(num) {
		console.log(num);
	}
	
	func(num);
	num = 2;
}

test(1);

1



function func() {
	return function() {
		return 1;
	};
}
function func2() {
	return function() {
		return 2;
	};
}

console.log( func()()+func2()() );




function func() {
	return function() {
		return function() {
			 return function(){
						return '!';
			 };
		};
	};
}

console.log( func()()()() );






function func(num1) {
	return function(num2) {
		return function (num3){
			return num1 + num2+num3;
		}
	};
}

console.log( func(2)(3)(4) );



function func(num1) {
    let arr = [num1];
    
    return function(num2) {
        arr.push(num2);
        return function(num3) {
            arr.push(num3);
            return function(num4) {
                arr.push(num4);
                return function() {
                    return arr; 
                };
            };
        };
    };
}

console.log(func(2)(3)(4)(5)()); 






function each(arr, callback) {
    let result = [];
    for (let i = 0; i < arr.length; i++) {
        result.push(callback(arr[i]));
    }
    return result;
}
let result = each([1, 2, 3, 4, 5], function(num) {
	return num * 2;
});

console.log(result);





function each(arr, callback) {
    let result = [];
    for (let i = 0; i < arr.length; i++) {
        result.push(callback(arr[i]));
    }
    return result;
}


let arr2 = ['abc', 'def', 'ghi'];
let res2 = each(arr2, function(str) {
    return str.split('').reverse().join('');
});
console.log(res2);




function each(arr, callback) {
    let result = [];
    for (let i = 0; i < arr.length; i++) {
        result.push(callback(arr[i]));
    }
    return result;
}

let arr3 = ['abc', 'def', 'ghi'];
let res3 = each(arr3, function(str) {
    return str[0].toUpperCase() + str.slice(1);
});
console.log(res3); 



function each(arr, callback) {
    let result = [];
    for (let i = 0; i < arr.length; i++) {
        result.push(callback(arr[i]));
    }
    return result;
}

function square(num) {
	return num * num*num;
}

let result = each([1, 2, 3, 4, 5], square);
console.log(result);









let result = filter([1, 2, 3, 4, 5], elem => elem > 0);




































































































Замыкания

function test() {
	let num1 = 1;
	let num2 = 2;
	
	return function() {
		return num1 + num2;
	}
}

let func = test();
console.log(func());3





function test() {
	let num1 = 1;
	let num2 = 2;
	
	return function() {
		return num1 + num2;
	}
}

console.log(test()());3





function test() {
	let num1 = 1;
	
	return function() {
		return num1 + num2;
	}
}

let num2 = 2;
let func = test();
console.log(func());3





function test() {
	let num = 1;
	
	return function() {
		return num;
	}
}

let num = 2;
let func = test();
console.log(func());1







function test() {
	let num = 1;
	
	return function() {
		console.log(num);
		num++;
	};
}

let func1 = test(); // первый счетчик
func1();  //выведет 1
func1();  //выведет 2

let func2 = test(); // второй счетчик
func2();  //выведет 1
func2();  //выведет 2

1
2
1
2




function test() {
	let num = 10;
	
	return function() {
		console.log(num);
		num--;
	};
}

let func1 = test(); 
func1();  
func1();  

let func2 = test(); 
func2();  
func2();  





function test(start) {
	let count = start;
	
	return function () {
		if (count >= 0) {
			console.log(count);
			count--;
		} else {
			console.log("Отсчет окончен");
    }
  };
}

let func1 = test(3);

func1(); 
func1(); 
func1(); 
func1(); 
func1(); 










function func() {
	let num = 0;
	
	return function() {
		console.log(num);
		num++;
	};
}

func()();0
func()();0
func()();0









function func() {
	let num = 0;
	
	return function() {
		console.log(num);
		num++;
	};
}

let test = func;

test()();0
test()();0
test()();0







let counter = 0;
		
function test() {
	return function() {
		console.log(counter);
		counter++;
	};
}

let func = test;

let func1 = func();
let func2 = func();
func1();0
func2();1
func1();2
func2();3






function test() {
	let counter = 0;
	
	return function() {
		return function() {
			console.log(counter);
			counter++;
		};
	};
}

let func = test()();

let func1 = func;
let func2 = func;
func1();0
func2();1
func1();2
func2();3







function test() {
	let counter = 0;
	
	return function() {
		return function() {
			console.log(counter);
			counter++;
		};
	};
}

let func = test();

let func1 = func();
let func2 = func();
func1();0
func2();1
func1();2
func2();3




























































































































IIFE

!function() {
	console.log('!');
}();!





function() {
	console.log('!');
}();ошибка





let result = function() {
	return '!';
}();

console.log(result);
!



let result = function() {
	return '!';
};

console.log(result);показывает код






let result = function() {
	return '!';
};

console.log(result());!




let result = function() {return 1;}() + function() {return 2;}();
console.log(result);3




let result = (function() {
	return '!';
}());

console.log(result);!




let result = (function() {
	return '!';
})();

console.log(result);!



let result = (function() {
	return '!';
});

console.log(result);код




let result = (function() {
	return '!';
});

console.log(result());!





(function(num1, num2) {
	console.log(num1 + num2);
})(1, 2);3






(function() {
	// какой-то код
	return function(){
		return function(){
			console.log('!');
		}
		
	};
})()()();



(function(a) {
  return function(b) {
    console.log(a + b);
  };
})(1)(2); 




(function(a) {
	return function(b) {
		return function (c){
			console.log(a + b+c);
		}
		
	};
})(1)(2)(3); 




let str = 'str';

(function() {
	console.log(1);
})();1




let str = 'str'

(function() {
	console.log(1);
})();ошибка




let func = (function() {
	let num = 1;
	
	return function() {
		console.log(num);
		num++;
	}
})();

func(); 
func();
func(); 
func();



let func = (function() {
	let num = 1;
	
	return function() {
		console.log(num);
		num++;
		if (num > 5) {
			num = 1;
		}
	}
})();

func(); 
func(); 
func(); 
func(); 
func(); 
func(); 
func(); 





































































































































































































Рекурсия





function func(arr) {
    
    if (arr.length === 0) {
        return;
    }
    
    
    console.log(arr.shift());
    
    
    func(arr);
}

func([1, 2, 3, 4, 5]);







function getSum(arr) {
	
	let sum = arr.shift() ** 2; 
	
	
	if (arr.length !== 0) {
		sum = getSum(arr) + sum;
	}
	
	return sum;
}

console.log(getSum([1, 2, 3, 4, 5])); 





let obj = {a: 1, b: {c: 2, d: 3, e: 4}, f: {g: 5, j: 6, k: {l: 7, m: {n: 8, o: 9}}}};

function func(obj) {
    for (let key in obj) {
        if (typeof obj[key] === 'object') {
            func(obj[key]);
        } else {
            console.log(obj[key]);
        }
    }
}

func(obj);






let result = [];

function func(arr) {
    for (let elem of arr) {
        if (typeof elem === 'object') {
            func(elem);
        } else {
            result.push(elem);
        }
    }
}

func([1, [2, 7, 8], [3, 4, [5, [6, 7]]]]);
console.log(result); 











let obj = {a: 1, b: {c: 2, d: 3, e: 4}, f: {g: 5, j: 6, k: {l: 7, m: {n: 8, o: 9}}}};

function func(obj) {
	let sum = 0;
	
	
	for (let key in obj) {
		
		if (typeof obj[key] == 'object') {
			sum += func(obj[key]); 
		} else {
			sum += obj[key]; 
		}
	}
	
	return sum;
}

console.log(func(obj)); 







let arr = [['a', 'b', 'c', 'd'], ['e', 'f'], ['g', ['j', 'k']]];

function flat(array) {
    let result = ''; 
    
    for (let elem of array) {
        if (typeof elem === 'object') {
           
            result += flat(elem);
        } else {
            
            result += elem;
        }
    }
    
    return result;
}

console.log(flat(arr)); 









function func(arr) {
	for (let i = 0; i < arr.length; i++) {
		if (typeof arr[i] === 'object') {
			arr[i] = func(arr[i]);
		} else {
			
			arr[i] = arr[i] ** 2; 
		}
	}
	
	return arr;
}

console.log(func([1, [2, 7, 8], [3, 4], [5, [6, 7]]])); 







































































































































Перебирающие методы



let arr =[1,25,3,49,5,67];
let cor=arr.map(function(elem){
	return   Math.sqrt(elem)  ;
});

console.log(cor);






let arr =['a','b','c','d'];
let cor=arr.map(function(elem){
	return elem +'!'  ;
});

console.log(cor);



let arr = ['abc', 'def', 'ghi'];

let result = arr.map(function(str) {
    let newStr = ''; 
    
    
    for (let i = str.length - 1; i >= 0; i--) {
        newStr += str[i];
    }
    
    return newStr;
});

console.log(result); 







let arr = ['123', '456', '789'];

let result = arr.map(function(str) {
    
    let chars = str.split('');
    
    
    let numbers = chars.map(function(char) {
        return Number(char);
    });
    
    return numbers;
});

console.log(result); 





let arr = [10, 20, 30, 40];

let result = arr.map(function(elem, index) {
    return elem * (index + 1); 
});

console.log(result); 




let arr =[10,25,30];
let sum =0;
arr.forEach(function(elem) {
	sum = elem**2 +sum;
});

console.log(sum);






let arr =[-1,-2,3,4,5,-5,-67,-7,-6,-9,98];
let res = arr.filter(function(elem) {
	if (elem >= 0) {
		return true;
	} else {
		return false;
	}
});

console.log(res);








let arr =[-1,-2,3,4,5,-5,-67,-7,-6,-9,98];
let res = arr.filter(function(elem) {
	if (elem <= 0) {
		return true;
	} else {
		return false;
	}
});

console.log(res);




let arr =[-1,-2,3,4,5,-5,-67,-7,-6,-9,98];
let res = arr.filter(function(elem) {
	if (elem > 0 && elem < 10) {
		return true;
	} else {
		return false;
	}
});

console.log(res);





let arr = ['apple', 'banana', 'cat', 'elephant', 'dog', 'python'];

let result = arr.filter(function(str) {
    return str.length > 5;
});

console.log(result); 




let arr = [5, 10, 3, 20, 7, 4];


let result1 = arr.filter(function(elem, index) {
    return (elem * index) < 30;
});
console.log(result1); 


let result2 = arr.filter(function(elem, index) {
    return (elem * (index + 1)) < 30;
});
console.log(result2); 





let arr = [1, 2, [3, 4], 5, [6, 7]];
let result = arr.filter(function(elem) {
    return typeof elem !== 'object';
});
console.log(result);




let arr = [1, 5, 10, 2]; 

let result = arr.every(function(elem) {
    return elem > 0;
});

console.log(result); 






let arr = [1, 2, 3, 4, 5];

let result = arr.every(function(elem, index) {
    return elem * (index + 1) < 30;
});

console.log(result); 





let arr = [-2, -5, 0, 3, -1];

let result = arr.some(function(elem) {
    return elem > 0;
});

console.log(result); 





let arr = [5, 10, 4, 8];

let result = arr.some(function(elem, index) {
    
    return elem * (index + 1) > 30;
});

console.log(result); 



















































































































































































































Оператор spread




function func(num1, num2, num3, num4, num5) {
  return num1 + num2 + num3 + num4 + num5;
}

let arr = [1, 2, 3, 4, 5];


let result = func(arr[0], arr[1], arr[2], arr[3], arr[4]);

console.log(result); 









function func(n1, n2, n3, n4, n5, n6, n7, n8) {
	return (n1 + n2 + n3 + n4) * (n5 + n6 + n7 + n8);
}

console.log( func(1, ...[2, 3, 4], 5, ...[6], ...[7, 8]) );260






let arr =[1,2,3,4,5,0];
let min =Math.min(...arr);
console.log(min);







let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];

let arr  = ['a', ...arr1, 'b', 'c', ...arr2];
console.log(arr);['a', 1, 2, 3, 'b', 'c', 4, 5, 6]







let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];

let arr  = ['a', ...arr1, ...arr1, 'b', 'c'];
console.log(arr);['a', 1, 2, 3, 1, 2, 3, 'b', 'c']







let arr1 = [1, 2, 3];
let arr2 = [...arr1, 4, 5, 6];

let arr  = ['a', 'b', 'c', ...arr2];
console.log(arr);['a', 'b', 'c', 1, 2, 3, 4, 5, 6]








let arr1 = [1, 2, 3];
let arr2 = [...arr1, 4, 5, 6];
let arr3 = [...arr2, 7, 8, 9];

let arr  = [0, ...arr3];
console.log(arr);[0, 1, 2, 3, 4, 5, 6, 7, 8, 9]







let arr1 = [1, 2, 3];
let arr2 = [...arr1];

console.log(arr2);[1, 2, 3]




let arr = [...'12345'];
console.log(arr);['1', '2', '3', '4', '5']




let arr = ['a', ...'12345'];
console.log(arr);['a', '1', '2', '3', '4', '5']






let arr = [...'12345', ...'56789'];
console.log(arr);['1', '2', '3', '4', '5', '5', '6', '7', '8', '9']







let arr1 = ['a', 'b', 'c'];
let arr2 = [...arr1, ...'12345'];

console.log(arr2);['a', 'b', 'c', '1', '2', '3', '4', '5']































Оператор rest



function get(...nums) {
  let sum = 0;

  
  for (let num of nums) {
    sum += num;
  }

 
  return sum / nums.length;
}


let result = get(1, 2, 3, 4, 5);
console.log(result); 

console.log(get(10, 20, 30)); 









































































Деструктуризация







let arr = ['John', 'Smit', 'development', 'programmer', 2000];

let [name,surname,department,position,salary]=arr;

console.log(name);














function func() {
	return ['John', 'Smit', 'development', 'programmer', 2000];
}

let [name,surname,department,position,salary] =func();


console.log(name);





let arr = ['John', 'Smit', 'development', 'programmer', 2000];


let [,,development,position,]=arr;
console.log(position);




let arr = ['John', 'Smit', 'development', 'programmer', 2000];

let [name, surname, ...info] = arr;





let arr = ['John', 'Smit', 'development', 'programmer'];

let [name, surname, department, position = 'trainee'] = arr;







function Year() {
	return (new Date()).getFullYear();
}

function Month() {
	return (new Date()).getMonth() + 1;
}

function Day() {
	return (new Date()).getDate();
}

let [year = Year(), month = Month(), day = Day()] = arr;







let options = {
	color: 'red',
	width:  400,
	height: 500,
};



let {color,width,height}=options;






let options = {
	color: 'red',
	width:  400,
	height: 500,
};


let { color:c, width:w, height:h}=options;

console.log(h);




let options = {
	width: 400,
	height: 500,
};

let { color = 'black', width, height } = options;





let options = {
	width: 400,
	height: 500,
};

let { color: c = 'black', width: w, height: h } = options;




function func([name, surname, department, position, salary]) {
	
}

func(['John', 'Smit', 'development', 'programmer', 2000]);







function func([name, surname, ...info]) {
	
}

func(['John', 'Smit', 'development', 'programmer', 2000]);







function func([name, surname, department, position = 'junior']) {
}

func(['John', 'Smit', 'development']);


function func(department, [name, surname], [year, month, day]) {
	
}

func('development', ['John', 'Smit'], [2018, 12, 31]);








function func({ color, width, height }) {
	
}

func({ color: 'red', width: 400, height: 500 });


function func({ color = 'black', width, height }) {
	
}

func({ color: 'red', width: 400, height: 500 });







































































































































































































Время



let date = new Date();


console.log(date.getDate());






let date = new Date();


console.log(date.getMonth());






let date = new Date();


console.log(date.getFullYear());





function Zero(num) {
	if (num >= 0 && num <= 9) {
		return '0' + num;
	} else {
		return num;
	}
}

let date = new Date();

let time =Zero(date.getHours()) +':' +Zero(date.getMinutes()) +':' +Zero(date.getSeconds());

let dayMonthYear =
	Zero(date.getDate()) +'.' +Zero(date.getMonth() + 1) +'.' +date.getFullYear();

console.log(time + ' ' + dayMonthYear);




let str='2026-12-12';
let arr=str.split('-');
let res =arr[2]+'/'+arr[1]+'/'+arr[0];
console.log(res);



let date=new Date;
console.log(date.getDay());



let date = new Date();
let day = date.getDay();

if (day === 0 || day === 6) {
	console.log('выходной');
} else {
	console.log('рабочий');
}



let date = new Date();
let day = date.getDay();

let daysLeft = day === 0 ? 0 : 7 - day;
console.log(daysLeft);




let mon=new Date();
let month=mon.getMonth();
let months = [
	'янв', 'фев', 'мар', 'апр', 'май', 'июн',
	'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'
];


console.log(months[month]);





let date = new Date(2008, 4, 26);
let day  = date.getDay();
let days = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'];

console.log(days[day]);



let date = new Date(2025, 0, 1);
console.log(date.getTime());




let date1 = new Date(1988, 2, 1);
let date2 = new Date(2000, 0, 10);

let diff = date2.getTime() - date1.getTime();
let days = diff / (1000 * 60 * 60 * 24);

console.log(days);



let now = new Date();
let birthday = new Date(2000, 0, 1); 

let diff = now.getTime() - birthday.getTime();
let months = diff / (1000 * 60 * 60 * 24 * 30.4375);

console.log(Math.floor(months));












let date1 = new Date(2000, 8, 1);
let date2 = new Date(2010, 1, 15);

let diff = date2 - date1;
console.log(diff);


let date1 = new Date(2000, 8, 1);
let date2 = new Date(2010, 1, 15);

let diff = date2 - date1;
let days = diff / (1000 * 60 * 60 * 24);

console.log(days);



let date1 = new Date(2000, 8, 1);
let date2 = new Date(2010, 1, 15);

let diff = date2 - date1;
let months = diff / (1000 * 60 * 60 * 24 * 30.4375);

console.log(months);





let date1 = new Date(2000, 8, 1);
let date2 = new Date(2010, 1, 15);

let diff = date2 - date1;
let years = diff / (1000 * 60 * 60 * 24 * 365.25);

console.log(years);




let date = new Date(2018, 1, 35);
console.log(date);Wed Mar 07 2018 00:00:00 GMT+0300 (Москва, стандартное время)


let date = new Date(2018, 15, 1);
console.log(date); Mon Apr 01 2019 00:00:00 GMT+0300 (Москва, стандартное время)





let date = new Date(2018, 3, 31);
console.log(date); // Tue May 01 2018 00:00:00 GMT+0300 (Москва, стандартное время)





let date = new Date(2018, 1, 31);
console.log(date);Sat Mar 03 2018 00:00:00 GMT+0300 (Москва, стандартное время)



let date = new Date(2018, 12, 33);
console.log(date);Sat Feb 02 2019 00:00:00 GMT+0300 (Москва, стандартное время)



let date = new Date(2018, 33, 33);
console.log(date);Mon Nov 02 2020 00:00:00 GMT+0300 (Москва, стандартное время)




let date = new Date(2018, 5, 0);
console.log(date);Thu May 31 2018 00:00:00 GMT+0300 (Москва, стандартное время)





let date = new Date(2018, 0, 0);
console.log(date);Sun Dec 31 2017 00:00:00 GMT+0300 (Москва, стандартное время)





let date = new Date(2018, -12, -33);
console.log(date);Mon Nov 28 2016 00:00:00 GMT+0300 (Москва, стандартное время)





let date = new Date(2018, 0, 1, 23, 0, 60);
console.log(date);




let date = new Date(2018, 0, 1, 23, 60, 0);
console.log(date); Tue Jan 02 2018 00:00:00 GMT+0300 (Москва, стандартное время)




let date = new Date(2018, 0, 1, 100, 100, 100);
console.log(date);Fri Jan 05 2018 05:41:40 GMT+0300 (Москва, стандартное время)





function Day(year, month) {
	let date = new Date(year, month + 1, 0);
	return date.getDate();
}

console.log(Day(2020, 2)); 
console.log(Day(2024, 1)); 




let date = new Date(2025, 5, 0);
let days = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'];

console.log(days[date.getDay()]); 




function isLeap(year) {
	let date = new Date(year, 2, 0);
	return date.getDate() === 29;
}

console.log(isLeap(2024)); // true
console.log(isLeap(2025)); // false



function checkDate(year, month, day) {
	let date = new Date(year, month, day);

	return (
		date.getFullYear() === year &&
		date.getMonth() === month &&
		date.getDate() === day
	);
}

console.log(checkDate(2024, 1, 29)); 




let now  = new Date(); 
let date = new Date(now.getFullYear(), 11, 31); 
console.log(date.getDay());





Нет, проблемы не будет.

Если передать в new Date(...) месяц -1, JavaScript сам поймёт, что это на один месяц раньше января, и автоматически перенесёт дату на декабрь прошлого года.



let now = new Date();
let date = new Date(now.getFullYear(), now.getMonth() - 1, now.getDate());

let days = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'];
console.log(days[date.getDay()]);





let now  = new Date();
let date = new Date(now.getFullYear() + 1, 11, 31);


console.log(date);Fri Dec 31 2027 00:00:00 GMT+0300 (Москва, стандартное время)



let now  = new Date();
let date = new Date(now.getFullYear() + 1, 11, 8);


console.log(date);Wed Dec 08 2027 00:00:00 GMT+0300 (Москва, стандартное время)




let now  = new Date();
let date = new Date(now.getFullYear() -1, 11, 8);


console.log(date);Mon Dec 08 2025 00:00:00 GMT+0300 (Москва, стандартное время)



let date1 = new Date(2026, 0, 1); 
let date2 = new Date(2026, 8, 10);

console.log(date1 - date2);




let now = new Date(); // текущая дата

let date1 = new Date(now.getFullYear(), now.getMonth(), 20);

let date2 = new Date(now.getFullYear(), now.getMonth() + 1, 10);


let diff = date2 - date1;
let days = diff / (1000 * 60 * 60 * 24);

console.log(days); 






let now = new Date();


let dayNoon = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1, 12);


let hours = (now - dayNoon) / (1000 * 60 * 60);

console.log(hours); 





let now = new Date();


let startDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());


let seconds = now - startDay;


let hours = seconds / (1000 * 60 * 60);

console.log(hours);







let now = new Date();


let endDay = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);


let seconds = endDay - now;


let hours = seconds / (1000 * 60 * 60);

console.log(hours);




let now = new Date();
let Year = now.getFullYear();
let count = 0;


for (let year = 2000; year <= Year; year++) {
    
    let date = new Date(year, 0, 1);
    
    
    let day = date.getDay();
    
    
    if (day === 0 || day === 6) {
        count++;
    }
}

console.log("Количество выходных " + Year  + count);











let now = new Date();
let startDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
let seconds= (now - startOfDay) / 1000;

console.log(Math.floor(seconds)); 








let now = new Date();
let endDay = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
let seconds= (endDay - now) / 1000;

console.log(seconds);








let now = new Date();
let Year = now.getFullYear();
let nextYear = new Date(Year + 1, 0, 1); 
let daysLeft = (nextYear - now) / (1000 * 60 * 60 * 24);

console.log(daysLeft); 




let now = new Date();
let Year = now.getFullYear();
let count = 0;

for (let month = 0; month <= 11; month++) {
    let date = new Date(Year, month, 13);
    if (date.getDay() === 5) { 
        count++;
    }
}

console.log("Пятниц " + Year +  count);



let now = new Date();
let Months = new Date(now.getFullYear(), now.getMonth() - 3, now.getDate());

console.log("Год 3 месяца назад: " + Months.getFullYear());









let now = new Date();

let Month = new Date(now.getFullYear(), now.getMonth() + 1, 0); 

let days = ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'];
console.log(days[Month.getDay()]);



let now = new Date();
let year = now.getFullYear();


let isLeap = false;


if (year % 4 === 0) {
    isLeap = true;
}

if (year % 100 === 0) {
    isLeap = false;
}

if (year % 400 === 0) {
    isLeap = true;
}


if (isLeap) {
    console.log(year + " год — високосный");
} else {
    console.log(year + " год — не високосный");
}





let now = new Date();
let year = now.getFullYear();

let prev = year - 1;
while (!((prev % 400 === 0) || (prev % 4 === 0 && prev % 100 !== 0))) {
    prev--;
}

console.log("Предыдущий високосный год: " + prev);






let now = new Date();
let year = now.getFullYear();

let Leap = year + 1;
while (!((Leap % 400 === 0) || (Leap % 4 === 0 && Leap % 100 !== 0))) {
    Leap++;
}

console.log("Следующий високосный год: " + Leap);




let date1 = '2020-11-30';
let date2 = '2020-12-01';


let d1 = new Date(date1);
let d2 = new Date(date2);

if (d1 > d2) {
    console.log('date1 больше, чем date2');
} else if (d1 < d2) {
    console.log('date2 больше, чем date1');
} else {
    console.log('Даты равны');
}








let date1 = '09-21';
let date2 = '09-23';

if (date1 > date2) {
    console.log('date1 больше, чем date2');
} else if (date1 < date2) {
    console.log('date2 больше, чем date1');
} else {
    console.log('Даты равны');
}


let date = '08-20'; 

if (date >= '03-21' && date <= '04-19') {
    console.log('Овен');
} else if (date >= '04-20' && date <= '05-20') {
    console.log('Телец');
} else if (date >= '05-21' && date <= '06-20') {
    console.log('Близнецы');
} else if (date >= '06-21' && date <= '07-22') {
    console.log('Рак');
} else if (date >= '07-23' && date <= '08-22') {
    console.log('Лев');
} else if (date >= '08-23' && date <= '09-22') {
    console.log('Дева');
} else if (date >= '09-23' && date <= '10-22') {
    console.log('Весы');
} else if (date >= '10-23' && date <= '11-21') {
    console.log('Скорпион');
} else if (date >= '11-22' && date <= '12-21') {
    console.log('Стрелец');
} else if (date >= '12-22' || date <= '01-19') {
    console.log('Козерог');
} else if (date >= '01-20' && date <= '02-18') {
    console.log('Водолей');
} else if (date >= '02-19' && date <= '03-20') {
    console.log('Рыбы');
}







let now = new Date();
let noon = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12, 0, 0);

if (now >= noon) {
	console.log('Полдень уже был');
} else {
	console.log('Полдень ещё не наступил');
}


let now = new Date();
let fifteenth = new Date(now.getFullYear(), now.getMonth(), 15);

if (now >= fifteenth) {
	console.log('Половина месяца уже прошла');
} else {
	console.log('Половина месяца ещё не прошла');
}


*/



// Введение в DOM  ЗАДАНИЕ 340
let elem1 = document.querySelector('#elem1');
let elem2 = document.querySelector('#elem2');
let elem3 = document.querySelector('#elem3');

console.log(elem1);
console.log(elem2);
console.log(elem3);

// ЗАДАНИЕ 341
let elem1 = document.querySelector('#elem1');
let elem2 = document.querySelector('#elem2');
let elem3 = document.querySelector('#elem3');

console.log(elem1);
console.log(elem2);
console.log(elem3);

// 342(1)
let elem1 = document.querySelector('#block p');
console.log(elem1);

// 342(2)
let elem2 = document.querySelector('.block p');
console.log(elem2);

// 342(3)
let elem3 = document.querySelector('.www');
console.log(elem3);

// 343
let button1 = document.querySelector('#button1');
let button2 = document.querySelector('#button2');
let button3 = document.querySelector('#button3');

button1.addEventListener('click', function () {
    console.log('1');
});

button2.addEventListener('click', function () {
    console.log('2');
});

button3.addEventListener('click', function () {
    console.log('3');
});

// 344
let button1 = document.querySelector('#button1');
let button2 = document.querySelector('#button2');

function func1() {
    console.log(1);
}

function func2() {
    console.log(2);
}

// Привязываем функции к кнопкам
button1.addEventListener('click', func1);
button2.addEventListener('click', func2);

// 345
function func() {
    console.log('message');
}

let elem1 = document.querySelector('#elem1');
let elem2 = document.querySelector('#elem2');
let elem3 = document.querySelector('#elem3');
let elem4 = document.querySelector('#elem4');
let elem5 = document.querySelector('#elem5');

// Привязываем функцию ко всем 5-ти абзацам
elem1.addEventListener('click', func);
elem2.addEventListener('click', func);
elem3.addEventListener('click', func);
elem4.addEventListener('click', func);
elem5.addEventListener('click', func);

// 346
function func1() {
    console.log('1');
}

function func2() {
    console.log('2');
}

function func3() {
    console.log('3');
}

let elem = document.querySelector('#elem');

elem.addEventListener('click', func1);
elem.addEventListener('click', func2);
elem.addEventListener('click', func3);

// 347(1)
let button = document.querySelector('#button');

button.addEventListener('dblclick', function () {
    console.log('Произошел двойной клик!');
});

// 347(2)
let button = document.querySelector('#button');

button.addEventListener('mouseover', function () {
    console.log('Курсор наведен на кнопку!');
});

// 347(3)
let button = document.querySelector('#button');

button.addEventListener('mouseout', function () {
    console.log('Курсор ушел с кнопки!');
});

// 347(4)
let button = document.querySelector('#button');

button.addEventListener('mouseover', function () {
    console.log('Курсор наведен на кнопку!');
});

button.addEventListener('mouseout', function () {
    console.log('Курсор ушел с кнопки!');
});


// 348(1)
let elem1 = document.querySelector('#elem1');
let btn1 = document.querySelector('#btn1');
btn1.addEventListener('click', function () {
    console.log(elem1.textContent);
});

// 348(2)
let elem2 = document.querySelector('#elem2');
let btn2 = document.querySelector('#btn2');
btn2.addEventListener('click', function () {
    elem2.textContent = 'Новый текст';
});

// 348(3)
let elem3_1 = document.querySelector('#elem3_1');
let elem3_2 = document.querySelector('#elem3_2');
let btn3 = document.querySelector('#btn3');
btn3.addEventListener('click', function () {
    let sum = Number(elem3_1.textContent) + Number(elem3_2.textContent);
    console.log(sum);
});

// 348(4)
let elem4_1 = document.querySelector('#elem4_1');
let elem4_2 = document.querySelector('#elem4_2');
let elem4_3 = document.querySelector('#elem4_3');
let div4 = document.querySelector('#div4');
let btn4 = document.querySelector('#btn4');
btn4.addEventListener('click', function () {
    let sum = Number(elem4_1.textContent) + Number(elem4_2.textContent) + Number(elem4_3.textContent);
    div4.textContent = sum;
});

// 348(5)
let elem5 = document.querySelector('#elem5');
let btn5 = document.querySelector('#btn5');
btn5.addEventListener('click', function () {
    let num = Number(elem5.textContent);
    elem5.textContent = num + 1;
});

// 348(6)
let elem6 = document.querySelector('#elem6');
let btn6 = document.querySelector('#btn6');
btn6.addEventListener('click', function () {
    elem6.textContent = elem6.textContent + '!';
});

// 349(1)
let elem1 = document.querySelector('#elem1');
let btn1 = document.querySelector('#btn1');
btn1.addEventListener('click', function () {
    console.log(elem1.innerHTML);
});

// 349(2)
let elem2 = document.querySelector('#elem2');
let btn2 = document.querySelector('#btn2');
btn2.addEventListener('click', function () {
    elem2.innerHTML = '<b>новый жирный текст</b>';
});

// 350(1)
let elem1 = document.querySelector('#elem1');
let btn1 = document.querySelector('#btn1');
btn1.addEventListener('click', function () {
    console.log(elem1.type);
});

// 350(2)
let elem2 = document.querySelector('#elem2');
let btn2 = document.querySelector('#btn2');
btn2.addEventListener('click', function () {
    elem2.type = 'submit';
});

// 350(3)
let link3 = document.querySelector('#link3');
let btn3 = document.querySelector('#btn3');
let res3 = document.querySelector('#res3');
btn3.addEventListener('click', function () {
    res3.textContent = link3.href;
});

// 350(4)
let link4 = document.querySelector('#link4');
let btn4 = document.querySelector('#btn4');
btn4.addEventListener('click', function () {
    link4.textContent = link4.textContent + ' (' + link4.href + ')';
});

// 350(5)
let img5 = document.querySelector('#img5');
let btn5 = document.querySelector('#btn5');
let res5 = document.querySelector('#res5');
btn5.addEventListener('click', function () {
    res5.textContent = img5.src;
});

// 350(6)
let img6 = document.querySelector('#img6');
let btn6 = document.querySelector('#btn6');
btn6.addEventListener('click', function () {
    img6.width = 300;
});

// 350(7)
let img7 = document.querySelector('#img7');
let btn7 = document.querySelector('#btn7');
btn7.addEventListener('click', function () {
    img7.width = img7.width * 2;
});

// 350(8)
let img8_1 = document.querySelector('#img8_1');
let img8_2 = document.querySelector('#img8_2');
let btn8_1 = document.querySelector('#btn8_1');
let btn8_2 = document.querySelector('#btn8_2');

btn8_1.addEventListener('click', function () {
    img8_2.src = img8_1.src;
});

btn8_2.addEventListener('click', function () {
    img8_1.src = img8_2.src;
});

// 351(1)
let input1 = document.querySelector('#input1');
let btn1 = document.querySelector('#btn1');
btn1.addEventListener('click', function () {
    input1.value = 'Какой-то текст';
});

// 351(2)
let input2 = document.querySelector('#input2');
let btn2 = document.querySelector('#btn2');
let res2 = document.querySelector('#res2');
btn2.addEventListener('click', function () {
    res2.textContent = input2.value;
});

// 351(3)
let input3_1 = document.querySelector('#input3_1');
let input3_2 = document.querySelector('#input3_2');
let btn3 = document.querySelector('#btn3');
btn3.addEventListener('click', function () {
    let num = Number(input3_1.value);
    input3_2.value = num * num;
});

// 351(4)
let input4_1 = document.querySelector('#input4_1');
let input4_2 = document.querySelector('#input4_2');
let btn4 = document.querySelector('#btn4');
btn4.addEventListener('click', function () {
    let temp = input4_1.value;
    input4_1.value = input4_2.value;
    input4_2.value = temp;
});

// 351(5)
let input5_1 = document.querySelector('#input5_1');
let input5_2 = document.querySelector('#input5_2');
let input5_3 = document.querySelector('#input5_3');
let input5_4 = document.querySelector('#input5_4');
let input5_5 = document.querySelector('#input5_5');
let btn5 = document.querySelector('#btn5');
let res5 = document.querySelector('#res5');

btn5.addEventListener('click', function () {
    let sum = Number(input5_1.value) + Number(input5_2.value) + Number(input5_3.value) + Number(input5_4.value) + Number(input5_5.value);
    res5.textContent = sum / 5;
});

// 352(1)
let input1 = document.querySelector('#input1');
input1.addEventListener('focus', function () {
    input1.value = '1';
});
input1.addEventListener('blur', function () {
    input1.value = '2';
});

// 352(2)
let input2 = document.querySelector('#input2');
input2.addEventListener('blur', function () {
    let num = Number(input2.value);
    console.log(num * num);
});

// 352(3)
let input3 = document.querySelector('#input3');
input3.addEventListener('focus', function () {
    input3.value = '';
});

// 353(1)
let elem1 = document.querySelector('#elem1');
let btn1 = document.querySelector('#btn1');
btn1.addEventListener('click', function () {
    console.log(elem1.className);
});

// 353(2)
let elem2 = document.querySelector('#elem2');
let btn2 = document.querySelector('#btn2');
btn2.addEventListener('click', function () {
    elem2.className = 'some-class';
});

// 353(3)
let elem3 = document.querySelector('#elem3');
let btn3 = document.querySelector('#btn3');
btn3.addEventListener('click', function () {
    let classes = elem3.className.split(' ');
    console.log(classes);
});

// 354
console.log(document.querySelector('#image').src);

// 355
let image = document.querySelector('#image');

console.log(image.src);
console.log(image.width);
console.log(image.height);

// 356(1)
let input1 = document.querySelector('#input1');

input1.addEventListener('focus', function () {
    this.value = '1';
});

input1.addEventListener('blur', function () {
    this.value = '2';
});

// 356(2)
let btn2 = document.querySelector('#btn2');

btn2.addEventListener('click', function () {
    let num = Number(this.textContent);
    this.textContent = num + 1;
});

// 357(1)
let paragraphs = document.querySelectorAll('.para');

function addExclamation() {
    this.textContent = this.textContent + '!';
}

paragraphs.forEach(function (para) {
    para.addEventListener('click', addExclamation);
});


// 357(2)
let inputs = document.querySelectorAll('.num-input');

function squareValue() {
    let num = Number(this.value);
    this.value = num * num;
}

inputs.forEach(function (input) {
    input.addEventListener('blur', squareValue);
});

// 358(1)
let elems1 = document.querySelectorAll('.elem1');
let btn1 = document.querySelector('#btn1');

btn1.addEventListener('click', function () {
    for (let elem of elems1) {
        elem.textContent = 'text';
    }
});

// 358(2)
let elems2 = document.querySelectorAll('.elem2');
let btn2 = document.querySelector('#btn2');

btn2.addEventListener('click', function () {
    let i = 1;
    for (let elem of elems2) {
        elem.textContent = elem.textContent + i;
        i++;
    }
});

// 358(3)
let inputs3 = document.querySelectorAll('.num');
let res3 = document.querySelector('#res3');
let btn3 = document.querySelector('#btn3');

btn3.addEventListener('click', function () {
    let sum = 0;
    for (let input of inputs3) {
        sum += Number(input.value);
    }
    res3.textContent = sum;
});

// 359(1)
function func() {
    this.value = Number(this.value) + 1;
}

let inputs = document.querySelectorAll('.inp');

for (let input of inputs) {
    input.addEventListener('blur', func);
}


// 359(2)
let paragraphs = document.querySelectorAll('.num-p');

for (let p of paragraphs) {
    p.addEventListener('click', function () {
        this.textContent = Number(this.textContent) * Number(this.textContent);
    });
}

// 360
let divs = document.querySelectorAll('div');

for (let div of divs) {
    div.addEventListener('click', function () {
        this.textContent++;
    });
}

// 361(1)
let link = document.querySelector('#link');
let btn1 = document.querySelector('#btn1');

btn1.addEventListener('click', function () {
    link.textContent = link.textContent + ' (' + link.href + ')';
    this.removeEventListener('click', arguments.callee);
});

// 361(2)
let btn2 = document.querySelector('#btn2');

btn2.addEventListener('click', function func() {
    let num = Number(this.textContent);
    this.textContent = num + 1;

    if (Number(this.textContent) >= 10) {
        this.removeEventListener('click', func);
    }
});

// 362
let elems = document.querySelectorAll('.para');

for (let elem of elems) {
    elem.addEventListener('click', func);
}

function func() {
    this.textContent = this.textContent + '!';
    this.removeEventListener('click', func);
}

// 363(1)
let items1 = document.querySelectorAll('#list1 li');

for (let li of items1) {
    li.addEventListener('click', function () {
        this.textContent = Number(this.textContent) + 1;
    });
}

// 363(2)
let items2 = document.querySelectorAll('#list2 li');

for (let li of items2) {
    li.addEventListener('click', function func() {
        this.textContent = Number(this.textContent) + 1;
        this.removeEventListener('click', func);
    });
}

// 363(3)
let items3 = document.querySelectorAll('#list3 li');

for (let li of items3) {
    li.addEventListener('click', function func() {
        let num = Number(this.textContent);

        if (num < 10) {
            this.textContent = num + 1;
        } else {
            this.removeEventListener('click', func);
        }
    });
}

// 364
let elems = document.querySelectorAll('li');
let sum = 0;

for (let elem of elems) {
    let text = elem.textContent;
    let digitsSum = 0;

    for (let char of text) {
        digitsSum += Number(char);
    }

    if (digitsSum === 6) {
        console.log(text);
        sum += Number(text);
    }
}

console.log('Сумма: ' + sum);

// 365(1)
let elems1 = document.querySelectorAll('p');
for (let elem of elems1) {
    elem.textContent += '!';
}

// 365(2)
let elems2 = document.querySelectorAll('p');
for (let elem of elems2) {
    elem.addEventListener('click', function () {
        this.textContent = Number(this.textContent) + 1;
    });
}

// 365(3)
let button3 = document.querySelector('button');
let elem3 = document.querySelector('p');
button3.addEventListener('click', function () {
    elem3.innerHTML = '<b>' + elem3.innerHTML + '</b>';
});

// 365(4)
let button4 = document.querySelector('button');
let elems4 = document.querySelectorAll('p');
button4.addEventListener('click', function () {
    let sum = 0;
    for (let elem of elems4) {
        sum += Number(elem.textContent);
    }
    console.log(sum);
});

// 365(5)
let elems5 = document.querySelectorAll('p');
for (let elem of elems5) {
    elem.addEventListener('click', function () {
        this.textContent += '!';
    });
}

// 365(6)
let button6 = document.querySelector('button');
let elems6 = document.querySelectorAll('p');
button6.addEventListener('click', function () {
    for (let elem of elems6) {
        elem.innerHTML = '<b>' + elem.innerHTML + '</b>';
    }
});

// 365(7)
let button7 = document.querySelector('button');
let elems7 = document.querySelectorAll('p');
button7.addEventListener('click', function () {
    let sum = 0;
    for (let elem of elems7) {
        sum += Number(elem.textContent);
    }
    console.log(sum);
});

// 365(8)
let button8 = document.querySelector('button');
let elems8 = document.querySelectorAll('input');
button8.addEventListener('click', function () {
    let sum = 0;
    for (let elem of elems8) {
        sum += Number(elem.value);
    }
    console.log(sum);
});

// 365(9)
let btn9 = document.querySelector('#btn');
let inp1_9 = document.querySelector('#inp1');
let inp2_9 = document.querySelector('#inp2');
let inp3_9 = document.querySelector('#inp3');
btn9.addEventListener('click', function () {
    inp3_9.value = Number(inp1_9.value) + Number(inp2_9.value);
});

// 365(10)
let btn10 = document.querySelector('#btn');
let res10 = document.querySelector('#res');
let inp1_10 = document.querySelector('#inp1');
let inp2_10 = document.querySelector('#inp2');
btn10.addEventListener('click', function () {
    res10.textContent = Number(inp1_10.value) + Number(inp2_10.value);
});

// 365(11)
let inputs11 = document.querySelectorAll('input');
let button11 = document.querySelector('#btn');
button11.addEventListener('click', function () {
    for (let input of inputs11) {
        if (input.value === input.dataset.text) {
            input.classList.add('right');
        } else {
            input.classList.add('wrong');
        }
    }
});

// 365(12)
let inputs12 = document.querySelectorAll('input');
let button12 = document.querySelector('#btn');
let texts12 = ['text1', 'text2', 'text3'];
button12.addEventListener('click', function () {
    for (let i = 0; i < inputs12.length; i++) {
        if (inputs12[i].value === texts12[i]) {
            inputs12[i].classList.add('right');
        } else {
            inputs12[i].classList.add('wrong');
        }
    }
});

// 365(13)
let inputs13 = document.querySelectorAll('input');
let btn13 = document.querySelector('#btn');
btn13.addEventListener('click', function () {
    let sum = 0;
    for (let input of inputs13) {
        sum += Number(input.value);
    }
    console.log(sum);
});

// 365(14)
let btn14 = document.querySelector('#btn');
let inp1_14 = document.querySelector('#inp1');
let inp2_14 = document.querySelector('#inp2');
let inp3_14 = document.querySelector('#inp3');
btn14.addEventListener('click', function () {
    let sum = Number(inp1_14.value) + Number(inp2_14.value);
    inp3_14.value = sum;
});

// 365(15)
let inp15 = document.querySelector('#inp');
inp15.addEventListener('blur', function () {
    let digits = inp15.value.split('');
    let sum = 0;
    for (let digit of digits) {
        sum += Number(digit);
    }
    console.log(sum);
});

// 366(1)
let inp1 = document.querySelector('#inp1');
let p1 = document.querySelector('#p1');
inp1.addEventListener('blur', function () {
    p1.textContent = p1.textContent + inp1.value;
});

// 366(2)
let btn2 = document.querySelector('#btn2');
let inputs2 = document.querySelectorAll('.inp2');
let p2 = document.querySelector('#p2');
btn2.addEventListener('click', function () {
    let sum = 0;
    for (let inp of inputs2) {
        sum += Number(inp.value);
    }
    p2.textContent = sum;
});

// 366(3)
let inp3 = document.querySelector('#inp3');
inp3.addEventListener('blur', function () {
    let sum = 0;
    for (let char of inp3.value) {
        sum += Number(char);
    }
    console.log(sum);
});

// 366(4)
let inp4 = document.querySelector('#inp4');
inp4.addEventListener('blur', function () {
    let parts = inp4.value.split(',');
    let sum = 0;
    for (let num of parts) {
        sum += Number(num);
    }
    console.log(sum / parts.length);
});

// 366(5)
let fio = document.querySelector('#fio');
fio.addEventListener('blur', function () {
    let parts = fio.value.split(' ');
    document.querySelector('#surname').value = parts[0];
    document.querySelector('#name').value = parts[1];
    document.querySelector('#patronymic').value = parts[2];
});

// 366(6)
let inp6 = document.querySelector('#inp6');
inp6.addEventListener('blur', function () {
    let parts = inp6.value.split(' ');
    for (let i = 0; i < parts.length; i++) {
        parts[i] = parts[i][0].toUpperCase() + parts[i].slice(1);
    }
    inp6.value = parts.join(' ');
});

// 366(7)
let inp7 = document.querySelector('#inp7');
inp7.addEventListener('blur', function () {
    let words = inp7.value.trim().split(/\s+/);
    console.log(words.length);
});

// 366(8)
let inp8 = document.querySelector('#inp8');
inp8.addEventListener('blur', function () {
    let parts = inp8.value.split('.');
    inp8.value = parts[2] + '-' + parts[1] + '-' + parts[0];
});

// 366(9)
let btn9 = document.querySelector('#btn9');
let inp9 = document.querySelector('#inp9');
btn9.addEventListener('click', function () {
    let text = inp9.value;
    let reversed = text.split('').reverse().join('');
    console.log(text === reversed);
});

// 366(10)
let inp10 = document.querySelector('#inp10');
inp10.addEventListener('blur', function () {
    console.log(inp10.value.includes('3'));
});

// 366(11)
let btn11 = document.querySelector('#btn11');
let ps11 = document.querySelectorAll('.p11');
btn11.addEventListener('click', function () {
    for (let i = 0; i < ps11.length; i++) {
        ps11[i].textContent += (i + 1);
    }
});

// 366(12)
let links12 = document.querySelectorAll('a');
for (let link of links12) {
    link.textContent += ' (' + link.href + ')';
}

// 366(13)
let links13 = document.querySelectorAll('a');
for (let link of links13) {
    if (link.href.startsWith('http://')) {
        link.textContent += ' &rarr;';
    }
}

// 366(14)
let ps14 = document.querySelectorAll('.num14');
for (let p of ps14) {
    p.addEventListener('click', function () {
        this.textContent = Number(this.textContent) * Number(this.textContent);
    });
}

// 366(15)
let inp15 = document.querySelector('#inp15');
inp15.addEventListener('blur', function () {
    let date = new Date(inp15.value.split('.').reverse().join('-'));
    let days = ['воскресенье', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота'];
    console.log(days[date.getDay()]);
});

// 366(16)
let inp16 = document.querySelector('#inp16');
let btnPlus = document.querySelector('#btnPlus');
let btnMinus = document.querySelector('#btnMinus');

btnPlus.addEventListener('click', function () {
    inp16.value = Number(inp16.value) + 1;
});
btnMinus.addEventListener('click', function () {
    let val = Number(inp16.value) - 1;
    if (val < 0) val = 0;
    inp16.value = val;
});

// 366(17)
let ps17 = document.querySelectorAll('.p17');
let inp17 = document.querySelector('#inp17');
let count17 = 0;

for (let p of ps17) {
    p.addEventListener('click', function () {
        count17++;
        inp17.value = count17;
    });
}

// 366(18)
let divs18 = document.querySelectorAll('.div18');
for (let div of divs18) {
    div.textContent = div.textContent.slice(0, 10) + '...';
}

// 366(19)
let btn19 = document.querySelector('#btn19');
let inp19 = document.querySelector('#inp19');
btn19.addEventListener('click', function () {
    let chars = 'abcdefghijklmnopqrstuvwxyz';
    let result = '';
    for (let i = 0; i < 8; i++) {
        result += chars[Math.floor(Math.random() * chars.length)];
    }
    inp19.value = result;
});

// 366(20)
let btn20 = document.querySelector('#btn20');
let inp20 = document.querySelector('#inp20');
btn20.addEventListener('click', function () {
    let arr = inp20.value.split('');
    arr.sort(function () { return Math.random() - 0.5; });
    inp20.value = arr.join('');
});

// 366(21)
let btn21 = document.querySelector('#btn21');
let inp21 = document.querySelector('#inp21');
let p21 = document.querySelector('#p21');
btn21.addEventListener('click', function () {
    let f = Number(inp21.value);
    p21.textContent = ((f - 32) * 5 / 9).toFixed(2);
});

// 366(22)
let btn22 = document.querySelector('#btn22');
let inp22 = document.querySelector('#inp22');
let p22 = document.querySelector('#p22');
btn22.addEventListener('click', function () {
    let n = Number(inp22.value);
    let fact = 1;
    for (let i = 1; i <= n; i++) {
        fact *= i;
    }
    p22.textContent = fact;
});

// 366(23)
let btn23 = document.querySelector('#btn23');
let coefs = document.querySelectorAll('.coef');
let p23 = document.querySelector('#p23');
btn23.addEventListener('click', function () {
    let a = Number(coefs[0].value);
    let b = Number(coefs[1].value);
    let c = Number(coefs[2].value);
    let d = b * b - 4 * a * c;

    if (d > 0) {
        let x1 = (-b + Math.sqrt(d)) / (2 * a);
        let x2 = (-b - Math.sqrt(d)) / (2 * a);
        p23.textContent = 'x1 = ' + x1 + ', x2 = ' + x2;
    } else if (d === 0) {
        let x = -b / (2 * a);
        p23.textContent = 'x = ' + x;
    } else {
        p23.textContent = 'Нет действительных корней';
    }
});





























































































































































































































































































