import { useState, useRef , useEffect } from "react";

export default function MemeEditor() {
  const [text, setText] = useState("");
  const [imageURL, setImageURL] = useState(null);
  const [gallery, setGallery] = useState([]);
  const [showGallery, setShowGallery] = useState(false);

  const canvasRef = useRef(null);
  const audioRef = useRef(null);

  // Charger la galerie depuis localStorage au démarrage
  useEffect(() => {
    const savedGallery = localStorage.getItem("memeGallery");
    if (savedGallery) {
      setGallery(JSON.parse(savedGallery));
    }
  }, []);

  const playSound = () => {
    const audio = new Audio('/Scooby.mp3');
    audio.volume = 0.3; // 50% volume
    audio.play().catch(err => {
      console.log("Erreur lors de la lecture audio:", err);
    });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const url = URL.createObjectURL(file);
    setImageURL(url);
  };
  

// telechargement
const downloadMeme = () => {
  const canvas = canvasRef.current;
  const url = canvas.toDataURL("image/png");

  const link = document.createElement("a");
  link.href = url;
  link.download = "meme.png";
  link.click();
};

const resetMeme = () => {
  setText("");
  setImageURL(null);
  const canvas = canvasRef.current;
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);
};

// Sauvegarder le meme dans la galerie
const saveToGallery = () => {
  const canvas = canvasRef.current;
  const memeDataURL = canvas.toDataURL("image/png");
  
  const newMeme = {
    id: Date.now(),
    image: memeDataURL,
    text: text,
    date: new Date().toLocaleDateString()
  };
  
  const updatedGallery = [...gallery, newMeme];
  setGallery(updatedGallery);
  localStorage.setItem("memeGallery", JSON.stringify(updatedGallery));
  
  alert("Meme sauvegardé dans la galerie!");
};

// Supprimer un meme de la galerie
const deleteFromGallery = (id) => {
  const updatedGallery = gallery.filter(meme => meme.id !== id);
  setGallery(updatedGallery);
  localStorage.setItem("memeGallery", JSON.stringify(updatedGallery));
};



