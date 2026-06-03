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