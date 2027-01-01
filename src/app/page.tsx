import Image from "next/image";
import Gallery, { type Photo } from "./gallery";
import air1 from "../../images/airforce/1.jpg";
import air2 from "../../images/airforce/2.jpg";
import air3 from "../../images/airforce/3.jpg";
import air4 from "../../images/airforce/4.jpg";
import air5 from "../../images/airforce/5.jpg";
import air6 from "../../images/airforce/6.jpg";
import samba1 from "../../images/samba/1.jpg";
import samba2 from "../../images/samba/2.jpg";
import samba3 from "../../images/samba/3.jpg";
import samba4 from "../../images/samba/4.jpg";
import samba5 from "../../images/samba/5.jpg";
import proof1 from "../../images/preuves/1.jpg";
import proof2 from "../../images/preuves/2.jpg";
import proof3 from "../../images/preuves/3.jpg";
import proof4 from "../../images/preuves/4.jpg";
import oplaLogo from "../../images/opla/logo.png";
import oplaProfile from "../../images/opla/profil.png";
import brand from "../../images/shop.t.airforce/logo.jpg";

const profile = "https://www.opla.co/u/jeanne_barreau";
const apple = "https://apps.apple.com/fr/app/opla-co/id6757612150";
const android = "https://play.google.com/store/apps/details?id=co.opla.app&hl=fr";
const help = "https://www.opla.co/comment-acheter";
const socials = [
  { name: "TikTok", url: "https://www.tiktok.com/@shop.t.airforce?_r=1&_t=ZG-9CiejyI9Fkl" },
  { name: "Instagram", url: "https://www.instagram.com/shop.t.airforce?lqvp=MTNxYXVpenZiZnR4Zw==" },
];

const products = [
  {
    id: "air-force-1", name: "Nike Air Force 1", color: "Blanc", sizes: "38 à 45", price: 50,
    photos: [
      { image: air1, alt: "Air Force 1 blanche, vue de profil" },
      { image: air2, alt: "Air Force 1 dans leur boîte, semelle visible" },
      { image: air3, alt: "Paire d’Air Force 1 dans sa boîte, vue de dessus" },
      { image: air4, alt: "Détail du talon de l’Air Force 1" },
      { image: air5, alt: "Détail de l’étiquette intérieure de l’Air Force 1" },
      { image: air6, alt: "Air Force 1 vue de face" },
    ],
  },
  {
    id: "adidas-samba", name: "Adidas Samba", color: "Blanc / Noir", sizes: "36 à 40", price: 55,
    photos: [
      { image: samba1, alt: "Adidas Samba blanche à bandes noires, vue de profil" },
      { image: samba2, alt: "Paire d’Adidas Samba vue de dessus" },
      { image: samba3, alt: "Détail de l’intérieur de l’Adidas Samba" },
      { image: samba4, alt: "Talons de la paire d’Adidas Samba" },
      { image: samba5, alt: "Détail de la semelle de l’Adidas Samba" },
    ],
  },
];

const proofs: Photo[] = [
  { image: proof1, alt: "Archive Vinted : Air Force 1 et Samba vendues en plusieurs pointures" },
  { image: proof2, alt: "Archive Vinted : annonces d’Air Force 1 dont plusieurs vendues" },
  { image: proof3, alt: "Archive Vinted : anciennes annonces d’Air Force 1" },
  { image: proof4, alt: "Archive Vinted : grille d’anciennes ventes de baskets" },
];

const info = [
  { title: "Commandes sur Opla", icon: "M4 8h16v12H4z M8 8V6a4 4 0 0 1 8 0v2" },
  { title: "Livraison partout en France", icon: "M1 5h14v12H1z M15 9h4l4 4v4h-8 M5 17a2 2 0 1 0 4 0 M16 17a2 2 0 1 0 4 0" },
  { title: "Pointure sur demande", icon: "M21 11.5a8.5 8.5 0 0 1-8.5 8.5 9 9 0 0 1-3.5-.7L4 21l1.7-5A8.5 8.5 0 1 1 21 11.5Z M9 12h6" },
];