// partage
const shareMeme = async () => {
  const canvas = canvasRef.current;
  
  
  canvas.toBlob(async (blob) => {
    const file = new File([blob], "meme.png", { type: "image/png" });
    
    if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
      try {
        await navigator.share({
          files: [file],
          title: "Mon Meme",
          text: "Regardez mon meme!"
        });
      } catch (err) {
        console.log("Partage annulé");
      }
    } 
  });
};


   useEffect(() => {
    if (!imageURL) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const img = new Image();
    img.src = imageURL;

    img.onload = () => {
      // Définir les dimensions maximales pour le canvas
      const maxWidth = 500;
      const maxHeight = 500;
      
      // Calculer le ratio d'aspect
      let width = img.width;
      let height = img.height;
      
      // Reduire si l'image est plus grande que les dimensions max tout en maintenant le ratio
      if (width > maxWidth || height > maxHeight) {
        const ratio = Math.min(maxWidth / width, maxHeight / height);
        width = width * ratio;
        height = height * ratio;
      }
      
      // Ajouter un espace blanc en haut pour le texte
      const textAreaHeight = 80;
      
      // Definir la taile du canvas aux dimensions calculées + espace texte
      canvas.width = width;
      canvas.height = height + textAreaHeight;

      // Remplir l'espace du haut avec du blanc
      ctx.fillStyle = "white";
      ctx.fillRect(0, 0, width, textAreaHeight);

      // Dessiner l'image en dessous de l'espace blanc
      ctx.drawImage(img, 0, textAreaHeight, width, height);
      
      // le text
      ctx.font = "20px Impact";
      ctx.fillStyle = "black";
      ctx.strokeStyle = "white";
      ctx.lineWidth = 2;
      ctx.textAlign = "center";

      ctx.strokeText(text, canvas.width / 2, 55);
      ctx.fillText(text, canvas.width / 2, 55);
    };
  }, [imageURL, text]);



  return (
    
    
    <div style={{ 
      display: "flex", 
      flexDirection: "column", 
      gap: "15px", 
      padding: "20px 10px",
      alignItems: "center",
      justifyContent: "center",
      minHeight: "100vh",
      backgroundImage: "url('https://i.pinimg.com/736x/6d/0e/26/6d0e2670ae89929acccfe1f58db0c6c6.jpg')",
      backgroundSize: "cover",
      backgroundPosition: "right center",
      backgroundAttachment: "scroll",
      position: "relative"
    }}>
      {/* Sound button in top right */}
      <button 
        onClick={playSound}
        style={{
          position: "fixed",
          top: "20px",
          right: "20px",
          zIndex: 1000,
          padding: "12px 16px",
          fontSize: "20px",
          backgroundColor: "#FFD700",
          color: "#333",
          border: "2px solid #FFA500",
          borderRadius: "50%",
          cursor: "pointer",
          boxShadow: "0 4px 8px rgba(0,0,0,0.3)",
          width: "50px",
          height: "50px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }}
        title="Jouer le son"
      >
        🔊
      </button>
      
      <div style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(255, 255, 255, 0.4)",
        zIndex: 0
      }}></div>
      
      <div style={{
        position: "relative",
        zIndex: 1,
        display: "flex",
        flexDirection: "column",
        gap: "20px",
        alignItems: "center",
        width: "100%",
        marginTop: "-15vh"
      }}>
      <h1 style={{ 
        fontFamily: "'Arial Black', Arial, sans-serif", 
        fontSize: "clamp(24px, 8vw, 48px)",
        fontWeight: "bold",
        color: "#FFD700",
        textShadow: "0 0 20px rgba(255,215,0,0.8), 0 0 40px rgba(255,215,0,0.5), 2px 2px 4px rgba(0,0,0,0.3)",
        margin: "10px 0",
        textAlign: "center",
        padding: "0 10px"
      }}>
         Générateur De Memes
      </h1>
      <style>
        {`
          @keyframes gradient {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
        `}
      </style>
      
      {!imageURL && (
      <input 
        type="file" 
        onChange={handleImageUpload}
        accept="image/*"
        style={{ 
          padding: "10px",
          border: "2px solid #ddd",
          borderRadius: "8px",
          backgroundColor: "white",
          cursor: "pointer"
        }}
      />
      )}

      {imageURL && (
      <input 
        type="text"
        placeholder="Enter meme text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{ 
          padding: "12px", 
          fontSize: "16px", 
          width: "min(400px, 90vw)",
          maxWidth: "100%",
          border: "2px solid #ddd",
          borderRadius: "8px",
          outline: "none",
          boxSizing: "border-box"
        }}
      />
      )}

      <canvas 
        ref={canvasRef} 
        style={{ 
          border: "2px solid #ddd", 
          borderRadius: "8px",
          maxWidth: "100%",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          display: imageURL ? "block" : "none"
        }}
      />
      
      {imageURL && (
      <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", justifyContent: "center", maxWidth: "90vw" }}>
        <button onClick={downloadMeme} style={{ 
          padding: "10px 16px",
          fontSize: "14px",
          backgroundColor: "#4CAF50",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          whiteSpace: "nowrap"
        }}>
          Télécharger
        </button>
        <button onClick={resetMeme} style={{ 
          padding: "10px 16px",
          fontSize: "14px",
          backgroundColor: "#f44336",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          whiteSpace: "nowrap"
        }}>
          Réinitialiser
        </button>
        <button onClick={shareMeme} style={{ 
          padding: "10px 16px",
          fontSize: "14px",
          backgroundColor: "#1877F2",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          whiteSpace: "nowrap"
        }}>
          Partager
        </button>
        <button onClick={saveToGallery} style={{ 
          padding: "10px 16px",
          fontSize: "14px",
          backgroundColor: "#FF9800",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          whiteSpace: "nowrap"
        }}>
          Sauvegarder
        </button>
      </div>
      )}

      <button onClick={() => setShowGallery(!showGallery)} style={{ 
        padding: "10px 16px",
        fontSize: "14px",
        backgroundColor: "#9C27B0",
        color: "white",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer",
        marginTop: "10px",
        maxWidth: "90vw"
      }}>
        {showGallery ? "Masquer la galerie" : "Voir la galerie"} ({gallery.length})
      </button>

      {showGallery && (
        <div style={{
          width: "min(90vw, 800px)",
          maxWidth: "100%",
          marginTop: "10px",
          padding: "15px",
          backgroundColor: "white",
          borderRadius: "8px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          boxSizing: "border-box"
        }}>
          <h3 style={{ marginTop: 0, color: "#333" }}>Ma Galerie de Memes</h3>
          {gallery.length === 0 ? (
            <p style={{ color: "#666" }}>Aucun meme sauvegardé</p>
          ) : (
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
              gap: "10px"
            }}>
              {gallery.map((meme) => (
                <div key={meme.id} style={{
                  border: "2px solid #ddd",
                  borderRadius: "8px",
                  padding: "10px",
                  textAlign: "center"
                }}>
                  <img 
                    src={meme.image} 
                    alt={meme.text}
                    style={{ 
                      width: "100%", 
                      borderRadius: "4px",
                      marginBottom: "10px"
                    }}
                  />
                  <p style={{ fontSize: "12px", color: "#666", margin: "5px 0" }}>
                    {meme.date}
                  </p>
                  <button 
                    onClick={() => deleteFromGallery(meme.id)}
                    style={{
                      padding: "5px 10px",
                      fontSize: "14px",
                      backgroundColor: "#f44336",
                      color: "white",
                      border: "none",
                      borderRadius: "4px",
                      cursor: "pointer"
                    }}
                  >
                    Supprimer
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
      </div>
    </div>
  );
}
