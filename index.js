// ``````````````````ТЕМА: ПЕРЕМЕННЫЕ
//
//1. Объявите две переменные: admin и name.
//2. Запишите строку "Джон" в переменную name.
//3. Скопируйте значение из переменной name в admin.
//4. Выведите на экран значение admin, используя функцию alert (должна показать «Джон»).

// let admin;
// let name1;
// name1 = "jon"
// admin = name1
// console.log(admin);
// ----------------------------------------------------------------------------

//  ПРИДУМАЙТЕ ПРАВИЛЬНЫЕ ИМЕНА

// 1. Создайте переменную для названия нашей планеты. Как бы вы её назвали?
// 2. Создайте переменную для хранения имени текущего посетителя сайта. Как бы вы назвали такую переменную?

// let planet = "Земля" //let ourPlanetName = "Земля";
// let currentUser  // let currentUserName = "Джон";
// ----------------------------------------------------------------------

// Какие буквы(строчные или заглавные) использовать?

//  1.const birthday = '18.04.1982'; // BIRHDAY
// 2. const age = someCode(birthday); //age

//-------------------------------------

// let counter = 2;

// let result = 0.1 + 0.1;
// console.log(result);
// console.log(0.2 + 0.3);
// console.log(0.1 + 0.2 + 0.3);
//
///
//
//

//-------------------------------------------------------
// ПРЕОБРАЗОВАНИЕ ТИПОВ
// Какой результат будет у выражения ниже
// "" + 1 + 0; // "10"
// "" - 1 + 0; // -1
// true + false; // true(1) RIGHT: 1
// 6 / "3"; // 2
// "2" * "3"; // 6
// 4 + 5 + "px"; // "9px"
// "$" + 4 + 5; // "$45"
// "4" - 2; // 2
// "4px" - 2; // NaN
// "  -9  " + 5; // " -9  5"
// "  -9  " - 5; // -14
// null + 1; // null (1)  RIGHT:1
// undefined + 1; // undefined          RIGHT:1
// // undefined становится NaN после численного преобразования.
// " \t \n" - 2; // NaN                 RIGHT: -2
// // Пробельные символы, такие как \t и \n, по краям строки игнорируются при преобразовании в число, так что строка " \t \n", аналогично пустой строке, становится 0 после численного преобразования.
//
//
//

//-----------------------------ОПЕРАТОРЫ СРАВНЕНИЯ
// каким будет результат этих выражений
// 5 > 4; // true
// "ананас" > "яблоко"; //false
// "2" > "12"; //false right: "true" eto stroki: 2 bolshe, chem 1
// undefined == null; //true
// undefined === null; //false
// null == "\n0\n"; //false
// null === +"\n0\n"; //false

// let arr = [1];
// let obj = {
//   0: "bla",
// };
// obj.__proto__ = 5;
// console.log(1 in obj);

//
//
//
///

// ---------------------ЛОГИЧЕСКИЕ ОПЕРАТОРЫ
// console.log(2 && 0) // 0
// console.log(2 && 4) // 4
// console.log(0 && 'Maxik') // 0
// console.log(3 && null && 'Maxik') // null

// console.log(2 || 0) // 2
// console.log(2 || 4) // 2
// console.log(0 || 'Maxik') // 'Maxik'
// console.log(3 || null || 'Maxik') // 3

// let name = null;
// let username = name ?? 'Guest';
// console.log(username); // 'Guest'

// let age = 0;
// let userAge = age ?? 25;
// console.log(userAge); // 0

// console.log(5 && 3); // 3
// console.log(0 && 3); // 0
// console.log(5 || 3); // 5
// console.log(0 || 3); // 3
// console.log(0 || 3 && 6); // 6
// console.log(0 && 3 || 6); // 6
//
//
//
//
//

////---------------------ОБЪЕКТЫ----------------

// let codes = {
//   "49": "Германия",
//   "41": "Швейцария",
//   "44": "Великобритания",
//   // ..,
//   "1": "США"
// };

