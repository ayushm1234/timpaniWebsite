import React from 'react';
import './home.css';
import backgroundVideo from '../assets/timpaniBackground.mp4';

export default function Home() {
  return (
    <div className="video-background">
      <video className="video" autoPlay muted loop playsInline>
        <source src={backgroundVideo} type="video/mp4" />
      </video>
    </div>
  );
}
