/* eslint-disable no-unused-vars -- delete this line when you start writing the code */
// Step 7: CreateStory - a form to add a story by hand.
import styles from './CreateStory.module.css'
import { useNewsContext } from '../../context/NewsContext.js'
import { useRef, useState } from 'react'

export default function CreateStory() {
  const [success, setSuccess] = useState(false)
  const { addStory } = useNewsContext()
  const titleRef = useRef(null)
  const authorRef = useRef(null)
  const descriptionRef = useRef(null)
  const contentRef = useRef(null)
  const imageRef = useRef(null)


  function handleSubmit(e) {
    e.preventDefault()
    const file = imageRef.current.files[0]
    const urlToImage = file ? URL.createObjectURL(file) : null

    const story = {
      title: titleRef.current.value,
      author: authorRef.current.value,
      description: descriptionRef.current.value,
      content: contentRef.current.value,
      urlToImage: urlToImage,
    }
    addStory(story)
    e.target.reset()
    setSuccess(true)
    titleRef.current.focus()
  }

  return (
    <form action="submit" onSubmit={handleSubmit}>
      <label htmlFor='Title'><input type="text" id="Title" name="Title" ref={titleRef} />Title</label>
      <label htmlFor='Author'><input type="text" id="Author" name="Author" ref={authorRef} />Author</label>
      <label htmlFor='Description'><input type="text" id="Description" name="Description" ref={descriptionRef} />Description</label>
      <label htmlFor='Content'><input type="text" id="Content" name="Content" ref={contentRef} />Content</label>
      <label htmlFor='Image'><input type="file" id="Image" name="Image" ref={imageRef} />Image</label>
      <button type='submit'>Sumbit</button>
      {success ? <p>{"Story created successfully!"}</p> : " "}
    </form>)


}
