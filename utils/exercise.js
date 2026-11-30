
const testResults = [
  { testName: 'Login - Valid Credentials', status: 'PASSED', durationMs: 1200 },
  { testName: 'Login - Invalid Password', status: 'PASSED', durationMs: 800 },
  { testName: 'Checkout - Credit Card', status: 'FAILED', durationMs: 3500 },
  { testName: 'Checkout - Paypal', status: 'PASSED', durationMs: 2100 },
  { testName: 'Search - Filter by Price', status: 'FAILED', durationMs: 1900 },
  { testName: 'Profile - Update Avatar', status: 'SKIPPED', durationMs: 0 }
];

function getFailedTestNames(results){
    return results.filter(item => item.status === 'FAILED').map(item => item.testName);
}

function getExecutionSummary(results){
    const totalTests = results.length;
    const passedCount = results.filter(item => item.status === 'PASSED').length;
    const failedCount = results.filter(item => item.status === 'FAILED').length;

    let totalDurationMs = 0
    for(item of results){
        totalDurationMs += item.durationMs
    }

    return{
        totalTests,
        passedCount,
        failedCount,
        totalDurationMs
    }
    
}

//console.log(getExecutionSummary(testResults));

async function getPendingOrders() {

  // 1. Usa fetch con await para obtener los datos
  const response = await fetch('https://jsonplaceholder.typicode.com/todos');
  // 2. Convierte la respuesta con await .json()
  const data = await response.json();
  return data.filter(item =>item.completed === false);
  // 3. Filtra los elementos donde completed === false
}

// Para ejecutar una función async en el archivo:
//getPendingOrders().then(orders => console.log(orders));

const rawPrices = ["$1,200.50", " $45.00 ", "$3.99", "$150.00"];

function cleanPrices(priceList) {
  return priceList.map(list =>{
    const cleanNumbers = list.replace(/[\$,]/g, '');
    return parseFloat(cleanNumbers);
  })
}

// Resultado esperado: [1200.5, 45, 3.99, 150]
//console.log(cleanPrices(rawPrices));

const products = [
  { name: 'Monitor 4K', price: 350 },
  { name: 'Silla Gamer', price: 220 },
  { name: 'Teclado Mecánico', price: 110 },
  { name: 'Escritorio Elevable', price: 500 }
];

function getMostExpensiveProduct(products) {
  // Pista:
  // 1. Crea una variable para guardar el producto más caro actual (empieza con products[0])
  let mostExpensive = products[0];
  for(const item of products){
    if (item.price > mostExpensive.price)
        mostExpensive =item
    
  }
  return mostExpensive
  // 2. Recorre con un 'for (const item of products)'
  // 3. Si item.price > mostExpensive.price, actualiza tu variable.
  // 4. Retorna la variable.
}
//console.log(getMostExpensiveProduct(products));

// Función que simula una API inestable (falla 2 veces y a la 3ra funciona)
let intentos = 0;
async function apiInestable() {
  intentos++;
  if (intentos < 3) {
    throw new Error(`Error en el intento ${intentos}`);
  }
  return "✅ ¡Conexión exitosa a la API!";
}

async function retryOperation(fn, maxRetries = 3) {
  for (let i = 1; i <= maxRetries; i++) {
    try {
      return await fn();
    } catch (error) {
      console.log(`Intento ${i} falló: ${error.message}`);
      if (i === maxRetries){
        throw error;

      }
    }
  }
}

// Para probarlo en tu terminal:
//retryOperation(apiInestable, 3).then(resultado => console.log(resultado));

const userList = [
  { id: 1, name: 'Ana', email: 'Ana.Gomez@TEST.COM', isActive: true },
  { id: 2, name: 'Carlos', email: 'CARLOS@test.com', isActive: false },
  { id: 3, name: 'Beatriz', email: 'BEA.QA@Test.Com', isActive: true }
];

function getActiveUserEmails(users) {
  const emails =  users.filter(user => user.isActive=== true ).map(user => user.email.toLowerCase());
  return emails;
}

// Resultado esperado: ['ana.gomez@test.com', 'bea.qa@test.com']
//console.log(getActiveUserEmails(userList))

const executionLogs = ['PASSED', 'FAILED', 'PASSED', 'SKIPPED', 'PASSED', 'FAILED'];

function countStatuses(statusList) {
  const summary = {};

  for (const status of statusList) {
    if(summary[status]){
        summary[status]++
    }else{
        summary[status]=1
    }
    // Si summary[status] existe -> sumale 1
    // Si no existe -> inicialízalo en 1
  }

  return summary;
}

//TAMBN SE PUEDE ASI AUNQ RECORRE LA LISTA POR CADA UNO Y SE NECESITA SABER DE ANTEMANO LOS NOMBRES
function countStatuses(statusList) {
  return {
    PASSED: statusList.filter(status => status === 'PASSED').length,
    FAILED: statusList.filter(status => status === 'FAILED').length,
    SKIPPED: statusList.filter(status => status === 'SKIPPED').length
  };
}

//console.log(countStatuses(['PASSED', 'FAILED', 'PASSED', 'SKIPPED', 'PASSED']));
// Imprime: { PASSED: 3, FAILED: 1, SKIPPED: 1 }

const bugList = [
  { id: 1, title: 'Login fails on Safari', severity: 'high' },
  { id: 2, title: 'Footer alignment issue', severity: 'low' },
  { id: 3, title: 'Payment timeout on checkout', severity: 'high' },
  { id: 4, title: 'Profile image slow to load', severity: 'medium' }
];

function groupBySeverity(bugs) {
  // Tu código aquí...
  const report = {};
  for (const bug of bugs){
    const category= bug.severity;
    const title = bug.title;
    if(!report[category]){
        report[category]= [title];
    
    }else{
        report[category].push(title);
    }
    

  }
  return report
};
console.log(groupBySeverity(bugList));
/*
Resultado esperado:
{
  high: ['Login fails on Safari', 'Payment timeout on checkout'],
  medium: ['Profile image slow to load'],
  low: ['Footer alignment issue']
}
*/