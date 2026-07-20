import './App.css';
import { useState } from 'react';
/*Import All the Images */
import img1 from './Images/img1.jpeg';
import img2 from './Images/img2.jpeg';
import img3 from './Images/img3.jpeg';
import img4 from './Images/img4.jpeg';
function App() {
  /*Image Array */
  const images =[img1,img2,img3,img4]
  /*Image Array finished */
  /*UseState to change the index  */
  const [currentIndex,setCurrentIndex] = useState(0);
  /*Instead of inline caluclating the index,we should call funciton */
  const nextImage = () =>{
    if(currentIndex < images.length - 1 ){
      setCurrentIndex(currentIndex + 1);
    }
  }
  const prevImage=()=>{
    if(currentIndex > 0){
      setCurrentIndex(currentIndex-1);
    }

  }
  return (
    <div className="App">
      <div className="Container" style={{border:"2px solid black"}}>
        <h3 style={{textAlign:"center"}}>Image Gallery</h3>
        <div style={{border:"2px solid black"}}>
          <img src={images[currentIndex]} alt="Gallery" width="300" height="200"/>
        </div>
      </div>
      <button onClick={prevImage}>Prev</button>
      <button onClick={nextImage}>Next</button>
    </div>
  );
}

export default App;