// for (let code in codes) {
//   alert(code); // 1, 41, 44, 49  В ОБЪЕКТЕ ЦЕЛОЧИСЛЕННЫЕ ЗНАЧЕНИЯ ВЫВОДЯТСЯ В ПОРЯДКЕ ВОЗРАСТАНИЯ
// }

// let codes = {
//   "+49": "Германия", // МОЖНО ТАК СХИТРИТЬ, "+49" не считается целочисленным
//   "+41": "Швейцария",
//   "+44": "Великобритания",
//   // ..,
//   "+1": "США",
// };

// for (let code in codes) {
//   alert(+code); // 49, 41, 44, 1
// }

// let user = {
//   name: "John",
//   surname: "Smith",
// };
// user.age = 25;

// for (let prop in user) {
//   console.log(prop); // выведет все ключи КАК ИХ СОЗДАВАЛИ
//   console.log(user[prop]); // выведет все значения
// }
// log(typeof NaN);
//
//
//
//

//-----------------OBJECT
//
//
///
// Напишите код, выполнив задание из каждого пункта отдельной строкой:

// Создайте пустой объект user.
// Добавьте свойство name со значением John.
// Добавьте свойство surname со значением Smith.
// Измените значение свойства name на Pete.
// Удалите свойство name из объекта.

// let user = {};
// user.name = "John";
// user.surname = "Smith";
// user.name = "Pete";
// delete user.name;
// console.log(user);

//
//
//

// ПРОВЕРКА НА ПУСТОТУ
//
//

// Напишите функцию isEmpty(obj), которая возвращает true, если у объекта нет свойств, иначе false.

// Должно работать так:
// let schedule = {};

// function isEmpty(obj) { // так решила я
//   let counter = 0;

//   for (let key in obj) {
//     ++counter;
//   }

//   return counter == 0 ? true : false;
// }

// function isEmpty(obj) {
//   for (let key in obj) {
//     return false; // если тело цикла начнет выполняться, значит обьект не пустой
//   }
//   return true;
// }

// console.log(isEmpty(schedule)); // true

// schedule["8:30"] = "get up";

// console.log(isEmpty(schedule)); // false
//
//
//
//

//--------- СУММА СВОЙСТВ ОБЪЕКТА
//
// // У нас есть объект, в котором хранятся зарплаты нашей команды:
// let salaries = {
//   John: 100,
//   Ann: 160,
//   Pete: 130,
// };
// // Напишите код для суммирования всех зарплат и сохраните результат в переменной sum. Должно получиться 390.
// // Если объект salaries пуст, то результат должен быть 0.

// let sum = 0;
// for (let key in salaries) {
//   sum += salaries[key];
// }
// console.log(sum);

//
//
//
///////////// zadacha
//
// zadacha Умножаем все числовые свойства на 2
// Создайте функцию multiplyNumeric(obj), которая умножает все числовые свойства объекта obj на 2.

// Например:

// до вызова функции
// let menu = {
//   width: 200,
//   height: 300,
//   title: "My menu",
// };

// multiplyNumeric(menu);

// после вызова функции
// menu = {
//   width: 400,
//   height: 600,
//   title: "My menu",
// };
// Обратите внимание, что multiplyNumeric не нужно ничего возвращать. Следует напрямую изменять объект.

// P.S. Используйте typeof для проверки, что значение свойства числовое.
// reshenie
// console.log(menu);

// function multiplyNumeric(obj) {
//   for (let key in obj) {
//     if (typeof obj[key] === "number") {
//       obj[key] *= 2;
//     }
//   }
// }
// function multiplyNumeric(obj) { // еще такой способ есть
//   for (let key in obj) {
//     obj[key] = obj[key] * 2 || obj[key]; // если кеу это строка, то при уможении на 2 выйдет ощибка. Если первое будет ложь, точгда ИЛИ вернет второе
//   }
// }
// function multiplyNumeric(nums) { // такой вариант еще есть
// for (let key in obj) {
// if (+obj[key]) {        //
// obj[key] *= 2
// }
// }
// }

