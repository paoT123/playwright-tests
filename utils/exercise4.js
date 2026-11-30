const testResults = [
    { name: 'Login API', status: 'passed', duration: 1200 },
    { name: 'Search API', status: 'passed', duration: 3500 },
    { name: 'Payment API', status: 'failed', duration: 4200 },
    { name: 'Profile API', status: 'passed', duration: 2800 },
    { name: 'Logout API', status: 'passed', duration: 900 },
    { name: 'Orders API', status: 'passed', duration: 5000 }
];


function analyzeTestResults(testResults) {
    let totalTests = 0;
    let passedTests = 0;
    let failedTests = 0;
    let failedTestNames = [];

    for (const result of testResults) {
        if (result.status === 'passed') {
            passedTests += 1;
        } else {
            failedTests += 1;
            failedTestNames.push(result.name)
        }
        totalTests += 1;
    }
    return { totalTests, passedTests, failedTests, failedTestNames }

}

//console.log(analyzeTestResults(testResults))

function groupTestsByStatus(testResults) {
    return testResults.reduce((test, { status, name }) => {
        if (!(status in test)) {
            test[status] = [];
            test[status].push(name)
            return test
        } else {
            test[status].push(name)
            return test
        }

    }, {})
}

//console.log(groupTestsByStatus(testResults))
const errorCodes = [500, 404, 503, 404, 500, 401];

function findFirstRepeatedError(errorCodes) {
    let seen = [];

    for (const error of errorCodes) {
        if (!seen.includes(error)) {
            seen.push(error);
        } else {
            return error;
        }
    }

    return null;
}

//console.log(findFirstRepeatedError(errorCodes))

function getSlowSuccessfulTests(testResults) {
    return testResults.filter(test => test.status === 'passed' && test.duration > 2000)
        .sort((a, b) => b.duration - a.duration)
        .map(test => test.name)
}
//console.log(getSlowSuccessfulTests(testResults))

const users = [
    { name: 'Alice', active: true },
    { name: 'Bob', active: false },
    { name: 'Charlie', active: true },
    { name: 'Diana', active: false }
];

async function getActiveUsers(users) {
    return users.filter(user => user.active === true).map(user => user.name)

}

//console.log( getActiveUsers(users))

async function fetchUsers() {
    try {
        const response = await fetch('/api/users');
        const responseBody = await response.json();

        if (response.status === 200) {
            return responseBody.user
        }
    } catch {
        return 'Request failed'
    }

}