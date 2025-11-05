

const login = (req,res) =>{
    const user = req.body;

    if(user.email === "" || user.pass===""){
        res.send("Invalid credentails")
    }

    res.send("Login SuccessFull!");

}

const register = async(req,res) =>{
    const user = req.body;
    if(user.email === "" || user.pass==="" || user.cpass===""){
        res.send("please fill all the required details")
    }
    res.send("register success!");
}


export {
    login,
    register
}