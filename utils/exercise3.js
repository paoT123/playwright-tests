// const tests = [
//   { name: "Login", status: "passed", duration: 120 },
//   { name: "Checkout", status: "failed", duration: 350 },
//   { name: "Search", status: "passed", duration: 180 },
//   { name: "Profile", status: "failed", duration: 420 }
// ];

// const hasFailedTest = tests => {
//   return tests.some(test => test.status==='failed')
// };

// const allTestsPassed = tests => {
//   return tests.every(test=> test.status==='passed')
// };

// const getFailedTestNames = tests => {
//   return tests.filter(test => test.status==='failed').map(test=>test.name);
// };

// const getFailedDuration = tests => {
//   const totalDuration = tests.reduce((sum, test) => {
//     if (test.status === 'failed') {
//       return sum + test.duration;
//     }

//     return sum;
//   }, 0);

//   const failedCount = tests.filter(test => test.status === 'failed').length;

//   return totalDuration / failedCount;
// };

// const tests2 = [
//   { name: "Login", status: "passed", duration: 120 },
//   { name: "Checkout", status: "failed", duration: 350 },
//   { name: "Search", status: "passed", duration: 180 },
//   { name: "Profile", status: "failed", duration: 420 },
//   { name: "Payments", status: "passed", duration: 200 }
// ];

// const failedTestNames = tests2.filter(test => test.status === 'failed').map(test => test.name);
// const hasSlowFailure = tests.some(
//   test => test.status === 'failed' && test.duration > 400
// );

// const testResults = [
//   { name: "Login", status: "passed", duration: 120 },
//   { name: "Checkout", status: "failed", duration: 350 },
//   { name: "Search", status: "passed", duration: 180 },
//   { name: "Profile", status: "failed", duration: 420 },
//   { name: "Payments", status: "passed", duration: 200 }
// ];

// const allFailed = testResults.filter(test => test.status==='failed');
// //checks all the tests that failed in the list
// const firstFailed = testResults.find(test => test.status==='failed').name;
// // it finds the first one that failed and stops there, map gives back the name
// const allTestPassed = testResults.every(test => test.status === 'passed');
// // is going to check that all the elements in the list passed
// const durationAllFailedTests = testResults.reduce((amount, durationTest)=>{
//     if(durationTest.status === 'failed'){
//         return amount + durationTest.duration
//     }else{
//         return amount
//     }

// },0)
// console.log(durationAllFailedTests);


// const tests3 = [
//   { name: "Login", status: "passed", duration: 120 },
//   { name: "Checkout", status: "failed", duration: 350 },
//   { name: "Search", status: "passed", duration: 180 },
//   { name: "Profile", status: "failed", duration: 420 },
//   { name: "Payments", status: "passed", duration: 200 }
// ];

// const analyzeTests = tests3 => {
//    const failedCount = tests3.filter(test => test.status ==='failed').length;
//    const failedTestNames= tests3.filter(test=>test.status==='failed').map(test=>test.name);
//    const hasFailedTest= tests3.some(test=>test.status==='failed');
//    const allTestsPassed = tests3.every(test=> test.status==='passed');
//    const failedDuration = tests3.reduce((amount,testDuration)=>{
//     if(testDuration.status === 'failed'){
//         return amount + testDuration.duration
//     }else{
//         return amount
//     }
//    },0)
//    return{
//     failedCount: failedCount,
//     failedTestNames: failedTestNames,
//     hasFailedTest: hasFailedTest,
//     allTestsPassed: allTestsPassed,
//     failedDuration: failedDuration,

//    }
// };

// const getFailedTestNames1 = tests => {
//     return  tests.filter(test => test.status==='failed').map(test => test.name)
// };

// function getFailedTestNames2(tests){
//     return tests.filter(test => test.status==='failed').map(test => test.name)
// }

// function analyzeTests1(tests) {
//   const failedNames =tests.filter(test=> test.status==='failed').map(test=> test.name);
//   const hasFailedTest = tests.some(test =>test.status === 'failed');
//   const failedDuration = tests.reduce((amount, durationTotal)=>{
//     if (durationTotal.status==='failed'){
//         return amount + durationTotal.duration
//     }else{
//         return amount
//     }
//   },0)
//  const browsers = tests
//   .map(({ browser }) => browser ?? "Unknown");

//   return {
//     failedNames,
//     hasFailedTest,
//     failedDuration,
//     browsers
//   };
//   }

//   function getFailedTestNames(tests){
//     return tests.filter(({status})=> status==='failed').map(({name})=> name)
//   }

