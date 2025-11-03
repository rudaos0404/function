// ----------------------
// 1️⃣ 즉시 실행 함수 (IIFE)
// ----------------------
(function(name) {
  console.log(`(즉시실행함수) 안녕하세요, ${name}님!`);
})("이경민");

// ----------------------
// 2️⃣ 재귀 함수 (Recursive Function)
// ----------------------
function countDown(name, n) {
  if (n === 0) {
    console.log(`(재귀함수) ${name}님, 카운트 종료!`);
    return;
  }
  console.log(`(재귀함수) ${name}님, ${n}초 남았습니다.`);
  countDown(name, n - 1);
}

countDown("이경민", 3);

// ----------------------
// 3️⃣ 중첩 함수 (Nested Function)
// ----------------------
function introduce(name) {
  function getGreeting() {
    return `(중첩함수) 반갑습니다, ${name}님!`;
  }
  return getGreeting();
}

console.log(introduce("이경민"));

// ----------------------
// 4️⃣ 콜백 함수 (Callback Function)
// ----------------------
function sayHello(name, callback) {
  console.log(`(콜백함수) ${name}님, 환영합니다!`);
  callback(name);
}

function sayGoodbye(name) {
  console.log(`(콜백함수) ${name}님, 다음에 또 만나요!`);
}

sayHello("이경민", sayGoodbye);
