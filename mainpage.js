const input = document.getElementById('input')
const output = document.getElementById('output')

const buttons = document.querySelectorAll('.item')

buttons.forEach(button =>{
    button.addEventListener('click',()=>{
        output.textContent = ''
        const value = button.textContent;

        if(value == 'C'){
            input.textContent = '';
            output.textContent = '';
        }
        else if(value == 'CE'){
            input.textContent = input.textContent.slice(0,-1);
        }
        else if(value === '='){
            try{
            let expression = input.textContent.replace('÷','/').replace('×','*');
            console.log(expression)
            output.textContent = eval(expression)
            input.textContent = output.textContent
            }
            catch{
                output.textContent = 'Error';
            }


        }
        else{
            input.textContent +=value;
        }
    })
})