//   //arrow function
//   const getFailedTestNames = (tests) => {
//   return tests
//     .filter(({ status }) => status === 'failed')
//     .map(({ name }) => name);
// };

// const analyzeTests = (tests) => {
//   const failedNames = tests.filter(({status})=> status==='failed').map(({name})=> name);
//   const hasFailedTest= tests.some(({status})=> status==='failed');
//   const failedDuration = tests.reduce((amount , {status,duration})=>{
//     if (status ==='failed'){
//         return amount + duration
//     }else{
//         return amount
//     }
//   },0)
//   return {
//     failedNames,
//     hasFailedTest,
//     failedDuration
//   }
// };


// const checkUser = async () => {
//     try{

//     const response = await fetch("/user");
//     const data = await response.json();

//    if(data.active=== false){
//     return 'User inactive'
//    }else{
//     return 'User active'
//    }
//     }catch(error){
//         return 'Request failed'

//     }

// }

// const slowFailingTests = (tests)=> tests.filter(({status, duration})=> status==='failed'&& duration >300)
// .map(({name})=> name)

// function firstFailed (){
//     tests.find(({status,})=> status==='failed')?.name ?? 'No names'
// }

// function finalDuration(){
//     return tests.reduce((amount,{status, duration})=>{
//         if(status==='failed'){
//             return amount + duration
//         }else{
//             return amount
//         }
//     },0)
// }

// const activeAndOlderUsers = (users)=>{
//     return users.filter(({active, age})=> active === true && age >30).map(({name})=>name)
// }

// const oneFailed = (tests)=>{
//     return tests.some(({status})=> status === 'failed')
// }

// const failedTestDuration = (tests)=>{
//     return tests.find(({status})=> status==='failed')?.duration ?? 0;
// }

// const statisticsTests = (tests)=>{
//     const failedT = tests.filter(({status})=> status==='failed').length;
//     const passedT = tests.filter(({status})=> status==='passed').length;
//     const durationF = tests.reduce((amount,{duration,status})=>{
//         if(status==='failed'){
//             return amount + duration
//         }else{
//             return amount
//         }

//     },0)
//     return {
//         passed: passedT,
//         failed: failedT,
//         failedDuration: durationF
//     }
// }

// const accumulate = (tests)=>{
//         let failedTest = 0

//     for(const test of tests ){
//         if(test.status === 'failed'){
//             failedTest +=1

//         }
//     }
//     return failedTest
// }

// const noDuplicates = (browsers)=>{
//     let newBrowser = [];
//     for(const browser of browsers){
//         if( newBrowser.includes(browser)){

//         }else{
//             newBrowser.push(browser)
//         }
//     }
//     return newBrowser
// }

// const testNames = [
//   "Login Test",
//   "Checkout Test",
//   "Search Test",
//   "Login Test",
//   "Payment Test"
// ];

// const getLoginTests = (tests) => {
//   return tests.filter(name => name.includes("Login"));
// };

// const getPaymentTest= (testNames) =>{
//     return testNames.some(name => name.includes('payment'))
// }

// const getFailedPayments = (tests) => {
//   return tests.filter(({status, name})=> status==='failed'&& name.includes('Payment')).map(({name})=>name)
// };

// const getFailedTestsSorted = (tests) => {
//   return tests.filter(({status})=> status ==='failed').sort((a,b)=> a.duration - b.duraction);
// };

// const countByStatus = (tests) => {
//   return tests.reduce((amount, { status }) => {
//     if (status === 'passed') {
//       amount.passed += 1;
//     } else {
//       amount.failed += 1;
//     }

//     return amount;
//   }, { passed: 0, failed: 0 });
// };

// const countBrowsers = (tests) => {
//   return tests.reduce((amount, { browser }) => {

//     if (amount[browser] === undefined) {
//       amount[browser] = 1;
//     } else {
//       amount[browser] += 1;
//     }

//     return amount;
//   }, {});
// };

const countRoles = (users) => {

    return users.reduce((amountRole, { role }) => {
        if (amountRole[role] === undefined) {
            amountRole[role] = 1

        } else {
            amountRole[role] += 1
        }
        return amountRole
    }, {})
};

const testNames1 = [
    "Login with valid credentials",
    "Checkout with Visa",
    "Create new user",
    "Login with valid credentials",
    "Search product"
];
const hasDuplicates = (testNames1) => {
    let dupli = [];
    for (const name of testNames1) {
        if (dupli.includes(name)) {
            return true
        } else {
            dupli.push(name)
        }
    }
    return false //if finishes and didnt enter to the true condition
};

