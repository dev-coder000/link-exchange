// $(document).ready(function() {
// fetch('https://localhost/shop_app/api/outbound-links-data') 
//         .then(response => response.json())
//         .then(responseData => {
//             data = responseData;
//             console.log(data);  
//         });
//     });

function sendStoreNameToExternalFile(fullStorename) {
    fetch('https://localhost/shop_app/api/outbound-links-data?store=' + fullStorename)
         .then(response => response.json())
         .then(responseData => {
            data = responseData;
            console.log(data)
         });
 }
 
  
