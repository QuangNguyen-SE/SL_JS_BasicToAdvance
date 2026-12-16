/*
ArrayMethod:
    forEach();
    every();
    some();
    find();
    filter()
    map()
    reduce()
*/

var clas = [
    {
        id: B1,
        student: 0
    },
    {
        id: B2,
        student: 10
    },
    {
        id: B3,
        student: 20
    },
    {
        id: B4,
        student: 30
    },
    {
        id: B5,
        student: 10
    }
];

// forEach trong array nhận 1 function(chứa value, index) 
clas.forEach(function(value, index){
    //..... block code
});

// every() là hàm kiểm tra tất cả các phần tử trong mảng có thỏa đk ko
// trả về true, false.

var clas1 = [
    {
        id: B4,
        student: 0
    },
    {
        id: B5,
        student: 0
    }
];
// kiểm tra xem tất cả các lớp có đang trống ko?
// kiểm tra TẤT CẢ phần tử có thỏa mãn đk ko?
// chỉ cần 1 phần tử có đk sai là nó sẽ dừng lại và trả về false
// nếu các phần tử đúng với đk nó sẽ trả về true.
clas.every(function(value, index){
    return value.student == 0; //false
})
clas1.every(function(value, index){
    return value.student == 0;
})
//--------------------------------------------------------//

// S-O-M-E
// Ngược lại với every()
// Kiểm tra có phần tử nào thỏa đk ko?
// Nếu có thì true nếu ko thì false
clas.some(function(value, index){
    return value.student > 0; //true
});
clas1.some(function(value, index){
    return value.student > 0; //false
})
//-------------------------------------------//

// FIND()
// Find tìm và trả về phần tử ĐẦU TIÊN thỏa mãn với điều kiện
clas.find(function(value){
    return value.id='B1'; 
});

clas.find(function(value){
    return value.student == 10;
    //có 2 lớp có student bằng 10 nhưng chỉ trả về 1 lớp
}); 

clas.find(function(value){
    return value.id = 'B6'; //undefined
});

//----------------------------------------//
// Filter()
// Giống find() nhưng sẽ trả về toàn bộ phàn tử thỏa đk
clas.filter(function(value){
    return value.student==10;
});

//-------------------------------------//
/*
    MAP(): là hàm copy cấu trúc mảng
    Gtri của mảng mởi phụ thuộc vào hàm function chúng ta return cgi
*/

let clasId = clas.map(function(value, index, originArray){
    return value.id; 
    //Return cái gì thì mảng mới lưu về cái đó.
});

// console.log(clasId);

let expandDetailClas = clas.map(function(value, index, originArray){
    //Ứng dụng trong REACT rất nhiều
    return {
        id: value.id,
        st: value.student,
        grade: 12, //expand thêm thông tin là lớp 12.
        originArray: originArray // có thể truyền đc cả mảng gốc
    }
})

// Hoặc là cách khác
let formatDetailClas = clas.map(function(value){
    return `Class ${value.id} has ${value.student}`;
})

console.log(formatDetailClas);
