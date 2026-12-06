"use client";

import { useRef, useState, type CSSProperties, type FormEvent } from "react";
import Link from "next/link";

import { christmasContestPrizes } from "@/data/christmas-contest";
import { useChristmasSeason } from "./christmas-decorations";
import decorationStyles from "./christmas-decorations.module.css";
import styles from "./christmas-contest.module.css";

type Result = { outcome: "won" | "lost" | "already_played" | "closed"; prize?: string | null; confirmationPending?: boolean };

const presents = [
  { delay: "2.8s", left: "16%", color: "#bc3151", ribbon: "#ffe3a3" },
  { delay: "5.1s", left: "33%", color: "#087c66", ribbon: "#ffdc8a" },
  { delay: "7.4s", left: "50%", color: "#435ba8", ribbon: "#fff0c1" },
  { delay: "9.7s", left: "67%", color: "#ba641f", ribbon: "#f9d887" },
  { delay: "12s", left: "84%", color: "#70509c", ribbon: "#ffe5a7" },
] as const;

export function ChristmasContest({ available }: { available: boolean }) {
  const active = useChristmasSeason();
  const dialog = useRef<HTMLDialogElement>(null);
  const attemptId = useRef<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<Result | null>(null);

  if (!active) return null;

  function openGift() {
    setError("");
    if (!attemptId.current) attemptId.current = crypto.randomUUID();
    dialog.current?.showModal();
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setError("");
    const form = event.currentTarget;
    const fields = new FormData(form);
    try {
      const response = await fetch("/api/christmas-contest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          attemptId: attemptId.current,
          firstName: fields.get("firstName"),
          lastName: fields.get("lastName"),
          phone: fields.get("phone"),
          email: fields.get("email"),
          participantKind: fields.get("participantKind"),
          rulesAccepted: fields.get("rulesAccepted") === "on",
        }),
      });
      const data = await response.json() as Result & { error?: string };
      if (data.outcome) {
        setResult(data);
      } else {
        setError(data.error || "Le jeu est momentanément indisponible. Réessayez plus tard.");
      }
    } catch {
      setError("Connexion interrompue. Réessayez : votre tentative ne sera pas comptée deux fois.");
    } finally {
      setBusy(false);
    }
  }

  return <>
    <div className={styles.presentLayer}>
      <div className={decorationStyles.sleigh} aria-hidden="true">
        <div className={decorationStyles.sleighBody} />
        <div className={decorationStyles.reindeerLegs} />
        <div className={decorationStyles.leadReindeerLegs} />
      </div>
      {presents.map((present, index) => <button
        key={index}
        type="button"
        className={styles.present}
        style={{ "--present-left": present.left, "--present-delay": present.delay, "--gift-color": present.color, "--ribbon-color": present.ribbon } as CSSProperties}
        aria-label={`Ouvrir le cadeau ${index + 1} du concours de Noël`}
        onClick={openGift}
      ><span aria-hidden="true" className={styles.presentBox}><span className={styles.presentBow} /></span></button>)}
    </div>
    <dialog ref={dialog} className={styles.dialog} aria-labelledby="contest-title">
      <div className={styles.dialogBody}>
        <button type="button" className={styles.close} aria-label="Fermer le concours" onClick={() => dialog.current?.close()}>×</button>
        <p className={styles.eyebrow}>Concours de Noël · Golf de Marcilly</p>
        <h2 id="contest-title" className={styles.title}>Ouvrez votre cadeau</h2>
        {result ? <div className={styles.result} role="status" aria-live="polite">
          {result.outcome === "won" ? <>
            <p className={styles.resultTitle}>Gagné ! 🎉</p>
            <p>Vous remportez <strong>{result.prize}</strong>.</p>
            <p>Votre lot est à retirer à l’accueil du golf. Il est valable jusqu’au 31 décembre 2027.</p>
            <p>{result.confirmationPending ? "Votre gain est enregistré. L’équipe vous contactera pour confirmer votre lot." : "Votre bon cadeau avec un code unique vous est envoyé par courriel. Présentez-le à l’accueil."}</p>
          </> : result.outcome === "lost" ? <>
            <p className={styles.resultTitle}>Perdu cette fois</p>
            <p>Vous pourrez retenter votre chance demain avec la même adresse e-mail.</p>
          </> : result.outcome === "already_played" ? <>
            <p className={styles.resultTitle}>Déjà joué aujourd’hui</p>
            <p>Une participation par adresse e-mail et par jour est autorisée. Revenez demain !</p>
          </> : <p>Le concours est terminé. Merci d’avoir participé !</p>}
        </div> : <>
          <p className={styles.intro}>Renseignez vos coordonnées pour découvrir immédiatement si vous avez gagné. Une participation par adresse e-mail et par jour, du 1er au 31 décembre 2026.</p>
          {available ? <form onSubmit={submit} className={styles.form}>
            <div className={styles.twoColumns}>
              <label>Prénom <input name="firstName" autoComplete="given-name" maxLength={120} required /></label>
              <label>Nom <input name="lastName" autoComplete="family-name" maxLength={120} required /></label>
            </div>
            <div className={styles.twoColumns}>
              <label>Téléphone <input name="phone" type="tel" autoComplete="tel" minLength={6} maxLength={30} required /></label>
              <label>Adresse e-mail <input name="email" type="email" autoComplete="email" maxLength={160} required /></label>
            </div>
            <label>Qui participe ?
              <select name="participantKind" required defaultValue="">
                <option value="" disabled>Choisissez une réponse</option>
                <option value="adult">Je suis majeur(e)</option>
                <option value="teen">J’ai entre 15 et 17 ans et l’accord de mon représentant légal</option>
                <option value="guardian">Je suis le représentant légal d’un enfant de moins de 15 ans</option>
              </select>
            </label>
            <label className={styles.check}><input name="rulesAccepted" type="checkbox" required /><span>J’ai lu les règles du concours et l’information sur l’utilisation de mes données.</span></label>
            {error ? <p role="alert" className={styles.error}>{error}</p> : null}
            <button type="submit" disabled={busy} className={styles.submit}>{busy ? "Ouverture du cadeau…" : "Ouvrir mon cadeau"}</button>
          </form> : <p role="status" className={styles.previewNotice}>Le jeu est visible en aperçu, mais les participations ne sont pas ouvertes ici. Aucune coordonnée n’est demandée ni enregistrée.</p>}
          <details className={styles.rules}>
            <summary>Règles et lots du concours</summary>
            <p>Jeu gratuit du 1er au 31 décembre 2026, selon l’heure de Paris. Un résultat immédiat après chaque participation valide. Un seul essai par adresse e-mail et par jour. Les gains sont attribués selon des créneaux répartis sur le mois, dans la limite des lots disponibles.</p>
            <ul>{christmasContestPrizes.map(prize => <li key={prize.label}>{prize.count} × {prize.label.toLowerCase()}</li>)}</ul>
            <p>Les gagnants reçoivent un bon nominatif avec un code unique par e-mail. Chaque bon est utilisable une seule fois à l’accueil du golf et reste valable jusqu’au 31 décembre 2027. Pour un enfant de moins de 15 ans, le représentant légal remplit le formulaire.</p>
            <p>Vos coordonnées servent uniquement à gérer le concours et à remettre les lots. Elles ne sont pas utilisées pour la prospection commerciale. Pour exercer vos droits, consultez la <Link href="/politique-de-confidentialite">politique de confidentialité</Link>.</p>
          </details>
        </>}
      </div>
    </dialog>
  </>;
}
