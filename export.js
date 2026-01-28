function pluse(a,b){
    if (typeof(a)!== "number" ||(typeof(b)!=="number")){
        return "Invalid args"
    }
    return a+b;
}
module.exports = {pluse}