console.log(hasDuplicates(testNames1))

const hasDuplicateTest = (tests) => {

    let dupliTests = [];
    for (const test of tests) {
        if (dupliTests.includes(test.name)) {
            return true
        } else {
            dupliTests.push(test.name)
        }
    }
    return false

};

const hasDuplicateTest1 = (tests) => {

    let dupliTests = [];
    let duplicatedList = [];
    for (const test of tests) {
        if (dupliTests.includes(test.name)) {
            if (!duplicatedList.includes(test.name)) {
                duplicatedList.push(test.name)
            }

        } else {
            dupliTests.push(test.name)
        }
    }
    return duplicatedList.length;

};


const countTests = (tests) => {

    let count = {};

    for (const test of tests) {

        if (count[test.name] === undefined) {
            count[test.name] = 1;

        } else {
            count[test.name] += 1
        }

    }

    return count;
};


const countT = (tests) => {
    return tests.reduce((amount, test) => {
        if (amount[test.status] === undefined) {
            amount[test.status] = 1
        } else {
            amount[test.status] += 1
        }
        return amount
    }, {})
}

const countNames = (tests) => {
    return tests.reduce((amount, test) => {
        if (amount[test.name] === undefined) {
            amount[test.name] = 1
        } else {
            amount[test.name] += 1
        }
        return amount
    }, {})
}

const threeAcum = (tests) => {
    return tests.reduce((amount, test) => {
        if (amount[test.status] === undefined) {
            amount[test.status] = 1
            if (test.status === 'failed') {
                amount.failedDuration = test.duration
            }
        } else {
            amount[test.status] += 1;
            if (test.status === 'failed') {
                amount.failedDuration += test.duration
            }


        }
        return amount
    }, {

    })
}

const otherTest = (tests) => {
    return tests.reduce((amount, test) => {
        if (amount[test.status] === undefined) {
            amount[test.status] = 1
        } else {
            amount[test.status] += 1
        }

        if (test.status === 'failed') {
            amount.failedDuration = (amount.failedDuration || 0) + test.duration;
        }
        amount.totalDuration = (amount.totalDuration || 0) + test.duration
        return amount

    }, {})
}

const analyzeDuplicates = (tests) => {
    const seen = [];
    const duplicatedTests = [];
    const duplicatedFailedTests = [];
    let totalDuplicates = 0;

    for (const { name, status } of tests) {
        if (!seen.includes(name)) {
            seen.push(name);
        } else {
            if (!duplicatedTests.includes(name)) {
                duplicatedTests.push(name)
            }

            if (status === 'failed' && !duplicatedFailedTests.includes(name)) {
                duplicatedFailedTests.push(name)
            }
            totalDuplicates += 1
        }

    }

    return {
        duplicatedTests,
        duplicatedFailedTests,
        totalDuplicates
    };
};

const analyzeDuplicates1 = (tests) => {
    return tests.reduce((amount, { name, status }) => {
        if (!amount.seen.includes(name)) {
            amount.seen.push(name);
        } else {
            if (!amount.duplicatedTests.includes(name)) {
                amount.duplicatedTests.push(name)
            }

            if (status === 'failed' && !amount.duplicatedFailedTests.includes(name)) {
                amount.duplicatedFailedTests.push(name)
            }
            amount.totalDuplicates += 1
        }
        return amount

    }, {
        seen: [],
        duplicatedTests: [],
        duplicatedFailedTests: [],
        totalDuplicates: 0
    })
};

const analyzeTests = (tests) => {
    return tests.reduce((result, { status, duration, name }) => {
        if (status === 'passed') {
            result.passed += 1
        } else {
            result.failed += 1;
            result.failedDuration += duration;
            if (duration > 300) {
                result.slowFailedTests.push(name)
            }
        }



        return result;
    }, {
        passed: 0,
        failed: 0,
        failedDuration: 0,
        slowFailedTests: []
    });
};

const countRoles1 = (users) => {
    return users.reduce((amount, { role }) => {
        if (amount[role] === undefined) {
            amount[role] = 1;
        } else {
            amount[role] += 1
        }
        return amount
    }, {})
    // your code
};

const analyzeByBrowser = (tests) => {
    return tests.reduce((result, { browser, status }) => {

        if (result[browser] === undefined) {
            result[browser] = {
                total: 1,
                failed: 0
            };
        } else {
            result[browser].total += 1;
        }

        if (status === 'failed') {
            result[browser].failed += 1;
        }

        return result;

    }, {});
};


