import React, { useState } from "react";

const PostCreator = ({ onAddPost }) => {
  const [text, setText] = useState("");
  const [image, setImage] = useState("");

  const handlePost = () => {
    if (text.trim() === "" && image.trim() === "") return;

    // Crear un objeto post
    const newPost = {
      author: "Tú",
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      content: text,
      avatar: "https://www.w3schools.com/w3images/avatar2.png", // puedes cambiar tu avatar
      images: image ? [{ src: image, alt: "Publicación" }] : [],
    };

    onAddPost(newPost);

    // Limpiar inputs
    setText("");
    setImage("");
  };

  return (
    <div className="w3-row-padding">
      <div className="w3-col m12">
        <div className="w3-card w3-round w3-white">
          <div className="w3-container w3-padding">
            <h6 className="w3-opacity">¿Qué estás pensando?</h6>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Escribe tu post aquí..."
              className="w3-border w3-padding"
              style={{ width: "100%", minHeight: "60px" }}
            />
            <input
              type="text"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="Pega la URL de una imagen (opcional)"
              className="w3-border w3-padding w3-margin-top"
              style={{ width: "100%" }}
            />
            <button
              type="button"
              onClick={handlePost}
              className="w3-button w3-theme w3-margin-top"
            >
              <i className="fa fa-pencil"></i> Publicar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostCreator;
