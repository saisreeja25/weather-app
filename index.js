function getData(){
   let input = document.getElementById("input");
   showWeather(input.value)
    
}
async function showWeather(city){
    const URL = `https://open-weather13.p.rapidapi.com/city?city=${city}&lang=EN'`
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': '5f8be4bc6dmshfa18efd643a321ep138391jsn07e159437483',
		'x-rapidapi-host': 'open-weather13.p.rapidapi.com'
	}
};

try {
	const response = await fetch(URL, options);
    if(!response.ok){
        throw new Error("something wrong");
        
    }
	const result = await response.json();
    getWeather(result);
	console.log(result);
} catch (error) {
	console.log(error);
}
}
function getWeather(data) {
    let div=document.getElementById("main")
    div.innerHTML=data.main.temp;
    
}