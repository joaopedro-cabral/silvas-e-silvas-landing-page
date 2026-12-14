import React from 'react';
import { ArrowUpRight, Award, Check, Clock, MapPin, MessageCircle, Phone, Send, ShieldCheck, Store, Truck, Zap } from 'lucide-react';
import { COMPANY_INFO, STORES } from '../constants';
import './electrical.css';

const whatsappUrl = (message: string) => `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(message)}`;
const listUrl = whatsappUrl('Olá! Vim pela página de produtos elétricos da Silvas e Silvas e gostaria de enviar a lista do meu eletricista para orçamento.');
const pickupUrl = whatsappUrl('Olá! Gostaria de comprar materiais elétricos pelo WhatsApp e retirar na loja em até 30 minutos. Podemos confirmar os itens e a unidade?');
const deliveryUrl = whatsappUrl('Olá! Gostaria de comprar materiais elétricos e receber em até 2 horas. Podemos confirmar a disponibilidade e a entrega no meu endereço?');
const phoneUrl = `tel:+55${COMPANY_INFO.phone.replace(/\D/g, '')}`;

const products = [
  { title: 'Fios e cabos por metro', label: 'Linha SIL', image: '/img/eletrica/sil-cabos-flexiveis.jpg', alt: 'Cabo flexível SIL azul com condutor de cobre', description: 'A metragem que a sua lista pede. Consulte as cores e bitolas disponíveis.', message: 'Olá! Gostaria de um orçamento de fios e cabos SIL por metro.' },
  { title: 'Rolos de fios e cabos', label: 'Linha SIL', image: '/img/eletrica/sil-rolo.jpg', alt: 'Rolos de cabos SIL com embalagem da marca', description: 'Para a reforma ou a instalação completa, com a qualidade da marca SIL.', message: 'Olá! Gostaria de um orçamento de rolos de fios e cabos SIL.' },
  { title: 'Carretéis', label: 'Linha SIL', image: '/img/eletrica/sil-carreteis.jpg', alt: 'Carretéis de cabos SIL em diferentes cores', description: 'Mais praticidade para a sua obra. Envie as quantidades para consultar.', message: 'Olá! Gostaria de consultar fios e cabos SIL em carretéis.' },
  { title: 'Cabos flexíveis e rígidos', label: 'FlexSil · AtoxSil · Rígido', image: '/img/eletrica/sil-cabos-rigidos.jpg', alt: 'Cabo rígido Silnax azul com condutor de cobre exposto', description: 'Consulte cabos de 750 V e 0,6/1 kV e fios sólidos conforme a especificação da instalação.', message: 'Olá! Gostaria de cotar cabos flexíveis ou rígidos SIL.' },
  { title: 'Cordões e cabos PP', label: 'Cordões · Cabo PP', image: '/img/eletrica/sil-cordoes.jpg', alt: 'Cordão flexível paralelo da SIL', description: 'Cordões paralelos e torcidos e cabos PP para extensões, luminárias e aparelhos.', message: 'Olá! Gostaria de cotar cordões ou cabos PP SIL.' },
  { title: 'Cabos de rede', label: 'SIL LAN', image: '/img/eletrica/sil-cabos-rede.jpg', alt: 'Embalagens dos cabos de rede SIL LAN', description: 'Consulte opções Cat.5e e Cat.6 para internet cabeada em casa ou no escritório.', message: 'Olá! Gostaria de cotar cabos de rede SIL LAN.' },
  { title: 'Disjuntores e acessórios', label: 'Complete sua lista', image: '/img/eletrica/disjuntores.svg', alt: 'Ilustração de disjuntores para quadro elétrico', description: 'Consulte disjuntores, tomadas, interruptores, eletrodutos e fita isolante.', message: 'Olá! Gostaria de um orçamento de disjuntores e acessórios elétricos.' },
];

const neighborhoods = ['Brooklin', 'Campo Belo', 'Ibirapuera', 'Moema', 'Vila Santa Catarina', 'Vila Mascote'];
const highlights = [
  { title: 'Revendedor oficial SIL', description: 'Fios e cabos com procedência', icon: ShieldCheck },
  { title: 'Mais de 10 anos em Santo Amaro', description: 'Duas lojas para atender você', icon: Award },
  { title: 'Retirada e entrega rápidas', description: 'Retire em até 30 min ou receba em até 2 h*', icon: Clock },
  { title: 'Atendimento especializado', description: 'Ajudamos a conferir a lista do eletricista', icon: MessageCircle },
];
const steps = [
  { title: 'Envie a lista', description: 'Mande foto, print, áudio ou mensagem, do jeito que recebeu do eletricista.', icon: Send },
  { title: 'Confirme o pedido', description: 'A equipe confere os itens, tira suas dúvidas e passa o valor para você aprovar.', icon: Check },
  { title: 'Retire ou receba', description: <>Retire em até <strong>30 minutos</strong> ou receba no seu endereço em até <strong>2 horas</strong>.*</>, icon: Zap },
];

