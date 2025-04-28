import React, { useState, useCallback } from 'react';
import { supabase } from '../supabaseClient';
import { Session } from '@supabase/supabase-js';
import { Plant } from '../App'; // Importez l'interface Plant depuis App.tsx

interface AddPlantFormProps {
  session: Session;
  onPlantAdded: (newPlant: Plant) => Promise<void>; // Fonction pour ajouter une plante
}

const AddPlantForm: React.FC<AddPlantFormProps> = ({ session, onPlantAdded }) => {
  const [name, setName] = useState('');
  const [acquisitionDate, setAcquisitionDate] = useState('');
  const [plantingDate, setPlantingDate] = useState('');
  // const [photo, setPhoto] = useState<File | null>(null); // Pour la photo (ajouté plus tard)
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    if (!name || !acquisitionDate) {
      setError("Le nom et la date d'acquisition sont requis.");
      setLoading(false);
      return;
    }

    try {
      // TODO: Gérer l'upload de la photo ici et obtenir photo_url

      const { data, error: insertError } = await supabase
        .from('plants')
        .insert({
          user_id: session.user.id, // Associer la plante à l'utilisateur connecté
          name: name,
          acquisition_date: acquisitionDate,
          planting_date: plantingDate || null, // Permettre une date de plantation vide
          // photo_url: photo_url // Ajouter l'URL de la photo si uploadée
        })
        .select();

      if (insertError) {
        throw insertError;
      }

      if (data && data.length > 0) {
        const newPlant = data[0] as Plant;
        onPlantAdded(newPlant); // Appeler la fonction de rappel avec la nouvelle plante
      }

      setSuccess('Plante ajoutée avec succès !');
      // Vider le formulaire
      setName('');
      setAcquisitionDate('');
      setPlantingDate('');
      // setPhoto(null);

    } catch (err: any) {
      console.error("Erreur lors de l'ajout de la plante:", err);
      setError("Impossible d'ajouter la plante. Veuillez réessayer.");
    } finally {
      setLoading(false);
      // Cacher les messages après quelques secondes
      setTimeout(() => {
        setError(null);
        setSuccess(null);
      }, 5000);
    }
  };

  // TODO: Ajouter la fonction handlePhotoChange

  return (
    <div className="add-plant-form-container">
      <h3>Ajouter une nouvelle plante</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="plant-name">Nom de la plante *</label>
          <input
            type="text"
            id="plant-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            disabled={loading}
          />
        </div>
        <div className="form-group">
          <label htmlFor="acquisition-date">Date d'acquisition *</label>
          <input
            type="date"
            id="acquisition-date"
            value={acquisitionDate}
            onChange={(e) => setAcquisitionDate(e.target.value)}
            required
            disabled={loading}
          />
        </div>
        <div className="form-group">
          <label htmlFor="planting-date">Date de plantation (optionnel)</label>
          <input
            type="date"
            id="planting-date"
            value={plantingDate}
            onChange={(e) => setPlantingDate(e.target.value)}
            disabled={loading}
          />
        </div>
        {/* TODO: Ajouter le champ pour la photo */}
        {/* <div className="form-group">
          <label htmlFor="plant-photo">Photo (optionnel)</label>
          <input type="file" id="plant-photo" onChange={handlePhotoChange} accept="image/*" disabled={loading} />
        </div> */}

        {error && <p className="error-message">{error}</p>}
        {success && <p className="success-message">{success}</p>}

        <button type="submit" className="button primary" disabled={loading}>
          {loading ? 'Ajout en cours...' : 'Ajouter la plante'}
        </button>
      </form>
    </div>
  );
};

export default AddPlantForm;
