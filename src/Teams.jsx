import React, { useState } from 'react';
import './Teams.css';
import Footer from './Footer/footer.jsx';
import { ph } from './utils/placeholder';
import { commonGradients } from './utils/gradients';

// Team Member Card Component
const TeamMemberCard = ({ title, subtitle, image, gradient }) => {
  return (
    <div className="team-card" data-position={subtitle} tabIndex="0">
      <div className="team-card-image">
        <img src={image || '/img1.jpg'} alt={title} loading="lazy" onError={(e) => { e.currentTarget.src = '/img1.jpg'; }} />
      </div>
      <div className="team-card-content">
        <h3>{title}</h3>
        <p>{subtitle}</p>
      </div>
    </div>
  );
};

const Teams = () => {
  const [activeCategory, setActiveCategory] = useState('faculty');

  // Team data for different sections
  const teamData = {
    faculty: [
      { id: 1, name: 'Prof H.M. Suryawanshi', position: 'Director', image: '/director.jpg' },
      { id: 2, name: 'Dr. Archna Santosh Nanauty', position: 'Registrar', image: '/registrar.jpg' },
      { id: 3, name: 'Dr. YD Sharma', position: 'Dean Student Welfare', image: '/yd.webp' },
      { id: 4, name: 'Dr. Pardeep Singh', position: 'Associate Dean(SA & S)', image: '/pardeep.jpg' },
      { id: 5, name: 'Dr. Rajeev Kumar', position: 'FI', image: '/rajeev.png' },
      { id: 6, name: 'Dr. Zareena J.M.', position: 'Female FI', image: '/zareena.png' },
      { id: 7, name: 'Dr. Niharika Gupta', position: 'AFI-Nritya', image: '/niharika.png' },
      { id: 8, name: 'Dr. Ajay Kumar Mallick', position: 'AFI-Sangeet', image: '/ajay.jpg' },
      { id: 9, name: 'Dr. Swaraj Chowdhury', position: 'AFI-Abhinaya', image: '/swraj.jpg' },
      { id: 10, name: 'Dr. Meghna Sharma', position: 'AFI-Sahitya Kala', image: '/meghna.jpg' },
      { id: 11, name: 'Dr. Jeetendrasingh Maan', position: 'AFI-Nirvahana', image: '/maan.jpg' },
    ],
    coreTeam: [
      { id: 1, name: 'Mr.Divesh Rustagi', position: 'Organizing Secretary', image: '/Divesh.jpg' },
      { id: 2, name: 'Mr.Rajeev Singh Shekhawat', position: 'Organizing Secretary', image: '/rajeev1.jpg' },
      { id: 3, name: 'Ms.Shreya', position: 'Vice President : Performing clubs', image: '/shreya.jpg' },
      { id: 4, name: 'Ms.Shrishtee Khanna', position: 'Vice President : Non-Performing clubs', image: '/shrishtee.jpg' },
      { id: 5, name: 'Mr.Satyam Maurya', position: 'Finance Secretary', image: '/Satyam_Maurya.jpg' },
      { id: 6, name: 'Ms.Aanyaa Vashisht', position: 'Treasurer', image: '/anya.jpg' },
      { id: 7, name: 'Ms.Ondrilla Saha', position: 'Documentation Editor', image: '/oindrila.jpg' },
      { id: 8, name: 'Mr.Vinayak Chandel', position: 'Media Head', image: '/vinayak .jpg' },
      { id: 9, name: 'Mr.Abhinav Yadav', position: 'Stage Management Lead', image: '/abhinav.jpg' },
      { id: 10, name: 'Ms.Kashish', position: 'Stage Management Lead', image: '/kashish.jpg' },
      { id: 11, name: 'Ms.Aditi', position: 'Digital Media Specialist', image: '/aditi.jpg' },
      { id: 12, name: 'Mr.Ankit Kumar', position: 'Digital Media Specialist', image: '/ankit.jpg' },
      { id: 13, name: 'Mr.Adarsh Hanumant Dhapate', position: 'Creative Head', image: '/adarsh.png' },
    ],
   /* coCoordinators: [
      { id: 1, name: 'Siddharth Jain', position: 'Event Manager', image: '/img1.jpg' },
      { id: 2, name: 'Pooja Nair', position: 'Marketing Lead', image: '/img2.jpg' },
      { id: 3, name: 'Rahul Gupta', position: 'Logistics Head', image: '/img3.jpg' },
      { id: 4, name: 'Meera Shah', position: 'Sponsorship Lead', image: '/img4.jpg' },
      { id: 5, name: 'Akash Tiwari', position: 'Tech Support', image: '/img5.jpg' },
      { id: 6, name: 'Divya Kapoor', position: 'Content Head', image: '/img1.jpg' },
      { id: 7, name: 'Nikhil Pandey', position: 'Security Head', image: '/img2.jpg' },
      { id: 8, name: 'Sakshi Bhatt', position: 'Hospitality Lead', image: '/img3.jpg' },
      { id: 9, name: 'Harsh Agrawal', position: 'Registration Head', image: '/img4.jpg' },
    ],
    clubs: [
      {
        name: 'PIXONOIDS',
        members: [
          { image: ph('PIXONOIDS-RahulPrasad'), title: 'Rahul Prasad', subtitle: 'Secretary', handle: '', gradient: commonGradients.Clubs },
          { image: ph('PIXONOIDS-VaniChauhan'), title: 'Vani Chauhan', subtitle: 'Convenor', handle: '', gradient: commonGradients.Clubs }
        ]
      },
      {
        name: 'PUBLIC RELATIONS',
        members: [
          { image: ph('PR-AayushChaudhary'), title: 'Aayush Chaudhary', subtitle: 'Secretary', handle: '', gradient: commonGradients.Clubs },
          { image: ph('PR-SakshiGothwal'), title: 'Sakshi Gothwal', subtitle: 'Convenor', handle: '', gradient: commonGradients.Clubs },
          { image: ph('PR-AbhishekSinghBisht'), title: 'Abhishek Singh Bisht', subtitle: 'Convenor', handle: '', gradient: commonGradients.Clubs }
        ]
      },
      {
        name: 'DESIGN N DECO',
        members: [
          { image: ph('DND-KrishnaGoel'), title: 'Krishna Goel', subtitle: 'Secretary', handle: '', gradient: commonGradients.Clubs },
          { image: ph('DND-ShimphruiObedient'), title: 'Shimphrui Obedient', subtitle: 'Convenor', handle: '', gradient: commonGradients.Clubs }
        ]
      },
      {
        name: 'TEAM FINANCE',
        members: [
          { image: ph('Finance-SatyamMaurya'), title: 'Satyam Maurya', subtitle: 'Finance Secretary', handle: '', gradient: commonGradients.Clubs },
          { image: ph('Finance-AanyaaVashist'), title: 'Aanyaa Vashist', subtitle: 'Treasurer', handle: '', gradient: commonGradients.Clubs }
        ]
      },
      {
        name: 'RESURGENCE',
        members: [
          { image: ph('Resurgence-EkanshMahajan'), title: 'Ekansh Mahajan', subtitle: 'Secretary', handle: '', gradient: commonGradients.Clubs },
          { image: ph('Resurgence-HarshitParti'), title: 'Harshit Parti', subtitle: 'Convenor', handle: '', gradient: commonGradients.Clubs }
        ]
      },
      {
        name: 'ENGLISH CLUB',
        members: [
          { image: ph('English-AnshulSamyal'), title: 'Anshul Samyal', subtitle: 'Secretary', handle: '', gradient: commonGradients.Clubs },
          { image: ph('English-AnkurYadav'), title: 'Ankur Yadav', subtitle: 'Convenor', handle: '', gradient: commonGradients.Clubs },
          { image: ph('English-ShashwatTiwari'), title: 'Shashwat Tiwari', subtitle: 'Convenor', handle: '', gradient: commonGradients.Clubs }
        ]
      },
      {
        name: 'FINE ARTS',
        members: [
          { image: ph('FineArts-AnchitDixit'), title: 'Anchit Dixit', subtitle: 'Secretary', handle: '', gradient: commonGradients.Clubs },
          { image: ph('FineArts-AnupamAlok'), title: 'Anupam Alok', subtitle: 'Convenor', handle: '', gradient: commonGradients.Clubs },
          { image: ph('FineArts-Shryansh'), title: 'Shryansh', subtitle: 'Convenor', handle: '', gradient: commonGradients.Clubs }
        ]
      },
      {
        name: 'IN4MALS',
        members: [
          { image: ph('In4mals-SanjanaKumari'), title: 'Sanjana Kumari', subtitle: 'Secretary', handle: '', gradient: commonGradients.Clubs },
          { image: ph('In4mals-KartikVerma'), title: 'Kartik Verma', subtitle: 'Convenor', handle: '', gradient: commonGradients.Clubs },
          { image: ph('In4mals-AdityaKumar'), title: 'Aditya Kumar', subtitle: 'Convenor', handle: '', gradient: commonGradients.Clubs }
        ]
      },
      {
        name: 'APP TEAM',
        members: [
          { image: ph('App-SankalpGupta'), title: 'Sankalp Gupta', subtitle: 'Secretary', handle: '', gradient: commonGradients.Clubs },
          { image: ph('App-AryanRaghav'), title: 'Aryan Raghav', subtitle: 'Convenor', handle: '', gradient: commonGradients.Clubs }
        ]
      },
      {
        name: 'INS AND CONTROL',
        members: [
          { image: ph('INS-AkhileshKumarVerma'), title: 'Akhilesh Kumar Verma', subtitle: 'Secretary', handle: '', gradient: commonGradients.Clubs },
          { image: ph('INS-PratyushSrivastva'), title: 'Pratyush Srivastva', subtitle: 'Convenor', handle: '', gradient: commonGradients.Clubs },
          { image: ph('INS-AbhinavChahar'), title: 'Abhinav Chahar', subtitle: 'Convenor', handle: '', gradient: commonGradients.Clubs }
        ]
      },
      {
        name: 'TEAM TECHNICAL',
        members: [
          { image: ph('Tech-AjayBhairwa'), title: 'Ajay Bhairwa', subtitle: 'Secretary', handle: '', gradient: commonGradients.Clubs },
          { image: ph('Tech-AbhishekKumar'), title: 'Abhishek Kumar', subtitle: 'Convenor', handle: '', gradient: commonGradients.Clubs },
          { image: ph('Tech-RishavRaj'), title: 'Rishav Raj', subtitle: 'Convenor', handle: '', gradient: commonGradients.Clubs }
        ]
      },
      {
        name: 'NITH BHANGRA CREW',
        members: [
          { image: ph('Bhangra-Mehak'), title: 'Mehak', subtitle: 'Secretary', handle: '', gradient: commonGradients.Clubs },
          { image: ph('Bhangra-Pankaj'), title: 'Pankaj', subtitle: 'Convenor', handle: '', gradient: commonGradients.Clubs },
          { image: ph('Bhangra-Diya'), title: 'Diya', subtitle: 'Convenor', handle: '', gradient: commonGradients.Clubs }
        ]
      },
      {
        name: 'MUSIC CLUB',
        members: [
          { image: ph('Music-HempushpChauhan'), title: 'Hempushp Chauhan', subtitle: 'Secretary', handle: '', gradient: commonGradients.Clubs },
          { image: ph('Music-Saaya'), title: 'Saaya', subtitle: 'Convenor', handle: '', gradient: commonGradients.Clubs }
        ]
      },
      {
        name: 'RYTHMEECZ',
        members: [
          { image: ph('Rythmeecz-AdityaThakur'), title: 'Aditya Thakur', subtitle: 'Secretary', handle: '', gradient: commonGradients.Clubs },
          { image: ph('Rythmeecz-RishavKumar'), title: 'Rishav Kumar', subtitle: 'Convenor', handle: '', gradient: commonGradients.Clubs }
        ]
      },
      {
        name: 'PRAVAH',
        members: [
          { image: ph('Pravah-DakshitChoudhary'), title: 'Dakshit Choudhary', subtitle: 'Secretary', handle: '', gradient: commonGradients.Clubs },
          { image: ph('Pravah-SonalBhatt'), title: 'Sonal Bhatt', subtitle: 'Convenor', handle: '', gradient: commonGradients.Clubs },
          { image: ph('Pravah-ShraddhaSharma'), title: 'Shraddha Sharma', subtitle: 'Convenor', handle: '', gradient: commonGradients.Clubs }
        ]
      },
      {
        name: 'NATI',
        members: [
          { image: ph('Nati-ArnavChauhan'), title: 'Arnav Chauhan', subtitle: 'Secretary', handle: '', gradient: commonGradients.Clubs },
          { image: ph('Nati-DiyaThakur'), title: 'Diya Thakur', subtitle: 'Convenor', handle: '', gradient: commonGradients.Clubs }
        ]
      },
      {
        name: 'TEAM FASHION PARADE',
        members: [
          { image: ph('TFP-SaloniSharma'), title: 'Saloni Sharma', subtitle: 'Secretary', handle: '', gradient: commonGradients.Clubs },
          { image: ph('TFP-AbhishekKumar'), title: 'Abhishek Kumar', subtitle: 'Convenor', handle: '', gradient: commonGradients.Clubs },
          { image: ph('TFP-SahilRawat'), title: 'Sahil Rawat', subtitle: 'Convenor', handle: '', gradient: commonGradients.Clubs }
        ]
      },
      {
        name: 'DRAVIDA',
        members: [
          { image: ph('Dravida-ThaduriRaghava'), title: 'Thaduri Raghava', subtitle: 'Secretary', handle: '', gradient: commonGradients.Clubs },
          { image: ph('Dravida-VemulaLokendraVishwakarma'), title: 'Vemula Lokendra Vishwakarma', subtitle: 'Convenor', handle: '', gradient: commonGradients.Clubs }
        ]
      }
    ] */
  };

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
  };

  return (
    
    <div className="teams-container">
      <div className="teams-content">
        <h1 className="teams-title">Our Team</h1>
        <div className="teams-buttons">
          <button 
            className={activeCategory === 'faculty' ? 'active' : ''} 
            onClick={() => handleCategoryChange('faculty')}
            type="button"
          >
            Faculty
          </button>
          <button 
            className={activeCategory === 'coreTeam' ? 'active' : ''} 
            onClick={() => handleCategoryChange('coreTeam')}
            type="button"
          >
            Core Team
          </button>
          {/* <button 
            className={activeCategory === 'coCoordinators' ? 'active' : ''} 
            onClick={() => handleCategoryChange('coCoordinators')}
            type="button"
          >
            Co-coordinators
          </button>
          <button 
            className={activeCategory === 'clubs' ? 'active' : ''} 
            onClick={() => handleCategoryChange('clubs')}
            type="button"
          >
            Clubs 
          </button> */}
        </div>
        
        {/* Team Members Grid */}
        <div className={`team-members-grid ${activeCategory === 'clubs' ? 'clubs-grid' : ''}`}>
          {activeCategory === 'clubs' ? (
            teamData.clubs.map(club => (
              <div className="club-row" key={club.name}>
                <h3 className="club-row-title">{club.name}</h3>
                <div className="club-row-cards">
                  {club.members.map((member, index) => (
                    <TeamMemberCard 
                      key={index}
                      title={member.title}
                      subtitle={member.subtitle}
                      image={member.image}
                      gradient={member.gradient}
                    />
                  ))}
                </div>
              </div>
            ))
          ) : (
            teamData[activeCategory].map(member => (
              <TeamMemberCard 
                key={member.id}
                title={member.name}
                subtitle={member.position}
                image={member.image}
                gradient={commonGradients.Clubs}
              />
            ))
          )}
        </div>
      </div>
      <Footer/>
    </div>
   
  );
};

export default Teams;