interface WhatsAppLinkProps {
  children: React.ReactNode;
  href?: string;
  className?: string;
}

const WhatsAppLink: React.FC<WhatsAppLinkProps> = ({ children, href = listUrl, className = '' }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={`electric-button ${className}`}>
    <MessageCircle size={21} aria-hidden="true" />
    {children}
    <ArrowUpRight size={19} aria-hidden="true" />
  </a>
);

export const ElectricalProducts: React.FC = () => (
  <div className="electrical-page">
    <section className="electric-hero" aria-labelledby="electric-title">
      <div className="electric-container">
        <nav className="electric-breadcrumb" aria-label="Caminho da página">
          <a href="/">Início</a><span aria-hidden="true">/</span><span aria-current="page">Produtos elétricos</span>
        </nav>
        <div className="electric-hero-grid">
          <div className="electric-hero-copy">
            <p className="electric-eyebrow"><Zap size={16} aria-hidden="true" /> Elétrica com praticidade</p>
            <h1 id="electric-title">Recebeu a lista do eletricista? <span className="brush-highlight">A gente resolve.</span></h1>
            <p className="electric-intro">Mande a foto da lista pelo WhatsApp. Separamos os fios e cabos certos, na metragem certa, para você retirar ou receber em casa.</p>
            <div className="electric-hero-deadlines">
              <div>
                <Store size={27} aria-hidden="true" />
                <p><span>Compre e retire</span><strong>em até 30 min</strong></p>
              </div>
              <div>
                <Truck size={28} aria-hidden="true" />
                <p><span>Receba em casa</span><strong>em até 2 horas*</strong></p>
              </div>
            </div>
            <p className="electric-hero-urgency">Precisa agora? Retire na loja em até 30 minutos após a confirmação.</p>
            <div className="electric-hero-actions">
              <WhatsAppLink><span>Enviar minha lista no WhatsApp</span></WhatsAppLink>
              <a href={phoneUrl} className="electric-button electric-button--outline">
                <Phone size={19} aria-hidden="true" /> Ligar {COMPANY_INFO.phone}
              </a>
            </div>
            <ul className="electric-hero-notes">
              <li><Check size={15} aria-hidden="true" /> Foto, áudio ou print da lista</li>
              <li><Check size={15} aria-hidden="true" /> Não precisa entender de elétrica</li>
              <li><Check size={15} aria-hidden="true" /> Atendimento humanizado</li>
            </ul>
            <p className="electric-hero-cutoff">*Entrega para pedidos até as 14h. Consulte seu endereço.</p>
          </div>

          <div className="electric-showcase">
            <div className="electric-showcase-top">
              <span><ShieldCheck size={17} aria-hidden="true" /> Revendedor oficial</span>
              <img src="/img/sil-logo.png" alt="SIL Fios e Cabos Elétricos" width="100" height="37" />
            </div>
            <div className="electric-showcase-image">
              <img src="/img/eletrica/sil-cabo-hero.jpg" alt="Cabo FlexSil 750 V azul com os fios de cobre em destaque" width="1350" height="430" fetchPriority="high" />
              <span className="electric-product-caption">Fios e cabos elétricos</span>
            </div>
            <div className="electric-showcase-bottom">
              <span className="electric-quality-mark"><ShieldCheck size={28} aria-hidden="true" /></span>
              <div><strong>Qualidade SIL.</strong><span>Confiança em cada conexão.</span></div>
              <span className="electric-showcase-number" aria-hidden="true">01</span>
            </div>
            <div className="electric-showcase-tab"><Zap size={15} aria-hidden="true" /> Sua lista. Nossa especialidade.</div>
          </div>
        </div>
      </div>
    </section>

    <div className="electric-highlights">
      <ul className="electric-container electric-highlight-list">
        {highlights.map(({ title, description, icon: Icon }) => (
          <li key={title}>
            <Icon size={26} aria-hidden="true" />
            <div><strong>{title}</strong><span>{description}</span></div>
          </li>
        ))}
      </ul>
    </div>

    <section className="electric-how" aria-labelledby="electric-how-title">
      <div className="electric-container">
        <div className="electric-section-heading">
          <div>
            <p className="electric-eyebrow">Como comprar</p>
            <h2 id="electric-how-title">Dúvida com a lista do eletricista? <span>A gente confere.</span></h2>
          </div>
        </div>
        <p className="electric-how-intro">Bitola, metragem ou tipo de cabo? Mande a lista como recebeu. Nossa equipe confere as especificações com você, item por item.</p>
        <ol className="electric-steps" role="list">
          {steps.map(({ title, description, icon: Icon }, index) => (
            <li key={title}>
              <div className="electric-step-top">
                <span className="electric-step-number" aria-hidden="true">0{index + 1}</span>
                <Icon size={24} aria-hidden="true" />
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>

    <section id="portfolio-eletrico" className="electric-catalog" aria-labelledby="electric-catalog-title">
      <div className="electric-container">
        <div className="electric-section-heading">
          <div>
            <p className="electric-eyebrow"><Zap size={15} aria-hidden="true" /> O essencial para sua instalação</p>
            <h2 id="electric-catalog-title">Da sua lista<br /><span>para a sua obra.</span></h2>
            <p className="electric-catalog-intro">Do cabo por metro ao carretel. Consulte as cores e bitolas para a sua instalação e conte com a equipe para organizar o pedido.</p>
          </div>
          <div className="electric-catalog-brand">
            <img src="/img/sil-logo.png" alt="SIL" width="87" height="35" loading="lazy" />
            <strong>Revendedor oficial</strong>
          </div>
        </div>
        <div className="electric-product-grid">
          {products.map((product, index) => (
            <article className="electric-product-card" key={product.title}>
              <div className="electric-card-image">
                <span className="electric-card-index">0{index + 1}</span>
                <img src={product.image} alt={product.alt} width="244" height="147" loading="lazy" />
              </div>
              <div className="electric-card-copy">
                <span className="electric-card-label">{product.label}</span>
                <h3>{product.title}</h3>
                <p>{product.description}</p>
                <a href={whatsappUrl(product.message)} target="_blank" rel="noopener noreferrer" aria-label={`Cotar ${product.title.toLowerCase()} pelo WhatsApp`}>Pedir orçamento <ArrowUpRight size={19} aria-hidden="true" /></a>
              </div>
            </article>
          ))}
          <article className="electric-product-card electric-catalog-help">
            <div className="electric-card-copy">
              <h3>Não achou o item?</h3>
              <p>Mande a lista completa. A equipe confere os itens e prepara o orçamento.</p>
              <WhatsAppLink className="electric-catalog-button"><span>Enviar minha lista</span></WhatsAppLink>
            </div>
          </article>
        </div>
        <p className="electric-catalog-note">Imagens ilustrativas. Cores, bitolas, embalagens e disponibilidade confirmadas no atendimento.</p>
      </div>
    </section>

    <section className="electric-service" aria-label="Opções de retirada e entrega">
      <div className="electric-container electric-service-grid">
        <article className="electric-service-option">
          <Store size={30} strokeWidth={1.7} aria-hidden="true" />
          <div>
            <p className="electric-eyebrow">Compre e retire na loja</p>
            <h2>Em até <strong>30</strong> minutos<span>*</span></h2>
            <p>Seu pedido separado. Sua rotina sem espera.</p>
            <a href={pickupUrl} target="_blank" rel="noopener noreferrer">Quero retirar na loja <ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
        </article>
        <article className="electric-service-option">
          <Truck size={32} strokeWidth={1.7} aria-hidden="true" />
          <div>
            <p className="electric-eyebrow">Receba no seu endereço</p>
            <h2>Em até <strong>2</strong> horas<span>*</span></h2>
            <p>Para pedidos realizados até as 14h.</p>
            <a href={deliveryUrl} target="_blank" rel="noopener noreferrer">Quero receber em casa <ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
        </article>
      </div>
      <div className="electric-container">
        <div className="electric-region">
          <div className="electric-region-heading"><MapPin size={21} aria-hidden="true" /><h3>Bairros atendidos</h3></div>
          <ul className="electric-neighborhoods">{neighborhoods.map(name => <li key={name}>{name}</li>)}</ul>
          <div className="electric-pickup-stores">
            <span>Prefere retirar em Santo Amaro?</span>
            {STORES.map(store => <a key={store.id} href={store.mapLink} target="_blank" rel="noopener noreferrer" aria-label={`Ver endereço da ${store.name} no Google Maps`}>{store.name} <ArrowUpRight size={14} aria-hidden="true" /></a>)}
          </div>
          <p className="electric-service-terms">*Prazos após a confirmação do pedido. Consulte estoque, cobertura de entrega e frete pelo WhatsApp.</p>
        </div>
      </div>
    </section>

    <section id="como-comprar" className="electric-order" aria-labelledby="electric-order-title">
      <div className="electric-container">
        <h2 id="electric-order-title">Mande a lista.<br /><span>A gente cuida do resto.</span></h2>
        <p className="electric-order-intro">Peça seu orçamento de fios e cabos SIL e combine a retirada ou a entrega com nossa equipe.</p>
        <div className="electric-order-actions">
          <WhatsAppLink>Enviar lista pelo WhatsApp</WhatsAppLink>
          <a href={phoneUrl} className="electric-button electric-button--outline">
            <Phone size={19} aria-hidden="true" /> Ligar {COMPANY_INFO.phone}
          </a>
        </div>
      </div>
    </section>

    <div className="electric-mobile-cta"><WhatsAppLink>Enviar lista pelo WhatsApp</WhatsAppLink></div>
  </div>
);
