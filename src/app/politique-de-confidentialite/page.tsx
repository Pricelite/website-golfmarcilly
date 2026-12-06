import { JsonLd } from "@/components/ui/json-ld";
import { SectionTitle } from "@/components/ui/section-title";
import { legalContent } from "@/data/legal";
import { siteConfig } from "@/data/site";
import { buildMetadata } from "@/lib/metadata";
import { buildBreadcrumbSchema } from "@/lib/schema";

export const metadata = buildMetadata({
  title: "Politique de confidentialité",
  description: "Politique de confidentialité du site du Golf de Marcilly.",
  path: "/politique-de-confidentialite",
  indexable: legalContent.reviewed,
});

export default function PrivacyPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Accueil", path: "/" },
          { name: "Politique de confidentialité", path: "/politique-de-confidentialite" },
        ])}
      />
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionTitle
          as="h1"
          eyebrow="Données personnelles"
          title="Politique de confidentialité"
        />
        <div className="prose-brand mt-8">
          <p>
            Cette page décrit les traitements de données réalisés directement
            par le présent site. Les services externes ouverts à partir d’un lien
            disposent de leurs propres politiques de confidentialité.
          </p>
          <h2>Responsable du traitement</h2>
          <p>{legalContent.dataController}</p>
          <h2>Informations transmises par les formulaires</h2>
          <p>
            Selon votre demande, les formulaires recueillent vos coordonnées,
            votre message et les informations utiles à son traitement : date,
            nombre de participants ou formule choisie. Pour l’école de golf,
            le prénom et l’âge de l’enfant sont également demandés.
          </p>
          <p>{legalContent.processingDetails}</p>
          <p>Le formulaire « Contacter l’administrateur » transmet le type de retour, le message, la page consultée sans ses paramètres et la date d’envoi à l’administrateur du site. L’e-mail est facultatif et sert uniquement à répondre. Ces informations permettent de traiter les remarques et de corriger les problèmes du site.</p>
          <p>Le concours de Noël 2026 recueille le nom, le prénom, le téléphone et l’adresse e-mail pour limiter les participations à une par adresse et par jour, attribuer les lots et contacter les gagnants. Un code unique et la date de retrait servent à vérifier qu’un lot n’est remis qu’une fois. Le choix du type de participant sert à adapter la participation des mineurs. Ces données ne sont pas utilisées pour la prospection commerciale.</p>
          <p>
            Les champs signalés comme obligatoires sont nécessaires pour traiter
            la demande. À défaut, le site ne pourra pas l’envoyer à l’équipe.
          </p>
          <h2>Destinataires</h2>
          <p>{legalContent.recipientsDetails}</p>
          <h2>Durée de conservation</h2>
          <p>{legalContent.retentionDetails}</p>
          <p>Les participations au concours de Noël 2026 sont conservées pendant la durée du jeu et du retrait des lots, valables jusqu’au 31 décembre 2027, puis supprimées après la clôture du suivi des lots.</p>
          <h2>Cookies et services externes</h2>
          <p>
            Vous pouvez accepter ou refuser la mesure d’audience depuis le bandeau
            affiché lors de votre première visite. Votre choix, y compris un refus,
            est conservé dans ce navigateur pendant six mois. Le lien « Gérer mes
            cookies » du pied de page permet de le modifier à tout moment. Les
            cookies de connexion à l’administration sont nécessaires à son usage.
          </p>
          <p>
            La mesure d’audience est facultative. Après votre accord, le site
            conserve dans votre navigateur un identifiant aléatoire de visiteur
            et de visite. Notre mesure interne enregistre uniquement le chemin
            des pages consultées, sans paramètres d’URL ni adresse IP. Une visite
            se termine après 30 minutes d’inactivité. Ces données internes sont
            conservées pendant 180 jours par défaut ; cette durée peut être
            configurée entre 30 et 730 jours.
          </p>
          <p>
            Après votre accord, PostHog reçoit des événements limités à certaines
            actions sur le site, comme l’ouverture d’une réservation ou l’envoi
            d’un formulaire. Les champs des formulaires ne lui sont pas transmis.
            PostHog peut recevoir des informations techniques liées à la connexion,
            notamment l’adresse IP. Nous désactivons l’enregistrement de session,
            le suivi automatique des clics et l’envoi des adresses complètes des
            pages dans les événements. Dans l’administration, un identifiant de
            compte et son rôle peuvent être associés aux événements si la mesure
            d’audience a été acceptée. Vous pouvez refuser ou modifier votre choix
            à tout moment depuis le pied de page.
          </p>
          <p>
            Les connexions à l’administration sont comptées séparément. Les
            cookies de session des personnes autorisées servent uniquement à
            maintenir leur accès à l’administration.
          </p>
          <p>{legalContent.thirdPartyDetails}</p>
          <p>
            Le module de réservation Zenchef est chargé uniquement lorsque vous
            cliquez sur « Réserver une table ». Il s’ouvre alors sur le site ;
            Zenchef applique ses propres règles de confidentialité et de cookies.
          </p>
          <p>
            Consultez la{" "}
            <a href="https://www.flyovergreen.com/pdfs/data_protection_policy_en.pdf" rel="noreferrer" target="_blank">
              politique de protection des données de FlyOverGreen
            </a>{" "}
            et la{" "}
            <a href="https://policies.google.com/privacy?hl=fr" rel="noreferrer" target="_blank">
              politique de confidentialité de Google et YouTube
            </a>.
          </p>
          <h2>Vos droits</h2>
          <p>{legalContent.rightsDetails}</p>
          <h2>Nous contacter au sujet de vos données</h2>
          <p>
            Pour toute question ou demande concernant vos données personnelles,
            écrivez à <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
          </p>
          <p>
            Si vous estimez, après nous avoir contactés, que vos droits ne sont
            pas respectés, vous pouvez adresser une réclamation à la{" "}
            <a href="https://www.cnil.fr/fr/plaintes" rel="noreferrer" target="_blank">
              Commission nationale de l’informatique et des libertés (CNIL)
            </a>.
          </p>
        </div>
      </section>
    </>
  );
}
