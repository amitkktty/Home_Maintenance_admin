// // MusicPlayer.js
// import React, { useState } from 'react';
// import MatraList from './MatraList';

// function MusicPlayer() {
//   const [musicLists, setMusicList] = useState([
//     {
//       id: 1,
//       image: 'url-to-image-1',
//       name: 'Song 1',
//       description: 'Description of Song 1',
//       detail: 'Details of Song 1',
//     },
//     {
//       id: 2,
//       image: 'url-to-image-2',
//       name: 'Song 2',
//       description: 'Description of Song 2',
//       detail: 'Details of Song 2',
//     },
//     // Add more music items as needed
//   ]);

//   const handleDelete = (musicId) => {
//     setMusicList((prevList) => prevList.filter((music) => music.id !== musicId));
//   };

//   const handleUpdate = (musicId) => {
//     // Implement update logic
//     // You can open a modal or navigate to an update page with the selected music details
//     console.log(`Update music with ID: ${musicId}`);
//   };

//   return (
//     <div>
//       <MatraList musicList={musicLists} onDelete={handleDelete} onUpdate={handleUpdate} />
//     </div>
//   );
// }

// export default MusicPlayer;
