import React from 'react';
import { images } from '../../constants';
import { SubHeading } from '../../components';

import './Chef.css';

const Chef = () => (
  <div className='app__wrapper app__bg section__padding'>
    <div className="app__wrapper_img app__wrapper_img-reverse">
      <img src={images.chef} alt="" />
      </div>
      <div className="app__wrapper_info">
        <SubHeading title="Chef's Word"/>
        <h1 className="headtext__cormorant">What We Believe In</h1>
        <div className="app__chef-content">
          <div className="app__chef-content_quote">
            <img src={images.quote} alt="" />
            <p className="p__opensans">Chef Kelvin Leo, our Executive Chef, has over 18 years of experience, training at Le Cordon Bleu and working in top kitchens worldwide. Known for his modern twist on classic Italian dishes, he focuses on using fresh, local ingredients. His signature dishes, like Herb-Crusted Rack of Lamb, reflect his passion for bold flavors and high-quality cooking. Chef Thompson brings creativity and excellence to every dish, making him the perfect leader for our kitchen.</p>
            </div></div>
            <div className="app__chef-sign">
            <p>Kevin Luo</p>
            <p className="p__opensans">Chef & Founder</p>
            <img src={images.sign} alt="" />
            </div>
        </div>
      
  </div>
);

export default Chef;
