// Step 3: the Context of the news.
// TODO: import createContext from 'react' and export the context:
import { useContext, createContext } from "react"

const NewsContext = createContext(null)

function useNewsContext(){
return useContext(NewsContext)}

export {NewsContext, useNewsContext}