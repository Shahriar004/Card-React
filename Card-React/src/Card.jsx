import Image from './assets/profile.jpg'

function Card() {
    return(
         <>
         <div className='card'>
            <img className='profile-image' src={Image} alt="Profile picture" />
            <h2 className="card-title">Atik Shahriar Suvo</h2>
            <p className='card-des'>I am currently doing MERN stack.</p>

         </div>
         </>
    );
}

export default Card;