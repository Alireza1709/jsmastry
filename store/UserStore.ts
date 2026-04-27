import { promises } from 'dns'
import {create} from 'zustand'

type User = {
    email: string
    first_name: string,
    last_name: string,
    avatar:string
}

type UserApiResponse = {
    data: User[]
    page: number
    per_page: number
    total: number
    total_pages: number
}

type userStore = {
    user : User[]
    getUser : ()=> Promise<void>
    createUser : ()=> Promise<void>
}


export const useCountSrore = create<userStore>((set)=> ({
    user : [],
    getUser : async ()=>{
        const response = await fetch('https://reqres.in/api/users')
        const data : UserApiResponse = response.json();
        set(()=> ({user : data.data}))
    },

    createUser : ()=>{

    }
}))