// multiplyNumeric(menu);
// console.log(menu);

///
//
//
//        Проверка логина
//
// важность: 3
// Напишите код, который будет спрашивать логин с помощью prompt.

// Если посетитель вводит «Админ», то prompt запрашивает пароль, если ничего не введено или нажата клавиша Esc – показать «Отменено»,
// в противном случае отобразить «Я вас не знаю».

// Пароль проверять так:
// Если введён пароль «Я главный», то выводить «Здравствуйте!»,
// Иначе – «Неверный пароль»,
// При отмене или в случае если ничего не введено – «Отменено».

// Для решения используйте вложенные блоки if. Обращайте внимание на стиль и читаемость кода.

// Подсказка: передача пустого ввода в приглашение prompt возвращает пустую строку ''. Нажатие клавиши Esc во время запроса возвращает null.

// let userName = prompt("Login", "");

// if (userName === "Админ") {
//   let password = prompt("password", "");

//   if (password === "Я главный") {
//     alert("Здравствуейте");
//   } else if (password === "" || password === null) {
//     alert("Отменено");
//   } else {
//     alert("Неверный пароль");
//   }
// } else if (userName === "" || userName === null) {
//   alert("Отменено");
// } else {
//   alert("Я вас не знаю");
// }

//
//
//--         задачи от макса
//
//
// --------Напишите функцию, которая переделывает строку из camelCase в snake_case.

// function solution (str) {
//     // let result = str

//     // for(let i = 0; i < result.length; i++) {
//     //     let chart = result[i]
//     //     if (chart === chart.toUpperCase()) {
//     //         result = result.replace(chart, `_${chart.toLowerCase()}`)
//     //     }
//     // }

//     // return result

//     return str
//             .split("")
//             .map(item => item === item.toUpperCase() ? `_${item.toLowerCase()}`: item )
//             .join('')
// }

// console.log(solution("maximBorodinAleksandrovich")) // => "maxim_borodin_aleksandrovich"

//
//
//
//

//////////////////////// задача от макса

//
//
// В этом небольшом задании вам дана строка чисел, разделенных пробелами,
// и Вы должны вернуть самое большое и самое маленькое число.

// function list (str) {
// //   let maxNumber = str.split(" ").reduce((acc, item)=> {
// //   return   Math.max(Number(acc), Number(item))})

// //   let minNumber = str.split(" ").reduce((acc, item)=> {
// //   return   Math.min(Number(acc), Number(item))})

// //   str = String(maxNumber) + ' ' + String(minNumber)
// //   return str

//     return str.split(' ').reduce((arr, val) => {
//         let max = arr[0]
//         let min = arr[1]

//         max = (max === undefined || val > max) ? val : max
//         min = (min === undefined || val < min) ? val : min
//         return arr
//     }, []).join(' ') // [54, 0] =>

// }

// console.log(list("4 5 29 54 4 0 -123 666 -64 1 -3 6 -6")) // => "666 -123"
//
//
//
//

//---------    ЦИКЛЫ
//
//При помощи цикла for выведите чётные числа от 2 до 10.
// for (let i = 2; i <= 10; i++) {
//   if (i % 2 == 0) {
//     console.log(i);
//   }
// }
//
//
//
//      Перепишите код, заменив цикл for на while, без изменения поведения цикла.

//      for (let i = 0; i < 3; i++) {
//           alert( `number ${i}!` );
//      }
//
//          РЕШЕНИЕ
//
// let i = 0;
// while (i < 3) {
//   console.log(`number ${i}!`);
//   i++;
// }
//
//
//          ЗАДАЧА
// Напишите цикл, который предлагает prompt ввести число, большее 100.
// Если посетитель ввёл другое число – попросить ввести ещё раз, и так далее.

