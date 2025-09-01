import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { BaseUrl } from '../BaseUrl';
import './MantraList.css';
import { ToastContainer, toast } from 'react-toastify';
// import Nav from '../assets/Nav';
// import { useNavigation } from '@react-navigation/native';

const MatraList = () => {
  // const navigation = useNavigation();
  const [mantras, setMantras] = useState([]);

  useEffect(() => {
    const fetchMantras = async () => {
      try {
        const response = await axios.get(`${BaseUrl}/getAllMantras`);

        if (response.data.data) {
          const formattedMantras = response.data.data.map((mantra) => ({
            ...mantra,
            audioUrl: getUrlFromPath(mantra.URL),
            artWorkUrl: getUrlFromPath(mantra.artWork),
          }));

          setMantras(formattedMantras);

          formattedMantras.forEach((mantra, index) => {
          });
        }
      } catch (error) {
        console.error('Error fetching mantras:', error);
      }
    };

    fetchMantras();
  }, []);
  const getUrlFromPath = (filePath) => {
    const baseUrl = BaseUrl;
    const relativePath = filePath.replace(/\\/g, '/');
    const encodedPath = encodeURIComponent(relativePath);
    return `${baseUrl}/${encodedPath}`;
  };

  const handleDelete = async (mantras_id) => {
  if (mantras_id === undefined) {
    console.warn('Invalid mantras_id. Cannot delete mantra.');
    return;
  }

  try {
    await axios.delete(`${BaseUrl}/deleteMantras/${mantras_id}`);
    const response = await axios.get(`${BaseUrl}/getAllMantras`);
    const formattedMantras = response.data.data.map((mantra) => ({
      ...mantra,
      audioUrl: getUrlFromPath(mantra.URL),
      artWorkUrl: getUrlFromPath(mantra.artWork),
    }));
    setMantras(formattedMantras);
  } catch (error) {
    console.error('Error deleting mantra:', error);
  }
};


  const handleEdit = (mantras_id) => {
      if (mantras_id) {
        console.warn(mantras_id,'Invalid mantras_id. Cannot delete mantra.');
        window.location.href = `/updateMantra/${mantras_id}`;
        return;
      }
  };
  return (
    <div>
      <ToastContainer />
      {/* <Nav /> */}
    <h2>Mantra List</h2>
    <ul className="mantra-list">
    {mantras.map((mantra, index) => (
  <li key={index} className="mantra-item">
          <div>
            <img src={mantra.artWork} alt="Artwork" />
            <strong>{mantra.title}</strong>
            <p>{mantra.artist}</p>
            <p>{mantra.details}</p>
            <audio controls>
              <source src={mantra.URL} type="audio/mp3" />
              Your browser does not support the audio element.
            </audio>
          </div>
          <div className="buttons-container">
            <button onClick={() => handleEdit(mantra.mantras_id)}>Edit</button>
            <button onClick={() => handleDelete(mantra.mantras_id)}>Delete</button>
          </div>
        </li>
      ))}
    </ul>
  </div>
);
};

export default MatraList;
