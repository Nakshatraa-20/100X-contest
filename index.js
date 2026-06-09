//Q1

arr=prompt("enter the array");

for (let i = 0; i < arr.length; i++) {
    let sum = 0;

    for (let j = 0; j < arr[i].length; j++) {
        sum += arr[i][j];
    }

    
}

console.log(sum);







//Q2
arr=prompt("enter the array")
lar=arr[0]
for(let i=0;i<arr.length;i++)
{
    if(arr[i]>lar)
    {
        lar=arr[i];
        secondlar=lar;
    }
}

console.log("second largest"+secondlar)

//SECTION 2
//Q1

arr=prompt("enter the array of objects")
for(let i=0;i<arr.length;i++)
{
    sum=arr[i].amount;
    for(let j=i+1;j<arr.length;j++)
    {
        if(arr[i].user==arr[j].user)
        {
             sum+=arr[j].amount;
        }

    }

}

console.log

//Q2

arr=prompt("enter the array")

obj={}
for(let i=0;i<arr.length;i++)
{
    arr[i].id=arr[i].name
}



//Q3
obj=prompt("enter the object");

 result = {};

for (let key in obj) {
  if (obj[key]) {
    result[key] = obj[key];
  }
}

console.log(result)























    