// Цикл должен спрашивать число пока либо посетитель не введёт число, большее 100,
//  либо не нажмёт кнопку Отмена (ESC).

// Предполагается, что посетитель вводит только числа.
// Предусматривать обработку нечисловых строк в этой задаче необязательно.
//

//          РЕШЕНИЕ МОЕ
//
// let num = prompt("Ведите число больше 100");

// while (num && num <= 100) {
//   num = prompt("Ведите число больше 100");
// }
//

//          РЕШЕНИЕ В УЧЕБНИКЕ
// let num;

// do {
//   num = prompt("Введите число больше 100?", 0);
// } while (num <= 100 && num);
//

//          ЗАДАЧА
//          Вывести простые числа

// Натуральное число, большее 1, называется простым, если оно ни на что не делится,
// кроме себя и 1.

// Другими словами, n > 1 – простое, если при его делении на любое число
// кроме 1 и n есть остаток.

// Например, 5 это простое число, оно не может быть разделено без остатка на 2, 3 и 4.

// Напишите код, который выводит все простые числа из интервала от 2 до n.

// Для n = 10 результат должен быть 2,3,5,7.

// P.S. Код также должен легко модифицироваться для любых других интервалов.
//

//          РЕШЕНИЕ МОЕ

// let n = 10;
// for (let i = 2; i < n; i++) {
//   let count = 0;
//   for (let j = i; j >= 1; j--) { //  эта строчка не правильно написана, хотя странно
//     if (i % j == 0) count++;
//   }
//   if (count <= 2) console.log(i);
// }
//

//          РЕШЕНИЕ КАК В УЧЕБНИКЕ

// let n = 10;

// nextPrime: for (let i = 2; i <= n; i++) {
//   // Для всех i...

//   for (let j = 2; j < i; j++) {
//     // проверить, делится ли число..
//     if (i % j == 0) continue nextPrime; // не подходит, берём следующее
//   }

//   console.log(i); // простое число
// }
//

//               ЗАДАЧА
// Напишите функцию min(a,b), которая возвращает меньшее из чисел a и b.

// Пример вызовов:
// min(2, 5); // == 2
// min(3, -1); // == -1
// min(1, 1); // == 1
//

//              DECISION

// function min(a, b) {
//   return a < b ? a : b;
// }
// console.log(min(2, 0));
//
//

//                           TASK

// Функция pow(x,n)
// важность: 4
// Напишите функцию pow(x,n), которая возводит x в степень n и возвращает результат.

// pow(3, 2) = 3 * 3 = 9
// pow(3, 3) = 3 * 3 * 3 = 27
// pow(1, 100) = 1 * 1 * ...* 1 = 1
//

//          DECISION my (мне мое решение больше нравится)

// function pow(x, n) {
//   if (n >= 1 && n % 1 == 0) {
//     return x ** n;
//   }
//   console.log(`Степень ${n} не поддерживается, используйте натуральное число`);
// }
// console.log(pow);
//    pow(1, 8.2);
//
//
//          DECISION book

// function pow(x, n) {
//   let result = x;

//   for (let i = 1; i < n; i++) {
//     result *= x;
//   }

//   return result;
// }

// let x = prompt("x?", '');
// let n = prompt("n?", '');

// if (n >= 1 && n % 1 == 0) {
//   alert( pow(x, n) );
// } else {
//   alert(`Степень ${n} не поддерживается, используйте натуральное число`);
// }
//
//

//
//         сортировка пузырем

// function sort(arr) {
//   for (let j = arr.length - 1; j > 0; j--) {
//     for (let i = 0; i < j; i++) {
//       if (arr[i] > arr[i + 1]) {
//         let min = arr[i];
//         arr[i] = arr[i + 1];
//         arr[i + 1] = min;
//       }
//     }
//   }
// }
// let array = [4, 5, 1, 5, -5, 982374];
// sort(array);
// console.log(array);
