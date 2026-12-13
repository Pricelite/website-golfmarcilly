# Essai local de commande à table

Cette démonstration utilise trois tables et trois articles fictifs. Elle ne crée aucune vente, n'envoie aucun e-mail et ne communique pas avec NetGolf. Elle est accessible uniquement avec `next dev` ; les pages et les routes API répondent 404 en production.

## Démarrer

Depuis ce worktree, lancer le serveur sur le réseau local :

```powershell
node node_modules/next/dist/bin/next dev --webpack --hostname 0.0.0.0 --port 3100
```

Sur l'ordinateur, ouvrir `http://localhost:3100/restaurant/commande-test/equipe`. Pour scanner un QR code avec un téléphone, ouvrir **la même page** avec l'adresse IP locale de l'ordinateur, par exemple `http://192.168.1.10:3100/restaurant/commande-test/equipe`. L'ordinateur et le téléphone doivent être sur le même réseau. Le QR code prendra automatiquement cette adresse réseau.

## Essai à deux écrans

1. Sur l'ordinateur, afficher l'écran de l'équipe avec les QR codes.
2. Sur le téléphone, scanner le QR code d'une table fictive.
3. Ajouter un ou deux articles fictifs et envoyer la commande de test.
4. Vérifier que la bonne table et les bonnes quantités apparaissent sur l'écran de l'équipe.
5. Cliquer sur « Passer en préparation », puis sur « Marquer comme terminée » pour tester le suivi.

Les commandes sont gardées uniquement en mémoire pendant deux heures au maximum. Elles disparaissent au redémarrage du serveur. Aucun prix, paiement, produit réel ou renseignement client n'est utilisé.

La connexion avec NetGolf sera étudiée après la réponse de son support. Ne pas saisir ces commandes fictives dans NetGolf.
