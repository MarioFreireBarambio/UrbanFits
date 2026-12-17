import { useState, useEffect } from 'react';
import ProductosFeed from '../../producto/components/ProductosFeed';

const images = [
  "/urban.jpg",
  "/LogoUrbanFits.jpg", // Segunda imagen más pequeña
];

const Home = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000); // Cambio de imagen cada 5 segundos

    return () => clearInterval(interval);
  }, []);

  return (
    <div 
      className="d-flex flex-column justify-content-center align-items-center text-center" 
      style={{ minHeight: "70vh", marginTop: "-20px" }}
    >
      <div className="card shadow-lg" style={{ width: '90%', maxWidth: '1100px' }}>
        <div className="card-body">        
          <div 
            className="mt-4" 
            style={{ 
              width: '100%', 
              height: '250px',  // Reducimos la altura para que no se corten
              overflow: 'hidden', 
              margin: 'auto', 
              borderRadius: '8px', 
              position: 'relative' 
            }}
          >
            <div 
              style={{ 
                display: 'flex',
                width: `${images.length * 100}%`, 
                transform: `translateX(-${currentIndex * 100}%)`,
                transition: 'transform 0.5s ease-in-out',
                gap: '30px',
                justifyContent: 'center', 
                alignItems: 'center',
              }}
            >
              {images.map((image, index) => (
                <div 
                  key={index}
                  style={{ 
                    width: '100%',  
                    display: 'flex', 
                    justifyContent: 'center', 
                    alignItems: 'center',
                    flexShrink: 0, 
                    height: '100%',
                  }}
                >
                  <img 
                    src={image} 
                    alt="Imagen"
                    style={{
                      maxWidth: index === 1 ? '10%' : '30%',  // reducido a la mitad
                      height: 'auto',
                      objectFit: 'contain',
                      marginRight: index !== images.length - 1 ? '30px' : '0',
                      marginTop: '-40px',
                      marginLeft: '1000px',
                    }}
                    
                  />
                </div>
              ))}
            </div>
          </div>

          <hr style={{ marginTop: '-45px', border: '3px solid #ddd' }} />

          <div className="mt-4">
            <ProductosFeed />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
