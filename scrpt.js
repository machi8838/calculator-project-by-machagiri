let screen=document.getElementById('screen')
function appendValue(value){
    screen.value+=value
}
function clearScreen(){
    screen.value=''
}
function clearLast(){
    let arr=screen.value.split('')
    arr.pop()
    screen.value=arr.join('')
}
function calculate(){
    screen.value=eval(screen.value)
}