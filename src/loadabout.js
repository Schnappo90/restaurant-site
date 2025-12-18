function loadAboutPage() {
      const mainContent = document.querySelector("#content");
    
      const h1 = document.createElement("h1");
      h1.textContent = "About Vespa Nera";
      h1.classList.add('about-heading')
    
      const h2 = document.createElement("h2");
      h2.textContent = "Tradition. Not Trends.";
            h2.classList.add('about-subheading')

    
      const p = document.createElement("p");
      p.innerText =
        "Vespa Nera began as a small wood-fired pizza truck on the streets of Oxford, built by people who cared more about process than popularity. From the start, the focus was simple: time-fermented dough, carefully sourced ingredients, and the discipline of Neapolitan tradition. As the truck grew into a permanent space, the philosophy stayed the same. We make a short menu, change it rarely, and let the oven do the talking. No reinvention, no shortcuts — just pizza made with intent.";
        p.classList.add('about-para')

    const h3 = document.createElement("h3");
    h3.textContent = 'Contact';

const addressSection = document.createElement('div');

addressSection.innerHTML = `
  <address class="contact-details">
    <strong>Vespa Nera</strong><br>
    42 Little Clarendon Street<br>
    Oxford<br>
    OX1 2HF<br>
    United Kingdom<br><br>

    Phone: <a href="tel:01865123456">01865 123456</a><br>
    Email: <a href="mailto:hello@vespanera.co.uk">hello@vespanera.co.uk</a><br><br>

    <strong>Opening hours</strong><br>
    Tuesday – Sunday<br>
    12:00 – 15:00<br>
    17:30 – 22:00<br>
    Closed Mondays
  </address>
`;

      mainContent.append(h1, h2, p, h3, addressSection);
}

export default loadAboutPage