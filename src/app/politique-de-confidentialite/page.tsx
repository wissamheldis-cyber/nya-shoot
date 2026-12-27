import type { Metadata } from "next";
import { LegalShell } from "@/components/LegalShell";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Politique de confidentialité (RGPD)",
  description: "Politique de confidentialité et gestion des cookies du site NYA SHOOT.",
};

export default function PolitiqueConfidentialitePage() {
  return (
    <LegalShell
      eyebrow="PROTECTION DES DONNÉES · RGPD"
      title="Politique de confidentialité"
      updatedAt="Décembre 2026"
    >
      <section>
        <h2>1. Responsable du traitement</h2>
        <p>
          Les données éventuellement échangées dans le cadre d&apos;une prise de
          contact ou d&apos;une prestation photographique/vidéo sont traitées
          par <strong>{SITE_CONFIG.brandName}</strong> ({SITE_CONFIG.legal.ownerFullName}) — Contact :{" "}
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="underline underline-offset-2 text-white"
          >
            {SITE_CONFIG.email}
          </a>
          .
        </p>
      </section>

      <section>
        <h2>2. Données collectées sur le site</h2>
        <p>
          Ce site vitrine ne comporte aucune base de données utilisateur et ne
          collecte aucune donnée personnelle à votre insu. Lorsque vous cliquez
          sur les liens WhatsApp, Instagram ou e-mail, vous échangez directement
          avec {SITE_CONFIG.brandName} via ces messageries.
        </p>
        <p className="mt-2">
          Les informations transmises lors d&apos;une demande de devis (nom,
          coordonnées, date et nature du shooting) sont utilisées uniquement
          pour répondre à votre demande, établir le devis, exécuter la
          prestation et assurer la facturation.
        </p>
      </section>

      <section>
        <h2>3. Base légale & durée de conservation</h2>
        <ul>
          <li>
            <strong>Demandes de devis sans suite :</strong> conservées au
            maximum 3 ans après le dernier échange.
          </li>
          <li>
            <strong>Clients & facturation :</strong> conservés conformément aux
            obligations légales et comptables françaises (10 ans pour les pièces
            comptables).
          </li>
          <li>
            <strong>Droit à l&apos;image :</strong> toute publication de clichés
            identifiables repose sur l&apos;autorisation contractuelle convenue
            avec le client.
          </li>
        </ul>
      </section>

      <section>
        <h2>4. Cookies & traceurs (CNIL)</h2>
        <p>
          Par défaut, <strong>aucun cookie publicitaire ou traceur tiers</strong>{" "}
          n&apos;est déposé lors de votre navigation. Seule votre préférence de
          consentement est enregistrée localement dans votre navigateur
          (<code>localStorage</code>). Vous pouvez modifier votre choix à tout
          moment via le bouton « Gérer les cookies » situé en pied de page.
        </p>
      </section>

      <section>
        <h2>5. Vos droits (RGPD)</h2>
        <p>
          Conformément au Règlement Général sur la Protection des Données (UE
          2016/679) et à la loi Informatique et Libertés, vous disposez d&apos;un
          droit d&apos;accès, de rectification, d&apos;effacement, de limitation
          et d&apos;opposition concernant vos données. Pour l&apos;exercer,
          écrivez à{" "}
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="underline underline-offset-2 text-white"
          >
            {SITE_CONFIG.email}
          </a>
          . Vous disposez également du droit d&apos;introduire une réclamation
          auprès de la <strong>CNIL</strong> (www.cnil.fr).
        </p>
      </section>
    </LegalShell>
  );
}
