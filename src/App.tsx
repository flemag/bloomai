import { useState, useEffect, useCallback } from 'react'
import { Session } from '@supabase/supabase-js'
import { supabase } from './supabaseClient' // Importez le client Supabase
import PlantList from './components/PlantList' // Importez le composant PlantList
import AddPlantForm from './components/AddPlantForm' // Importez le composant AddPlantForm
import './App.css'
import './components/PlantList.css' // Importez les styles de PlantList
import './components/AddPlantForm.css' // Importez les styles de AddPlantForm

export interface Plant {
  id: string;
  name: string;
  acquisition_date: string;
  planting_date?: string | null;
  photo_url?: string | null;
  created_at: string;
}


function App() {
  const [session, setSession] = useState<Session | null>(null)
  const [plants, setPlants] = useState<Plant[]>([]); // État pour stocker la liste des plantes

  useEffect(() => {
    // Récupère la session initiale si elle existe
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
    })

    // Écoute les changements d'état d'authentification
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
    })

    // Nettoie l'écouteur lors du démontage du composant
    return () => subscription.unsubscribe()
  }, [])

  // Nouvel useEffect pour gérer la session après redirection OAuth
  useEffect(() => {
    const handleHashChange = async () => {
      // Nettoyer le hash de l'URL après avoir traité la session
      if (window.location.hash) {
        window.history.replaceState(null, '', window.location.pathname);
      }
    };

    // Écoute les changements dans le fragment d'URL (hash)
    window.addEventListener('hashchange', handleHashChange);

    // Appelle handleHashChange au chargement initial si un hash est présent
    if (window.location.hash) {
      handleHashChange();
    }


    // Nettoie l'écouteur lors du démontage du composant
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []); // S'exécute une seule fois au montage initial

  // useEffect pour récupérer les plantes au chargement initial et chaque fois que la session change
  useEffect(() => {
    const fetchPlants = async () => {
      if (session) {
        const { data, error } = await supabase
          .from('plants')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) {
          console.error("Erreur lors de la récupération des plantes:", error);
        } else {
          setPlants(data || []);
        }
      }
    };

    fetchPlants();
  }, [session]); // Dépend de la session pour refetcher les plantes lorsque l'utilisateur se connecte/déconnecte


  // Fonction de connexion avec Google
  async function signInWithGoogle() {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: window.location.origin, // Redirige vers l'URL actuelle après connexion
      },
    })
    if (error) console.error('Erreur de connexion Google:', error)
  }

  // Fonction de déconnexion
  async function signOut() {
    const { error } = await supabase.auth.signOut()
    if (error) console.error('Erreur de déconnexion:', error)
  }

   // Fonction pour ajouter une nouvelle plante à l'état local
  const handlePlantAdded = useCallback(
    async (newPlant: Plant) => {
      setPlants((prevPlants) => [newPlant, ...prevPlants]);
    },
    [],
  );


  return (
    <div className="container" style={{ padding: '50px 0 100px 0' }}>
      {!session ? (
        // Affiche le bouton de connexion si l'utilisateur n'est pas connecté
        <div className="auth-container">
          <h1>BloomAI</h1>
          <p>Connectez-vous pour gérer vos plantes</p>
          <button className="button block primary" onClick={signInWithGoogle} type="button">
            Se connecter avec Google
          </button>
        </div>
      ) : (
        // Affiche le portail si l'utilisateur est connecté
        <div>
          <h1>Bienvenue sur BloomAI !</h1>
          <p>Email: {session.user.email}</p>
          {/* Ici viendra le tableau de bord des plantes */}
          <AddPlantForm session={session} onPlantAdded={handlePlantAdded} /> {/* Ajoutez le formulaire */}
          {/* <PlantList session={session} plants={plants} /> */}
          <button className="button block" onClick={signOut}>
            Se déconnecter
          </button>
        </div>
      )}
    </div>
  )
}

export default App
