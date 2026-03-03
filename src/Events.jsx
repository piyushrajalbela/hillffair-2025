import React, { useEffect, useRef } from 'react';
import './Events.css';
import Footer from './Footer/footer.jsx';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const EventsTimeline = () => {
  const timelineRef = useRef(null);
  const eventsRef = useRef([]);

  // Event data - keeping 10 events for a cleaner timeline
  const events = [
    { id: 1, title: "Opening ", date: "November 7", time: "11:00 AM - 11:05 AM", image: "/Introbg.webp" },
    { id: 2, title: "Lamp Lightning", date: "November 7", time: "11:05 AM - 11:15 AM", image: "/Introbg.webp" },
    { id: 3, title: "Director Speech", date: "November 7", time: "11:15 AM - 11:19 AM", image: "/Introbg.webp" },
    { id: 4, title: "Registrar Speech", date: "November 7", time: "11:19 AM - 11:24 AM", image: "/Introbg.webp" },
    { id: 5, title: "DSW Speech", date: "November 7", time: "11:24 AM - 11:27 AM", image: "/Introbg.webp" },
    { id: 6, title: "Rhythmeecz", date: "November 7", time: "11:27 AM - 11:37 AM", image: "/Introbg.webp" },
    { id: 7, title: "Music Club", date: "November 7", time: "11:37 AM - 11:47 AM", image: "/Introbg.webp" },
    { id: 8, title: "Bhangra Crew", date: "November 7", time: "11:47 AM - 11:57 AM", image: "/Introbg.webp" },
    { id: 9, title: "Pravah(Play)", date: "November 7", time: "11:57 AM - 12:42 PM", image: "/Introbg.webp" },
    { id: 10, title: "Vote Of Thanks", date: "November 7", time: "12:42 PM - 12:50 PM", image: "/Introbg.webp" },
    { id: 11, title: "Treasure Hunt", date: "November 7", time: "3:00 PM ", image: "/Introbg.webp" },
    { id: 12, title: "Resurgence", date: "November 7", time: "3:00 PM ", image: "/Introbg.webp" },
    { id: 13, title: "Rhythmeecz", date: "November 7", time: "4:30 PM - 4:45 PM", image: "/Introbg.webp" },
    { id: 14, title: "Dravida", date: "November 7", time: "4:45 PM - 5:00 PM", image: "/Introbg.webp" },
    { id: 15, title: "Literacy Mission", date: "November 7", time: "5:00 PM - 5:15 PM", image: "/Introbg.webp" },
    { id: 16, title: "Battle Of Bands", date: "November 7", time: "5:15 PM - 7:00 PM", image: "/Introbg.webp" },
    { id: 17, title: "Music Club", date: "November 7", time: "7:00 PM - 7:45 PM", image: "/Introbg.webp" },
    { id: 18, title: "Bhangra Crew", date: "November 7", time: "7:45 PM - 8:05 PM", image: "/Introbg.webp" },
    { id: 19, title: "Star Night", date: "November 7", time: "8:05 PM - 10:15 PM", image: "/Introbg.webp" },
    { id: 20, title: "Closing", date: "November 7", time: "10:15 PM - 10:30 PM", image: "/Introbg.webp" },
    { id: 21, title: "Rhythmeecz", date: "November 8", time: "5:00 PM - 5:15 PM", image: "/Introbg.webp" },
    { id: 22, title: "Bhangra Crew", date: "November 8", time: "5:15 PM - 5:30 PM", image: "/Introbg.webp" },
    { id: 23, title: "English Club Skit", date: "November 8", time: "5:30 PM - 5:45 PM", image: "/Introbg.webp" },
    { id: 24, title: "Fash P", date: "November 8", time: "5:45 PM - 6:00 PM", image: "/Introbg.webp" },
    { id: 25, title: "Dravida", date: "November 8", time: "6:00 PM - 6:15 PM", image: "/Introbg.webp" },
    { id: 26, title: "Music Club", date: "November 8", time: "6:15 PM - 7:00 PM", image: "/Introbg.webp" },
    { id: 27, title: "Pravah Dramatics", date: "November 8", time: "7:00 PM - 7:20 PM", image: "/Introbg.webp" },
    { id: 28, title: "Nati", date: "November 8", time: "7:20 PM - 7:40 PM", image: "/Introbg.webp" },
    { id: 29, title: "Karate", date: "November 8", time: "7:40 PM - 8:00 PM", image: "/Introbg.webp" },
    { id: 30, title: "Star Night", date: "November 8", time: "8:00 PM - 9:50 PM", image: "/Introbg.webp" },
    { id: 31, title: "Closing", date: "November 8", time: "9:50 PM - 10:00 PM", image: "/Introbg.webp" },
    { id: 32, title: "Fash P", date: "November 9", time: "5:00 PM - 5:15 PM", image: "/Introbg.webp" },
    { id: 33, title: "Nati", date: "November 9", time: "5:15 PM - 5:30 PM", image: "/Introbg.webp" },
    { id: 34, title: "Open Participation", date: "November 9", time: "5:30 PM - 6:30 PM", image: "/Introbg.webp" },
    { id: 35, title: "Star Night (DJ)", date: "November 9", time: "6:30 PM - 7:30 PM", image: "/Introbg.webp" },
    { id: 36, title: "Pravah", date: "November 9", time: "7:30 PM - 8:00 PM", image: "/Introbg.webp" },
    { id: 37, title: "Star Night (Singer)", date: "November 9", time: "8:00 PM - 10:00 PM", image: "/Introbg.webp" },
    { id: 38, title: "Closing Ceremony & Felicitation", date: "November 9", time: "10:00 PM - 10:30 PM", image: "/Introbg.webp" }
  ];

  useEffect(() => {
    // Set initial state for all cards - hidden
    gsap.set(eventsRef.current, { autoAlpha: 0, y: 50 });

    // No dynamic positioning needed - using pure CSS approach
    
    // Animate the timeline line
    gsap.fromTo(
      '.events-timeline::before',
      { height: 0 },
      {
        height: '100%',
        duration: 1.5,
        ease: 'power2.inOut',
        scrollTrigger: {
          trigger: '.events-timeline',
          start: 'top 80%',
          end: 'bottom 20%',
          scrub: 1
        }
      }
    );
    
    // Animation for each card
    eventsRef.current.forEach((event, index) => {
      // Different animations for left and right items
      const direction = index % 2 === 0 ? -20 : 20;
      
      // Create scroll trigger for each card
      ScrollTrigger.create({
        trigger: event,
        start: 'top 85%', // Start animation when card is 85% from the top of viewport
        onEnter: () => {
          // Animation that plays when the card enters the viewport
          gsap.to(event, {
            autoAlpha: 1,
            y: 0,
            x: 0,
            duration: 0.6,
            ease: 'power2.out',
            delay: index * 0.1 // Stagger effect
          });
        },
        once: false // Animation plays every time the card enters the viewport
      });
    });
    
    return () => {
      // Clean up all ScrollTrigger instances when component unmounts
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <section className="events-page">
      <div className="events-hero">
        <div className="events-title">
          <h1>EVENTS</h1>
        </div>
      </div>
      <div className="events-timeline" ref={timelineRef}>
        {events.map((event, index) => (
          <div
            key={event.id}
            className="timeline-item"
            ref={el => (eventsRef.current[index] = el)}
          >
            <div className="event-card">
              <div className="event-image">
                <img 
                  src={event.image} 
                  alt={event.title} 
                  onError={(e) => { e.target.src = '/against_2/events/placeholder.jpg' }}
                  loading="lazy"
                />
                <div className="event-category">{event.category}</div>
              </div>
              <div className="event-content">
                <h3 className="event-title">{event.title}</h3>
                <div className="event-details">
                  <p className="event-datetime">
                    <span className="event-date">{event.date}</span>
                    <span className="event-time">{event.time}</span>
                  </p>
                  <p className="event-venue">{event.venue}</p>
                </div>
                <p className="event-description">{event.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    <Footer/>
    </section>
  );
};

export default EventsTimeline;

