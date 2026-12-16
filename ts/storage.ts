
export class StorageService{
    static save<T>(key:string,value:T):void{
        try{
            const serialized = JSON.stringify(value);
            localStorage.setItem(key, serialized);
        }catch{
            console.log("serialization could not happend");            
        }
    }

    static load<T>(key:string,fallback:T):T{
        try{
            const read = localStorage.getItem(key);
            if(read===null){
                return fallback;
            }else{
                const parsed:unknown = JSON.parse(read);
                return parsed as T
            }
        }catch{
            console.log("JSON failed or have no access to local storage"); 
            return fallback;
        }
    }

    static delete(key:string):void{
        try{
            localStorage.removeItem(key)
        }catch{
            console.log("could not remove item");
        }
    }
}

