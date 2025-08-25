import React, { useRef } from 'react';
import { meal } from '../../constants';

import './Intro.css';

const Intro = () => {
  const vidRef = useRef();

  return (
    <div className='app__video'>
      <video
        src={meal}
        type="video/mp4"
        loop
        muted
        style={{width: '100%', height: '100%'}}
        ref={vidRef}
        autoPlay // This will autoplay the video when the page loads
        alt="Meal video"
      />
      <div className="app__video-overlay flex__center">
        {/* No play/pause button needed anymore */}
      </div>
    </div>
  );
};

export default Intro;

