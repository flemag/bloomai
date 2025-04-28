import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import { Session } from '@supabase/supabase-js';

// Définir le type pour une plante
interface Plant {
  id: string;
  name: string;
  acquisition_date: string;
  planting_date?: string | null;
  photo_url?: string | null;
  created_at: string;
}

interface PlantListProps {
  session: Session | null;
  plants: Plant[];
}

const PlantList: React.FC<PlantListProps> = ({ session, plants }) => {
  return (
    <div className="plant-list-container">
      <h2>Mes Plantes</h2>
      {plants.length === 0 ? (
        <p>Vous n'avez pas encore ajouté de plantes.</p>
      ) : (
        <div className="plant-grid">
          {plants.map((plant) => (
            <div key={plant.id} className="plant-card">
              {/* TODO: Afficher la photo si photo_url existe */}
              <h3>{plant.name}</h3>
              <p>Acquise le: {new Date(plant.acquisition_date).toLocaleDateString()}</p>
              {plant.planting_date && (
                <p>Plantée le: {new Date(plant.planting_date).toLocaleDateString()}</p>
              )}
              {/* TODO: Ajouter boutons Modifier/Supprimer/Analyser */}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PlantList;
