import React from 'react';
import { images } from '../../constants';

import './AboutUs.css';

const AboutUs = () => (
  <div className='app__aboutus section__padding flex__center app__bg' id='about'>
    <div className="app__aboutus-overlay flex__center">
      <img src={images.G} alt="" /></div>

      <div className="app__aboutus-content flex__center">
        <div className="app__aboutus-content_about">
          <h1 className="headtext__cormorant">About Us
            </h1>
            <img src={images.spoon} alt="" className='spoon__img' />
            <p className="p__opensans">At Gericht, we bring the authentic taste of Italy to your table. Our menu features traditional Italian dishes made with the finest, locally sourced ingredients, and each meal is crafted with passion and care. From handcrafted pastas to delicious wood-fired pizzas, we aim to create a warm, welcoming atmosphere where every bite feels like a taste of home. Join us for a true Italian dining experience, right in the heart of Ghaziabad.</p>
            <button type='button' className="custom__button">Know More</button>
          </div>
          <div className="app__aboutus-content_knife">
            <img src={images.knife} alt="" />
            </div>
            <div className="app__aboutus-content_history">
          <h1 className="headtext__cormorant">Our History
            </h1>
            <img src={images.spoon} alt="" className='spoon__img' />
            <p className="p__opensans">Founded in 1998, Gericht was born from a love of traditional Italian cooking and a desire to share those flavors with our community. Over the years, we've stayed true to our roots, serving authentic Italian dishes made with the freshest ingredients. What started as a small, family-owned eatery has grown into a beloved local spot, known for its welcoming atmosphere and exceptional food.</p>
            <button type='button' className="custom__button">Know More</button>
          </div>
        </div>
  </div>
);

export default AboutUs;