const analyzeByBrowser3 = (tests) => {
    return tests.reduce((result, { browser, status, duration }) => {

        if (result[browser] === undefined) {
            result[browser] = {
                total: 1,
                failed: 0,
                slow: 0
            };
        } else {
            result[browser].total += 1;
        }

        if (status === 'failed') {
            result[browser].failed += 1
        }
        if (duration > 300) {
            result[browser].slow += 1
        }
        // ¿Existe el browser?

        // ¿Es failed?

        // ¿Es slow?

        return result;

    }, {});
};


const getTestStats = (tests) => {
    return tests.reduce((result, { status, duration }) => {
        if (status === 'passed') {
            result[status].passed += 1;
        }
        if (status === 'failed') {
            result[status].failed += 1;
            result[duration].failedDuration += duration
        }
        result[status].total += 1
        return result
    }, {})
};


const countTestsByBrowser = (tests) => {
    return tests.reduce((result, { browser, status }) => {

        if (result[browser] === undefined) {
            result[browser] = {
                total: 1,
                failed: 0,
            };
        } else {
            result[browser].total += 1;
        }
        if (status === 'failed') {
            result[browser].failed += 1
        }


        return result;

    }, {});
};

const countTestsByBrowser2 = (tests) => {
    return tests.reduce((result, { browser, status, duration }) => {

        if (result[browser] === undefined) {
            result[browser] = {
                total: 1,
                failed: 0,
                slow: 0
            };
        } else {
            result[browser].total += 1;
        }
        if (status === 'failed') {
            result[browser].failed += 1
        }
        if (duration > 300) {
            result[browser].slow += 1;
        }


        return result;

    }, {});
};


const analyzeByBrowser4 = (tests) => {
    return tests.reduce((result, { browser, status, duration }) => {
        if (result[browser] === undefined) {
            result[browser] = {
                total: 0,
                failed: 0,
                slow: 0,
                passedSlow: 0
            }
        }
        result[browser].total += 1;

        if (status === 'failed') {
            result[browser].failed += 1;
        }

        if (duration > 300) {
            result[browser].slow += 1;
        }
        if (status === 'passed' && duration > 300) {
            result[browser].passedSlow += 1
        }


        return result;

    }, {});
};


const reduceP = (tests) => {
    return tests.reduce((result, { browser, status, duration }) => {
        if (result[browser] === undefined) {
            result[browser] = {
                total: 0,
                failed: 0,
                slow: 0
            }
        }
        result[browser].total += 1
        if (status === 'failed') {
            result[browser].failed += 1;
        }
        if (duration > 300) {
            result[browser].slow += 1
        }
        return result

    }, {})
}


const analyzeByBrowser5 = (tests) => {
    return tests.reduce((result, { browser, status, duration }) => {
        if (result[browser] === undefined) {
            result[browser] = {
                total: 0,
                failed: 0,
                slow: 0,
                passedSlow: 0
            }
        }
        result[browser].total += 1;

        if (status === 'failed') {
            result[browser].failed += 1;
        }

        if (duration > 300) {
            result[browser].slow += 1;
        }
        if (status === 'passed' && duration > 300) {
            result[browser].passedSlow += 1
        }



        return result;

    }, {});
};


async function getUserRole() {

    try {
        const response = await fetch('/users/10');
        const body = await response.json();

        if (response.status === 200) {
            return body.role;
        }
        if (response.status === 404) {
            return 'User not found';
        } else {
            return 'server error'
        }


    } catch (error) {
        return 'Request failed';
    }
}

async function getUserName() {

    try {
        const response = await fetch('/users/10');
        const body = await response.json();
        if (!body.name) {
            throw new Error('Something went wrong');
        }

        return body.name;

    } catch (error) {
        if (error.message === 'Something went wrong') {
            return error.message
        }
        return 'Request failed';
    }
}


const testNames = [
    'Login',
    'Checkout',
    'Login',
    'Search',
    'Checkout'
];

const getUniqueTests = (testNames) => {
    return uniqueTests = [... new set(testNames)];

};


const hasDuplicateTests = (testNames) => {
    return new Set(testNames).size !== testNames.length;
};
const getUniqueBrowsers = (tests) => {
    const browser = tests.map(({ browser }) => browser);
    return [...new Set(browser)];
};


const getDuplicateTests = (testNames) => {
    const seen = new Set();
    const duplicates = [];

    for (const name of testNames) {
        if (seen.has(name)) {
            duplicates.push(name)
        } else {
            seen.add(name)
        }
    }

    return duplicates;
};

