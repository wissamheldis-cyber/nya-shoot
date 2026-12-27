import type { Metadata } from "next";
import { LegalShell } from "@/components/LegalShell";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Mentions légales du site commercial NYA SHOOT — Photographe & Vidéaste à Paris.",
};

export default function MentionsLegalesPage() {
  const { legal } = SITE_CONFIG;
  return (
    <LegalShell
      eyebrow="CADRE LÉGAL · LCEN"
      title="Mentions légales"
      updatedAt="Décembre 2026"
    >
      <section>
        <h2>1. Éditeur du site</h2>
        <p>
          Conformément à l&apos;article 6 de la loi n° 2004-575 du 21 juin 2004
          pour la confiance dans l&apos;économie numérique (LCEN), il est
          précisé aux utilisateurs du site l&apos;identité des différents
          intervenants :
        </p>
        <ul className="mt-3">
          <li>
            <strong>Nom commercial :</strong> {SITE_CONFIG.brandName}
          </li>
          <li>
            <strong>Responsable de publication :</strong> {legal.ownerFullName}
          </li>
          <li>
            <strong>Statut juridique :</strong> {legal.businessStatus}
          </li>
          <li>
            <strong>Numéro SIRET :</strong> {legal.siret}
          </li>
          <li>
            <strong>Adresse professionnelle :</strong> {legal.address}
          </li>
          <li>
            <strong>Adresse e-mail :</strong>{" "}
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="underline underline-offset-2 text-white"
            >
              {SITE_CONFIG.email}
            </a>
          </li>
          <li>
            <strong>Régime TVA :</strong> {legal.vatMention}
          </li>
        </ul>
      </section>

      <section>
        <h2>2. Hébergement</h2>
        <p>
          Le présent site est hébergé par <strong>{legal.hostName}</strong>,
          situé au {legal.hostAddress} — Site web :{" "}
          <a
            href={legal.hostWebsite}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 text-white"
          >
            {legal.hostWebsite}
          </a>
          .
        </p>
      </section>

      <section>
        <h2>3. Propriété intellectuelle & droits d&apos;auteur</h2>
        <p>
          L&apos;ensemble des photographies, vidéos, textes, éléments
          graphiques, logos (notamment le monogramme NYAS et la marque NYA
          SHOOT) et la structure générale du site sont la propriété exclusive de{" "}
          <strong>{SITE_CONFIG.brandName}</strong>, sauf mention contraire.
        </p>
        <p className="mt-2">
          Toute reproduction, représentation, modification, publication ou
          adaptation, totale ou partielle, sans autorisation écrite préalable
          constitue une contrefaçon sanctionnée par les articles L.335-2 et
          suivants du Code de la propriété intellectuelle.
        </p>
      </section>

      <section>
        <h2>4. Responsabilité</h2>
        <p>
          {SITE_CONFIG.brandName} s&apos;efforce de fournir des informations
          précises et à jour, mais ne saurait être tenue responsable des
          interruptions techniques temporaires ou des contenus présents sur les
          sites tiers accessibles via des liens externes (Instagram, WhatsApp).
        </p>
      </section>
    </LegalShell>
  );
}
