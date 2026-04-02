//1. Linear Search [2453789]
//2. Find Max Number [2453789]
//3. Reverse Array [2453789]
//4. Count Occurrences [2453789]
//5. Simple Sort (Bubble Sort) [2453789]

//[2,5,7,8,1,0,4]
const listArr = [2, 5, 7, 8, 1, 0, 4, 7, 0, 1, 2, 5, 7, 8, 1, 0, 4];
//max=2, 5>2 max=5, 7>5 max=7, 8>7 max=8, 1<8 max=8, 0<8 max=8, 4<8 max=8
//cur > cur+1 swap

//1. Linear Search

function linearSearch(arr, target) {
  console.log({ arr, target });

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      console.log(`Element found at index: ${i}`);
      return i; // Return the index where the target is found
    }
  }
  console.log('Element not found in the array.');
  return -1; // Return -1 if the target is not found
}

linearSearch(listArr, 7);
linearSearch(listArr, 0);
const pos = linearSearch(listArr, 10);
console.log(pos);

//2. Find Max Number

function findMaxNum(arr) {
  let max = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }
  return max;
}

const max = findMaxNum(listArr);
console.log(max);

//3. Reverse Array

function reverseArray(arr) {
  return arr.reverse();
}

const reversedArr = reverseArray(listArr);
console.log(reversedArr);

//4. Count Occurrences

function countOccurrences(arr, target) {
  let count = 0;

  for (let num of arr) {
    if (num === target) {
      count++;
    }
  }

  return count;
}

const occurrences = countOccurrences(listArr, 7);
console.log(occurrences);

//Bubble Sort

//[2, 5, 7, 8, 1, 0, 4, 7, 0, 1, 2, 5, 7, 8, 1, 0, 4];

function bubbleSort(arr) {
  const n = arr.length;
  console.log(n);

  for (let i = 0; i < n; i++) {
    console.log('curr:', arr[i]);
    console.log('curr+1:', arr[i + 1]);
    for (let j = 0; j < n - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        //swap
        const temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
      }
    }
  }
  return arr;
}

const sortedArr = bubbleSort(listArr);
console.log(sortedArr);

//luhn algorithm

function luhnCheck(cardNumber) {
  console.log(cardNumber);
  const cardNumArr = cardNumber
    .toString() //convert to string so we can convert to arr
    .split('') // convert to arr
    .reverse() // reverse the arr
    .map((num) => parseInt(num));
  console.log(cardNumArr);

  //create check digit
  const checkDigit = cardNumArr.shift();
  console.log(checkDigit);
  console.log(cardNumArr);

  //double every second digit
  for (let i = 0; i < cardNumArr.length; i++) {
    if (i % 2 === 0) {
      cardNumArr[i] *= 2;
      if (cardNumArr[i] > 9) {
        cardNumArr[i] -= 9;
      }
    }
  }
  console.log(cardNumArr);

  //sum all digits
  const sum = cardNumArr.reduce((acc, num) => acc + num, 0) + checkDigit;
  console.log(sum);

  //check if sum is divisible by 10
  const isDivisibleBy10 = sum % 10 === 0;
  console.log(isDivisibleBy10);
  return isDivisibleBy10;
}

const isValid = luhnCheck(7992739871);
console.log(isValid);

const isValid2 = luhnCheck(79927398);
console.log(isValid2);

const isValid3 = luhnCheck(2404538969);
console.log(isValid3);

const cardForm = document.getElementById('card-form');
const cardInput = document.getElementById('card-number');
const resultBox = document.getElementById('result');

function sanitizeCardNumber(value) {
  return value.replace(/\D/g, '');
}

function formatCardNumber(value) {
  const digits = sanitizeCardNumber(value).slice(0, 19);
  return digits.replace(/(.{4})/g, '$1 ').trim();
}

function setResultState(message, state) {
  resultBox.textContent = message;
  resultBox.className = 'result show';
  resultBox.classList.add(state);
}

if (cardInput) {
  cardInput.addEventListener('input', (event) => {
    event.target.value = formatCardNumber(event.target.value);
  });
}

if (cardForm) {
  cardForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const digits = sanitizeCardNumber(cardInput.value);

    if (!digits) {
      setResultState('Please enter a card number.', 'invalid');
      return;
    }

    if (digits.length < 12 || digits.length > 19) {
      setResultState(
        'Card number length must be between 12 and 19 digits.',
        'invalid',
      );
      return;
    }

    const isValidCard = luhnCheck(digits);

    if (isValidCard) {
      setResultState('Valid card number.', 'valid');
    } else {
      setResultState('Invalid card number.', 'invalid');
    }
  });
}

/*
Set your Name:
git config --global user.name "Your Name"
Set your Email:
git config --global user.email "you@example.com"
Set Default Branch Name:
Newer versions of Git often use main as the default instead of master.
git config --global init.defaultBranch main 
*/
