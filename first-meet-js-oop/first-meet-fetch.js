// const url = "https://jsonplaceholder.typicode.com/posts/1";

// async function getPost() {
//   try {
//     const response = await fetch(url);
//     const data = await response.json();
//     console.log(data);
//   } catch (error) {
//     console.error("Something went wrong:", error);
//   }
// }

// getPost();

// โหลดค่าจาก .env
import 'dotenv/config';

// ดึงค่ามาใช้งานผ่าน process.env
const apiKey = process.env.API_KEY;

const url = "https://api.api-ninjas.com/v1/animals?name=tiger"

async function getData(){
    try{
        const response = await fetch(url,{
            headers:{
                'Content-Type': 'application/json',
                'x-api-key': apiKey
            }
        }
        )
        const data = await response.json()
        console.log(data)
    }catch(error){
        console.error("Something went wrong:", error)
    }
}

getData()