const createTestMap = (tests) => {
    const newMap = new Map(tests.map(test => [test.id, test]));
    return newMap
};


const countTestsByStatus = (tests) => {
    const statusCount = new Map();

    for (const test of tests) {
        const status = test.status;

        if (statusCount.has(status)) {
            statusCount.set(
                status,
                statusCount.get(status) + 1
            );
        } else {
            statusCount.set(status, 1)
        }

    }

    return statusCount;
};

const newestStatus = (results) => {
    const newestResult = new Map();

    for (const result of results) {
        newestResult.set(result.name, result.status);
    }
    return newestResult
};

const countByStatus = (tests) => {
    const statuses = new Map();

    for (const test of tests) {
        if (statuses.get(test.status) === undefined) {
            statuses.set(test.status, 1)
        } else {
            statuses.set(test.status, statuses.get(test.status) + 1)
        }
    }
    return statuses
};

const countByBrowser = (tests) => {
    const countBrowsers = new Map();

    for (const test of tests) {
        if (countBrowsers.has(test.browser)) {
            countBrowsers.set(test.browser,
                countBrowsers.get(test.browser) + 1
            )
        } else {
            countBrowsers.set(test.browser, 1)
        }
    }
    return countBrowsers
};

const getLastUserResult = (results) => {
    const latestsResult = new Map();

    for (const result of results) {
        latestsResult.set(result.name, result)
    }
    return latestsResult
};

const getApiTests = (tests) => {
    return tests.filter(test => test.startsWith('API'));

};


const tests = [
    "API - Create User",
    "UI - Login",
    "API - Delete User",
    "UI - Checkout",
    "Database - Connection",
    "API - Get Users"
];

const getNonApiTests = (tests) => {
    return tests.filter(test => !test.startsWith('API'));
};

const getSpecTests = (tests) => {
    return tests.filter(test => test.endsWith('.spec.js'))
};

const hasTestFiles = (tests) => {
    return tests.some(test => test.endsWith('.test.js'))
};

const hasFailedTests = (results) => {
    if (results.some(result => result.endsWith('failed'))) {
        return true
    } else {
        return false
    }
};

const getFailedTests = (results) => {
    return results.filter(result => result.endsWith('failed'))
};

const cleanUsernames = (usernames) => {
    return usernames.map(username => username.trim())
}

const getTestNames = (text) => {
    return text.split(',')
};

const getWords = (text) => {
    return text.split(' ');
};

const getTestType = (testName) => {
    return testName.split('-').trim();
};

const parseTestInfo = (testInfo) => {
    return testInfo.split('-').map(test => test.trim());
};

const formatBrowsers = (browsers) => {
    return browsers.join(' | ')
};

const testName = "UI-Login-Valid";
const formatTestName = (testName) => {

};

const cleanTestName = (testName) => {
    return testName.trim().replaceAll('-', ' / ')
};

const normalizeStatus = (status) => {
    return status.replace('failed', 'FAILED')
};

const hasApiTest = (testName) => {
    return testName.includes('API');
};

const hasApiTests = (tests) => {
    return tests.some(test => test.includes('API'))
};

const hasUiTests = (testNames) => {
    return testNames.some(test => test.includes('UI'));
};

const justName = (tests) => {
    tests.filter(test => test.status === 'failed' && test.name.includes('API'))
        .map(test => test.name)
}

const hasDurationField = (responseBody) => {
    return responseBody.duration.includes()
};

const hasEmptyValue = (responseBody) => {
    const values = Object.values(responseBody)
    return values.some(value => value === '')
};

const getEmptyField = (responseBody) => {
    for (const [key, value] of Object.entries(responseBody)) {
        if (value === '') {
            return key
        }
    }
    return 'There is no empty value'
};

const falseValue = (responseBody) => {
    const fields = []
    for (const [key, value] of Object.entries(responseBody)) {
        if (value === false) {
            fields.push(key)
        }
    }
    return fields
}


function checkingType(responseBody) {
    if (typeof responseBody.name === 'string' && typeof responseBody.age === 'number' &&
        typeof responseBody.active === 'boolean') {
        return 'valid'
    } else {
        return 'invalid'
    }
}

const validateUser = (responseBody) => {
    if (!responseBody.name || !responseBody.role) {
        return 'invalid'
    } else {
        return 'valid'
    }
};

const validTest = (responseBody) => {
    !responseBody.name || !responseBody.role
        ? 'invalid' : 'valid'
}