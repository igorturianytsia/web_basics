
function maxSubarray(nums) {
    if (nums.length === 0) return [];

    let maxSum = nums[0];
    let currentSum = nums[0];
    let start = 0;
    let end = 0;
    let tempStart = 0;

    for (let i = 1; i < nums.length; i++) {
        if (nums[i] > currentSum + nums[i]) {
            currentSum = nums[i];
            tempStart = i;
        } else {
            currentSum += nums[i];
        }

        if (currentSum > maxSum) {
            maxSum = currentSum;
            start = tempStart;
            end = i;
        }
    }

    return nums.slice(start, end + 1);
}

console.log(maxSubarray([-2, 1, -3, 4, -1, 2, 1, -5, 4])); 

function addStrings(num1, num2) {
    let i = num1.length - 1;
    let j = num2.length - 1;
    let carry = 0;
    const result = [];

    while (i >= 0 || j >= 0 || carry > 0) {
        const d1 = i >= 0 ? Number(num1[i]) : 0;
        const d2 = j >= 0 ? Number(num2[j]) : 0;

        const sum = d1 + d2 + carry;
        result.unshift(sum % 10); 
        carry = Math.floor(sum / 10);

        i--;
        j--;
    }

    return result.join('');
}

console.log(addStrings("1000000000", "1000000000")); 


function arrayDiff(arr1, arr2) {
    
    let result = arr1.slice();

    arr2.forEach(function(item) {
        
        let index = result.indexOf(item);
        
        if (index !== -1) {
            result.splice(index, 1);
        }
    });

    return result;
}


console.log(arrayDiff([1, 2, 2, 2, 3], [2, 2])); 