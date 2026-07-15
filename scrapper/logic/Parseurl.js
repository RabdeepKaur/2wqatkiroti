import {scrapeRecipe} from "recipe-scrapers";


const Parseurl=async()=>{
    try{
        const response= await fetch(userurl); // this fecth the url

        if(!response.ok){
throw new Error (`failed to fecth url ${userurl}`)
        }
        const content=await response.text(); // this fecth the html centent fromthe url , but it fecth the whole cotnent
        // so to parse the whole content we need
        const recipe=await scrapeRecipe(html,userurl)
        return recipe
    }catch(error){
        throw error
    }
}