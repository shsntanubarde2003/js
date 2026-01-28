function get() {
    let a = 30
    
    return function laxi() {
        let b = 40
        console.log(a);
    }
}

let rr = get()

rr();
