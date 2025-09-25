import React, { useState, useEffect } from "react";
import timpaniImage from '../assets/timpani.png';
import "./timpani.css";
import dtimpani from './sounds/dtimpani.mp3';
import dsharptimpani from './sounds/dsharptimpani.mp3';
import etimpani from './sounds/etimpani.mp3';
import ftimpani from './sounds/ftimpani.mp3';
import fsharptimpani from './sounds/fsharptimpani.mp3';
import gtimpani from './sounds/gtimpani.mp3';
import gsharptimpani from './sounds/gsharptimpani.mp3';
import atimpani from './sounds/atimpani.mp3';
import asharptimpani from './sounds/asharptimpani.mp3';
import btimpani from './sounds/btimpani.mp3';
import ctimpani from './sounds/ctimpani.mp3';
import csharptimpani from './sounds/csharptimpani.mp3';
import highdtimpani from './sounds/highdtimpani.mp3';
import highdsharptimpani from './sounds/highdsharptimpani.mp3';
import highetimpani from './sounds/highetimpani.mp3';
import highftimpani from './sounds/highftimpani.mp3';
import highfsharptimpani from './sounds/highfsharptimpani.mp3';
import highgtimpani from './sounds/highgtimpani.mp3';
import highgsharptimpani from './sounds/highgsharptimpani.mp3';
import highatimpani from './sounds/highatimpani.mp3';

export default function Timpani() {
  const [noteIndex1, setNoteIndex1] = useState(0);
  const [noteIndex2, setNoteIndex2] = useState(0);
  const [noteIndex3, setNoteIndex3] = useState(0);
  const [noteIndex4, setNoteIndex4] = useState(0);

  const [showNote, setShowNote] = useState(true);
  const [showSettings, setShowSettings] = useState(false);

  const drumOptions = [
    ["D","D♯","E","F","F♯","G","G♯","A"],
    ["F","F♯","G","G♯","A","A♯","B","C"],
    ["A♯","B","C","C♯","highD","highD♯","highE","highF"],
    ["highD","highD♯","highE","highF","highF♯","highG","highG♯","highA"]
  ];

  const [keyboardKeys, setKeyboardKeys] = useState(["a","s","d","f"]);

  const allNotes = {
    "C": ctimpani, "C♯": csharptimpani, "D": dtimpani, "D♯": dsharptimpani,
    "E": etimpani, "F": ftimpani, "F♯": fsharptimpani, "G": gtimpani,
    "G♯": gsharptimpani, "A": atimpani, "A♯": asharptimpani, "B": btimpani,
    "highD": highdtimpani, "highD♯": highdsharptimpani, "highE": highetimpani,
    "highF": highftimpani, "highF♯": highfsharptimpani, "highG": highgtimpani,
    "highG♯": highgsharptimpani, "highA": highatimpani
  };

  const playSound = (note) => {
    const audio = new Audio(allNotes[note]);
    audio.play();
  };

  useEffect(() => {
    const handleKeyPress = (e) => {
      const index = keyboardKeys.indexOf(e.key.toLowerCase());
      if(index !== -1){
        switch(index){
          case 0: playSound(drumOptions[0][noteIndex1]); break;
          case 1: playSound(drumOptions[1][noteIndex2]); break;
          case 2: playSound(drumOptions[2][noteIndex3]); break;
          case 3: playSound(drumOptions[3][noteIndex4]); break;
        }
      }
    }
    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [keyboardKeys, noteIndex1, noteIndex2, noteIndex3, noteIndex4]);

  const renderDrum = (drumNum, noteIndex, setNoteIndex) => (
    <div className="drum">
      <button className="timpani-button" onClick={() => playSound(drumOptions[drumNum][noteIndex])}>
        <img className="timpani-button" src={timpaniImage} alt="Timpani" />
      </button>
      <div className="timpani-slider">
        <input
          type="range"
          step="1"
          min={0}
          max={drumOptions[drumNum].length - 1}
          value={noteIndex}
          onChange={(e) => setNoteIndex(Number(e.target.value))}
        />
      </div>
      <p style={{visibility: showNote ? "visible" : "hidden", minWidth:"30px"}}>
        {drumOptions[drumNum][noteIndex].startsWith("high") ? drumOptions[drumNum][noteIndex].substring(4) : drumOptions[drumNum][noteIndex]}
      </p>
    </div>
  );

  return (
    <div className="timpaniWrapper">
      <div className="timpaniInstructions">
        <h1>How to use</h1>
        <ul>
          <li>Click on the timpani image or press the assigned keyboard key to play the sound.</li>
          <li>Use the slider below each timpani to change its pitch.</li>
          <li>Click the settings button to customize keyboard keys for each timpani.</li>
          <li>Toggle "Show Notes" to display or hide the note names below each timpani.</li>
        </ul>
        <label className="switch">
          <input type="checkbox" checked={showNote} onChange={() => setShowNote(!showNote)}/>
          Show Notes
        </label>
      </div>

       <div>
        <button className="button-4" onClick={() => setShowSettings(true)}>Settings</button>

        {showSettings && (
          <div className="modal-overlay" onClick={() => setShowSettings(false)}>
            <div className="modal-content" onClick={(e)=> e.stopPropagation()}>
              <h2>Keyboard Settings</h2>
              {keyboardKeys.map((key, i) => (
                <div key={i} className="drum-settings">
                  <h3>Drum {i+1}</h3>
                  <label>
                    Keyboard Key 
                    <input
                      type="text"
                      maxLength={1}
                      className="key-input"
                      value={keyboardKeys[i]}
                      onChange={(e)=>{
                        const newKeys = [...keyboardKeys];
                        newKeys[i] = e.target.value.toLowerCase();
                        setKeyboardKeys(newKeys);
                      }}
                    />
                  </label>
                </div>
              ))}
              <button className="button-4" onClick={()=>setShowSettings(false)}>Close</button>
            </div>
          </div>
        )}
      </div>

      <div className="timpaniSetup">
        {renderDrum(0, noteIndex1, setNoteIndex1)}
        {renderDrum(1, noteIndex2, setNoteIndex2)}
        {renderDrum(2, noteIndex3, setNoteIndex3)}
        {renderDrum(3, noteIndex4, setNoteIndex4)}
      </div>

     
    </div>
  );
}
