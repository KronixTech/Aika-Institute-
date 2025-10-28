import React from "react";
import Header from '../Components/Header.jsx';
import './About.css'
import Footer from "../Components/Footer.jsx";

function About(){

return(
    <>
     <Header />
   
     <div className="About">
<div className="logolayer">
    <img
    src="Company.png"
    alt="logo"
    className="logo1"
    />
</div>
    

    <div className="Para">
<p className="point1"> 
    At Aika, we believe in the power of practical knowledge and hands-on experience. Founded with a vision to cultivate 
    skilled professionals and successful entrepreneurs, we specialize in comprehensive training across various sectors, 
    including cosmetic formulation, nutraceuticals, herbal wellness, and international trade.
</p>

 <p className="point1">
    Our Mission: To empower our students with the expertise, confidence, 
    and practical skills necessary to innovate, create, and excel in their chosen fields. 
    We are committed to fostering a learning environment that encourages creativity, scientific 
    understanding, and entrepreneurial spirit.
</p>

<p className="point1">
    Our Approach: We pride ourselves on offering industry-relevant curricula delivered by experienced professionals. 
    Our courses are designed with a strong emphasis on practical application, ensuring that our students not only understand the theoretical concepts but can also execute them flawlessly. 
    From state-of-the-art lab techniques for cosmetic formulation to strategic insights into global commodity trading, 
    we provide a holistic educational experience.

</p>

<p className="point1">
Why Choose Aika?


</p>

<p className="point1">
<li>
Expert Instructors: Learn from seasoned professionals with extensive industry experience.
</li>
</p>
<p className="point1">
    <li>
Hands-on Training: Our courses are heavily focused on practical sessions, allowing you to create and formulate products yourself.
    </li>
    
</p>

<p className="point1">
    <li>
        Industry-Relevant Curriculum: We continuously update our course content to reflect the latest trends and demands of the market.
    </li>
</p>

<p className="point1">
    <li>
        Entrepreneurial Focus: We equip you with the knowledge not just to make products, but to launch and grow your own successful brand .
    </li>
</p>

<p className="point1">
<li>
    Dual Locations: With training centers in both India and Sri Lanka, we cater to a diverse group of students, fostering a rich multicultural learning experience.
</li>
</p>

<p className="point1">
    <li>
Post-Course Support: We believe in your long-term success and offer guidance even after course completion.
    </li>

    </p>    

    <p className="Point2">
Join the Aika family and embark on a rewarding journey of learning, innovation, and achievement. 
Your success is our ultimate goal!
    </p>
    </div>

     </div>


  <Footer/>

    </>
);
}

export default About;