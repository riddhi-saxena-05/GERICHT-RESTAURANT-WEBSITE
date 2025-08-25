import React from 'react';
import {images, data} from '../../constants';
import { SubHeading, MenuItem } from '../../components';

import './SpecialMenu.css';

const SpecialMenu = () => (
  <div className='app__specialMenu flex__center section__padding' id='menu'>
    <div className="app__specialMenu-title">
      <SubHeading title="Menu that fits you palatte"/>     
      <h1 className="headtext__cormorant">Today's Special</h1>
       </div>

       <div className="app__specialMenu-menu">
         <div className="app__specialMenu-menu_pasta flex__center">
           <p className='app__specialMenu-menu_heading'>Pasta Fressca</p>
           <div className="app__specialMenu_menu-items">
             {data.pasta.map((pasta,index)=>(

               <MenuItem key={pasta.title + index} title={pasta.title} price={pasta.price} tags={pasta.tags} />
             ))}
             </div>
           </div>

           <div className="app__specialMenu-menu_img">
             <img src={images.menu} alt="" />
             </div>

             <div className="app__specialMenu-menu_pizza flex__center">
           <p className='app__specialMenu-menu_heading'>Pizza al taglio</p>
           <div className="app__specialMenu_menu-items">
             {data.pizza.map((pizza,index)=>(

               <MenuItem key={pizza.title + index} title={pizza.title} price={pizza.price} tags={pizza.tags}/>
             ))}
             </div>
           </div>
         </div>

         <div style={{marginTop:"15px"}}>
           <button className="custom__button">View More</button>
           </div>
  </div>
);

export default SpecialMenu;
