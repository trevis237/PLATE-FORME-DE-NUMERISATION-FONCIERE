const Utilisateur = require('../models/Utilisateur');

exports.ajouterUtilisateur = async (req, res) => {
    try {
        const {nom, prenom, email, numero_cni, telephone, adresse, ville, mot_de_passe, role, type_personnalite, nom_entreprise, numero_registre_commerce, secteur_activite} = req.body;

        // Vérifier si l'utilisateur existe déjà
        const utilisateurExistant = await Utilisateur.findOne({email});
        if(utilisateurExistant){
            return res.status(400).json({message: 'Un utilisateur avec cet email existe déjà.'});
        }

        const nouvelUtilisateur = new Utilisateur({
            nom, 
            prenom, 
            email, 
            numero_cni,
            telephone, 
            adresse, 
            ville, 
            mot_de_passe, 
            role, 
            type_personnalite, 
            nom_entreprise, 
            numero_registre_commerce, 
            secteur_activite
        });

        await nouvelUtilisateur.save();

        res.status(201).json({message: 'Utilisateur ajouté avec succès !', utilisateur: nouvelUtilisateur});

    }catch (error) {
        res.status(500).json({message: 'Erreur lors de l\'ajout de l\'utilisateur, erreur: ' + error.message});
    }
};
exports.getUtilisateurById = async (req, res) => {
    try {
        const { id } = req.params;
        const utilisateur = await Utilisateur.findById(id);
        if (!utilisateur) {
            return res.status(404).json({ message: 'Utilisateur non trouvé.' });
        }
        res.status(200).json({ utilisateur });
    } catch (error) {
        res.status(500).json({ message: 'Erreur lors de la recherche de l\'utilisateur, erreur: ' + error.message });
    }
};
exports.updateUtilisateur = async (req, res) => {
    try {
        const { id } = req.params;
        const { nom, prenom, email, numero_cni, telephone, adresse, ville, mot_de_passe, role, type_personnalite, nom_entreprise, numero_registre_commerce, secteur_activite } = req.body;
        const utilisateur = await Utilisateur.findById(id);
        if (!utilisateur) {
            return res.status(404).json({ message: 'Utilisateur non trouvé.' });
        }
        utilisateur.nom = nom;
        utilisateur.prenom = prenom;
        utilisateur.email = email;
        utilisateur.numero_cni = numero_cni;
        utilisateur.telephone = telephone;
        utilisateur.adresse = adresse;
        utilisateur.ville = ville;
        utilisateur.mot_de_passe = mot_de_passe;
        utilisateur.role = role;
        utilisateur.type_personnalite = type_personnalite;
        utilisateur.nom_entreprise = nom_entreprise;
        utilisateur.numero_registre_commerce = numero_registre_commerce;
        utilisateur.secteur_activite = secteur_activite;
        await utilisateur.save();
        res.status(200).json({ message: 'Utilisateur mis à jour avec succès', utilisateur });    
    } catch (error) {
        res.status(500).json({ message: 'Erreur lors de la mise à jour de l\'utilisateur, erreur: ' + error.message });    
    } 
};
exports.deleteUtilisateur = async (req, res) => {
    try {
        const { id } = req.params;    
        const utilisateur = await Utilisateur.findById(id);
        if (!utilisateur) {
            return res.status(404).json({ message: 'Utilisateur non rencontré.' });
        }
        await utilisateur.remove();
        res.status(200).json({ message: 'Utilisateur supprimé avec succès' });
    } catch (error) {
        res.status(500).json({ message: 'Erreur lors de la suppression de l\'utilisateur, erreur: ' + error.message });
    }
};
exports.listerUtilisateurs = async (req, res) => {
    try {
        const utilisateurs = await Utilisateur.find();
        res.status(200).json({ utilisateurs });
    } catch (error) {
        res.status(500).json({ message: 'Erreur lors de la recherche des utilisateurs, erreur: ' + error.message });
    }
};
exports.rechercherUtilisateurParEmail = async (req, res) => {
    try {
        const { email } = req.params;
        const utilisateur = await Utilisateur.findOne({ email });
        if (!utilisateur) {
            return res.status(404).json({ message: 'Utilisateur non rencontré.' });
        }
        res.status(200).json({ utilisateur });
    } catch (error) {
        res.status(500).json({ message: 'Erreur lors de la recherche de l\'utilisateur, erreur: ' + error.message });
    }
};
exports.authentifierUtilisateur = async (req, res) => {
    try {
        const { email, mot_de_passe } = req.body;
        const utilisateur = await Utilisateur.findOne({ email });
        if (!utilisateur) {
            return res.status(404).json({ message: 'Utilisateur non rencontré.' });
        }
        if (utilisateur.mot_de_passe !== mot_de_passe) {
            return res.status(401).json({ message: 'Mot de passe incorrect.' });
        }
        res.status(200).json({ message: 'Authentification reussie', utilisateur });
    } catch (error) {
        res.status(500).json({ message: 'Erreur lors de l\'authentification de l\'utilisateur, erreur: ' + error.message });
    }
       
};
exports.changerMotDePasse = async (req, res) => {
    try {
        const { id } = req.params;
        const { mot_de_passe } = req.body;
        const utilisateur = await Utilisateur.findById(id);
        if (!utilisateur) {
            return res.status(404).json({ message: 'Utilisateur non rencontré.' });
        }
        utilisateur.mot_de_passe = mot_de_passe;
        await utilisateur.save();
        res.status(200).json({ message: 'Mot de passe mis à jour avec succès', utilisateur });
    } catch (error) {
        res.status(500).json({ message: 'Erreur lors de la mise à jour du mot de passe de l\'utilisateur, erreur: ' + error.message });
    }
};
exports.getUtilisateurConnecte = async (req, res) => {
    try {
        const { id } = req.params;
        const utilisateur = await Utilisateur.findById(id);
        if (!utilisateur) {
            return res.status(404).json({ message: 'Utilisateur non rencontré.' });
        }
        res.status(200).json({ utilisateur });
    } catch (error) {
        res.status(500).json({ message: 'Erreur lors de la recherche de l\'utilisateur, erreur: ' + error.message });
    }
};