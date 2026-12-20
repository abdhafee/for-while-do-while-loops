console.log("================= 09 FILE UPLOAD VALIDATION ====================");
console.log("");

let file_size = 5;

while(file_size <= 5) {

    if(file_size === 1){
        console.log("File Size Is: " + file_size + " MB");
        console.log("Your File Has Been Successfully Uploaded");
        break;

    }else if (file_size === 2){
        console.log("File Size Is: " + file_size + " MB");
        console.log("Your File Has Been Successfully Uploaded");
        break;

    }else if(file_size === 3){
        console.log("File Size Is: " + file_size + " MB");
        console.log("Your File Has Been Successfully Uploaded");
        break;

    }else if(file_size === 4){
        console.log("File Size Is: " + file_size + " MB");
        console.log("Your File Has Been Successfully Uploaded");
        break;
        
    }else if(file_size === 5){
        console.log("File Size Is: " + file_size + " MB");
        console.log("Your File Has Been Successfully Uploaded");
        break;
    }
}

if(file_size > 5){
    console.log("File Size Is: " + file_size + " MB");
    console.log("We are Rejected Your File, Maximum File Size Is 5 MB");
}