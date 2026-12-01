import React from 'react';

import MyPanel from '../../MyPanel';
import './index.scss';

const TALKS = [
  {
    year: '2026',
    title: 'Seeing Science as a Human–AI System',
    venues: [
      'WInE Lab @ CMU',
      'Laboratory for Innovation Science at Harvard (LISH) @ Harvard Business School',
      'Guest Lecture at Info and Data Visualization @ FSU, iSchool',
    ],
  },
  {
    year: '2026',
    title: 'Funding the Frontier: Visualizing the Broad Impact of Science and Science Funding',
    venues: ['NetSci 2026, Cambridge, MA, USA', 'IC2S2 2026, Burlington, VT, USA'],
  },
  {
    year: '2025',
    title: 'A Hybrid Human-AI Interface for Discovery',
    venues: ['Data | Art Symposium @ Harvard University, Boston, USA'],
  },
  {
    year: '2025',
    title: 'Human-AI Collaboration for Societal Decision-Making',
    venues: ['Social Computing Group @ Microsoft Research Asia (MSRA), Beijing, China'],
  },
  {
    year: '2024',
    title: 'InnovationInsights: A Visual Analytics Approach for Understanding the Dual Frontiers of Science and Technology',
    venues: ['University of Pennsylvania, Philadelphia, USA', 'IC2S2 (conference talk)'],
  },
  {
    year: '2024',
    title: 'Funding the Frontier: Visualizing the Broad Impact of Science Funding',
    venues: ['National Academy of Sciences, Washington, USA', 'ICSSI (conference talk)'],
  },
  {
    year: '2024',
    title: 'Visual Data Intelligence in the Era of Digital Humanities: Examples from Quantitative History and Aesthetic Appreciation',
    venues: ['Peking University, Beijing, China', 'PKU International Visualization Summer School 2024'],
  },
  {
    year: '2024',
    title: 'Data-Driven Human-Machine Intelligence for Human and Social Dynamics',
    venues: ['Northwestern University, Evanston, USA', 'The MU Collective Group'],
  },
];

const TalkSection: React.FC = () => {
  return (
    <div className='talk-div' id='talkPage' style={{width: '100%'}}>
      <MyPanel viewTitle="TALK" width={'100%'} height={'auto'} panelHeaderHeight={72}>
        <div className='talk-list'>
          {TALKS.map((talk, i) => (
            <div className='talk-row' key={talk.title}>
              <div className='talk-year'>{i === 0 || TALKS[i - 1].year !== talk.year ? talk.year : ''}</div>
              <div className='talk-body'>
                <div className='talk-title'>{talk.title}</div>
                {talk.venues.map((venue) => (
                  <div className='talk-venue' key={venue}>{venue}</div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </MyPanel>
    </div>
  );
};

export default TalkSection;
