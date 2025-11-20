class Website {
    constructor(name, rollno) {
        this.name = name
        this.rollno = rollno
    }

login() {
    console.log(`${this.name} has logined`)
}

logout() {
    console.log(`${this.name} has logout`)
}


}


var habiba = new Website("Habiba", 4)

habiba.login()
habiba.logout()



