import React from 'react';
import { SubHeading } from '../../components';
import { images } from "../../constants"; 
import './Header.css';

const Header = () => (
  <div className='app__header app__wrapper section__padding' id='home'>
    <div className="app__wrapper_info">
      <SubHeading title="Chase the new flavour" />
      <h1 className="app__header-h1">The Key To Fine Dining</h1>
      <p className="p__opensans" style={{ margin: "2rem 0" }} >
        Savor the true taste of Italy with every bite. From rich, creamy pastas to crispy, wood-fired pizzas, our dishes are crafted with passion and the finest local ingredients. Immerse yourself in an authentic Italian dining experience, where every meal is a celebration of flavor.
      </p>

      <button className="custom__button">Explore Menu</button>
    </div>

    <div className="app__wrapper_img">
      <img src={images.welcome} alt="Welcome" />
    </div>

    
  </div>
);

export default Header;