function Arrow({ external = false }: { external?: boolean }) {
  return <span aria-hidden="true">{external ? "↗" : "→"}</span>;
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#contenu">Aller au contenu</a>
      <header className="site-header">
        <div className="shell header-inner">
          <a className="wordmark" href="#haut"><Image src={brand} width={40} height={40} alt="" /><span><strong>Shop T. Airforce</strong><small>Vitrine sneakers</small></span></a>
          <nav aria-label="Navigation principale">
            <a href="#paires">Les paires</a>
            <a href="#commander">Commander</a>
            <a href="#ventes">Ventes passées</a>
          </nav>
          <a className="button header-button" href={profile}>Mon Opla <Arrow external /></a>
        </div>
      </header>

      <main id="contenu" tabIndex={-1}>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-particles" aria-hidden="true">
            {Array.from({ length: 12 }, (_, index) => <span key={index} />)}
          </div>
          <div className="shell hero-layout">
            <div className="hero-intro">
              <p className="eyebrow">La sélection sneakers</p>
              <h1 id="hero-title">Air Force 1 <span>&amp; Adidas Samba.</span></h1>
              <p>Compare les deux modèles et retrouve ta pointure sur Opla.</p>
              <div className="actions">
                <a className="button hero-action" href="#paires">Voir les paires <Arrow /></a>
                <a className="hero-secondary" href="#commander">Comment commander <Arrow /></a>
              </div>
            </div>
            <div className="hero-visual">
              <div className="hero-pairs">
                {products.map((product) => (
                  <a className="hero-pair" href={`#${product.id}`} key={product.id}>
                    <div className="hero-photo">
                      <Image src={product.photos[0].image} alt="" fill loading="eager" sizes="(max-width: 800px) 46vw, (max-width: 1200px) 26vw, 330px" />
                    </div>
                    <div className="hero-caption">
                      <div><strong>{product.name}</strong><span>Pointures {product.sizes}</span></div>
                      <span className="hero-price">{product.price} €</span>
                    </div>
                  </a>
                ))}
              </div>
              <label className="motion-toggle"><input type="checkbox" /> Mettre les animations en pause</label>
            </div>
          </div>
          <ul className="shell hero-facts" role="list">
            {info.map(({ title, icon }) => (
              <li key={title}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icon} /></svg>
                {title}
              </li>
            ))}
          </ul>
        </section>

        <section className="shell section" id="paires" aria-labelledby="pairs-title">
          <div className="section-heading">
            <p className="eyebrow">01 / Le catalogue</p>
            <h2 id="pairs-title">Les paires en détail</h2>
            <p>Explore les photos, puis vérifie la disponibilité de ta pointure sur Opla.</p>
          </div>
          <div className="products">
            {products.map((product) => (
              <article className="product" id={product.id} key={product.id}>
                <div className="product-title">
                  <div><p className="eyebrow">{product.color}</p><h3>{product.name}</h3></div>
                  <strong className="price">{product.price} €</strong>
                </div>
                <Gallery photos={product.photos} title={product.name} />
                <div className="product-details">
                  <p className="size"><span>Pointures</span> <strong>{product.sizes}</strong></p>
                  <a className="button button-outline" href={profile} aria-label={`Voir sur Opla : ${product.name}`}>Voir sur Opla <Arrow external /></a>
                </div>
              </article>
            ))}
          </div>
          <p className="fine-print">Les frais de livraison et de protection, s’ils s’appliquent, sont affichés sur Opla avant le paiement.</p>
        </section>

        <section className="shell section" id="commander" aria-labelledby="order-title">
          <div className="section-heading">
            <p className="eyebrow">02 / Le parcours d’achat</p>
            <h2 id="order-title">Comment commander</h2>
            <p>Les annonces, le paiement et le suivi se font sur Opla.</p>
          </div>
          <div className="opla-panel">
            <ol className="steps" role="list">
              <li>
                <span className="step-number" aria-hidden="true">1</span>
                <div><h3>Crée ton compte Opla</h3><p>Télécharge l’appli et inscris-toi gratuitement.</p>
                  <div className="actions">
                    <a className="button button-outline" href={apple}>App Store <Arrow external /></a>
                    <a className="button button-outline" href={android}>Google Play <Arrow external /></a>
                  </div>
                </div>
              </li>
              <li>
                <span className="step-number" aria-hidden="true">2</span>
                <div><h3>Vérifie ta pointure</h3><p>Si ta paire est en ligne dans ta pointure, commande directement dans l’appli.</p>
                  <a className="button" href={profile}>Voir mes annonces Opla <Arrow external /></a>
                </div>
              </li>
              <li>
                <span className="step-number" aria-hidden="true">3</span>
                <div><h3>Ta pointure n’est pas en ligne ?</h3><p>Écris-moi avec le modèle et la pointure pour que je puisse créer l’annonce.</p>
                  <div className="actions">{socials.map(({ name, url }) => <a className="button button-outline" href={url} key={name}>{name} <Arrow external /></a>)}</div>
                </div>
              </li>
            </ol>
            <a className="profile-preview" href={profile} aria-label="Ouvrir le profil Opla @jeanne_barreau">
              <div className="profile-title"><Image src={oplaLogo} alt="" width={36} height={36} /><strong>@jeanne_barreau</strong><Arrow external /></div>
              <Image className="profile-screen" src={oplaProfile} alt="Capture du profil Opla @jeanne_barreau et de ses annonces" />
            </a>
          </div>
          <details className="opla-info">
            <summary>Comment fonctionnent le paiement et la livraison sur Opla ?</summary>
            <div>
              <p>Opla est une application française de vente entre particuliers qui attire de plus en plus d’utilisateurs. Le principe est similaire à Vinted : tu paies dans l’appli et le vendeur dispose d’un délai pour expédier.</p>
              <p>Une fois le colis expédié, tu peux le suivre dans l’appli, notamment avec Mondial Relay. Quand tu récupères ton colis, confirme la réception dans l’appli pour que le paiement soit versé au vendeur.</p>
              <p>Mon compte Vinted a été restreint alors que je vendais régulièrement. J’ai donc rejoint Opla et j’expédie partout en France. Tu peux en savoir plus sur Internet, sur TikTok ou dans <a href={help}>le guide officiel d’Opla</a>.</p>
            </div>
          </details>
        </section>

        <section className="shell section" id="ventes" aria-labelledby="sales-title">
          <div className="section-heading">
            <p className="eyebrow">03 / Les archives</p>
            <h2 id="sales-title">Ventes passées</h2>
            <p>Mes anciennes ventes sur Vinted. Sélectionne une capture pour l’agrandir.</p>
          </div>
          <Gallery photos={proofs} title="Archives des ventes sur Vinted" archive />
        </section>

        <section className="shell section contact" id="contact" aria-labelledby="contact-title">
          <div><h2 id="contact-title">Une question sur une paire ?</h2><p>Retrouve-moi sur <strong>@shop.t.airforce</strong>.</p></div>
          <div className="actions">{socials.map(({ name, url }) => <a className="button button-outline" href={url} key={name}>{name} <Arrow external /></a>)}</div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell footer-inner">
          <a className="wordmark" href="#haut"><Image src={brand} width={38} height={38} alt="" /><strong>Shop T. Airforce</strong></a>
          <p>Vitrine indépendante. Les commandes se font sur Opla.</p>
          <a className="back-top" href="#haut">Retour en haut <span aria-hidden="true">↑</span></a>
        </div>
      </footer>
    </>
  );
}
