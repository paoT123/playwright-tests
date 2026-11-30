const numbers = [5, 12, 8, 20, 3, 15];

const aboveNumbers = numbers.filter(number => number > 10);

//console.log(aboveNumbers)

const users = [
    { name: "Ana", active: true },
    { name: "John", active: false },
    { name: "Mike", active: true }
];

const names = users.filter(user => user.active === true).map(user => user.name);

//console.log(names)

const users1 = [
    { name: "Ana", age: 25, role: "QA" },
    { name: "John", age: 17, role: "Developer" },
    { name: "Mike", age: 32, role: "QA" },
    { name: "Sarah", age: 28, role: "Developer" }
];

const qaRole = users1.filter(user => user.role === 'QA' && user.age > 25)

//console.log(qaRole)

const tests = [
    { name: "Login", status: "passed" },
    { name: "Checkout", status: "failed" },
    { name: "Search", status: "passed" },
    { name: "Profile", status: "failed" }
];

const failedTest = tests.find(test => test.status === 'failed')
//console.log(failedTest)

const testResults = [
    { name: "Login", status: "passed" },
    { name: "Checkout", status: "passed" },
    { name: "Search", status: "passed" }
];

const statusCheck = testResults.some(testResult => testResult.status === 'failed')
//console.log(statusCheck);

const numbers1 = [10, 5, 20, 8, 30];

let sum = 0
for (const number of numbers1) {
    if (number > 10) {
        sum += number // el += acumula osea sum + number
    }
}

//console.log(sum)

const tests1 = [
    { name: "Login", status: "passed" },
    { name: "Checkout", status: "failed" },
    { name: "Search", status: "passed" },
    { name: "Profile", status: "failed" }
];

let failed = 0
for (test of tests1) {
    if (test.status === 'failed')
        failed += 1
}
//console.log(failed)

const users2 = [
    { name: "Ana", active: true },
    { name: "John", active: false },
    { name: "Mike", active: true },
    { name: "Sarah", active: false }
];

let passed = 0
for (user of users2) {
    if (user.active) {
        passed += 1
    }
}
//console.log(passed)

const testResults2 = [
    { name: "Login", status: "passed", duration: 120 },
    { name: "Checkout", status: "failed", duration: 300 },
    { name: "Search", status: "passed", duration: 150 },
    { name: "Profile", status: "failed", duration: 250 },
    { name: "Payments", status: "passed", duration: 500 }
];

const result1 = testResults2.filter(test => test.status === 'failed' && test.duration > 200)
    .map(test => test.name)

//console.log(result1)

const numbers2 = [5, 10, 15, 20];

const singleNumber = numbers2.reduce((sum1, number) => {
    return sum1 + number

}, 0)

const numbers3 = [5, 10, 15, 20];

const onlyTen = numbers3.reduce((sum2, number1) => {
    if (number1 > 10) {
        return sum2 + number1

    }
    return sum2
}
    , 0)
//console.log(onlyTen)

const testResul4 = [
    { name: "Login", status: "passed", duration: 120 },
    { name: "Checkout", status: "failed", duration: 300 },
    { name: "Search", status: "passed", duration: 150 },
    { name: "Profile", status: "failed", duration: 250 }
];

const tri = testResul4.reduce((sumAmount, test) => {
    if (test.status === 'failed') {
        return sumAmount + test.duration;
    }

    return sumAmount;
}, 0);
//console.log(tri)

const testResults5 = [
    { name: "Login", duration: 120 },
    { name: "Checkout", duration: 300 },
    { name: "Search", duration: 150 },
    { name: "Profile", duration: 250 }
];

const promedio = testResults5.reduce((amount, element) => {
    return amount + element.duration

}, 0)

const prom = promedio / testResults5.length;
//console.log(prom)

const testResults6 = [
    { name: "Login", status: "passed", duration: 120 },
    { name: "Checkout", status: "failed", duration: 300 },
    { name: "Search", status: "passed", duration: 150 },
    { name: "Profile", status: "failed", duration: 250 },
    { name: "Payments", status: "passed", duration: 500 }
];

const passedResult = testResults6.reduce((totalAmount, elements) => {
    if (elements.status === 'passed') {
        return totalAmount + elements.duration
    }
    return totalAmount
}, 0)
//console.log(passedResult)

const summary = testResults6.reduce((result, test) => {
    if (test.status === 'passed') {
        result.passed += 1;
    } else {
        result.failed += 1;

    }
    return result
}

    , {
        passed: 0,
        failed: 0
    });

const user = {
    name: "Erika",
    role: "QA Engineer",
    experience: 5
};

//const {name, role, experience}= user;

const test1 = {
    name: "Login",
    duration: 350
};
const { name: testName } = test1;

const test = {
    name1: "Login",
    status: "failed"
};
const { name1: testName1, testDuration = 0 } = test;