import { useState} from "react"
import {TextInput, View , Text,Button } from "react-native"
export default function HomeScreen() {
  const [URL,setURL]= useState("")

  // creating a post request here to send data from url ot backend
 const urlRecipe=async()=>{
  const userURL=`${URL}`; // save the user enter url here 
  
  try{
    const response=await fetch("https:/backend",{
      method:'POST',
      headers:{
        'Accept':'application/json',
        'Content-Type':'application/json'
      },
      body:JSON.stringify({
        url:userURL
      })
    })
    if(!response.ok){
      throw new Error(`HTTP error ${response.status}`);
    }
  }
  catch(error){
    console.log(' error during fecth request',error)
  }
 }

  return (
   <>
        <View>
          <Text> Add you address</Text>
          <TextInput
          value={URL}
onChangeText={(URL) => setURL(URL)}
          >
            <Button
            title=" get Ingident"
            onPress={urlRecipe}
            >
            </Button>
             </TextInput>
        </View> 
     </>   
  );
 }

