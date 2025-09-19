import {PORT} from "./config"
import severInstance from "./server"
import "./utils/common/common-types"
severInstance.listen(PORT, ()=>{
    console.log(`Server is running at PORT : ${PORT}`);
    
});