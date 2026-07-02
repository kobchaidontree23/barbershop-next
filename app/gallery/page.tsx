export const metadata = { title: 'Gallery · Sharp & Co.' };

const IMG_IDS = [
  '1599351431202-1e0f0137899a', '1503951914875-452162b0f3f1', '1585747860715-2ba37e788b70',
  '1521490683712-35a1cb235f89', '1622286342621-4bd786c2447c', '1560066984-138dadb4c035',
  '1596728325488-58c87691e9af', '1512690459411-b9245aed614b', '1620331311520-246422fd82f9',
];

export default function Gallery() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Our work</p>
          <h1>Gallery</h1>
          <p>A look inside the shop and some of our favourite cuts.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="gallery-grid">
            {IMG_IDS.map((id) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={id}
                src={`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=500&q=80`}
                alt="Barbershop"
                loading="lazy"
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
