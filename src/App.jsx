/* eslint-disable no-unused-vars -- delete this line when you start writing the code */
// Step 8: App - chooses which screen to show (Single Page Application, no router).
import styles from './App.module.css'
import { useState } from 'react'
import Navbar from './components/Navbar/Navbar'
import NewsList from './components/NewsList/NewsList'
import StoryDetails from './components/StoryDetails/StoryDetails'
import CreateStory from './components/CreateStory/CreateStory'

export default function App() {
  const [currentScreen, setCurrentScreen] = useState("home") //("home" / "details" / "create")
  const [selectedStory, setSelectedStory] = useState()

  function onSelectStory(story) {
    setSelectedStory(story)
    setCurrentScreen("details")

  }
  return (
    <>
      <Navbar onNavigate={setCurrentScreen} />
      {currentScreen == "home" &&
        (<NewsList onSelectStory={onSelectStory} />)}
      {currentScreen == "details" &&
        (<StoryDetails story={selectedStory} />)}

      {currentScreen == "create" &&
        (<CreateStory />)}
    </>

  )
}
