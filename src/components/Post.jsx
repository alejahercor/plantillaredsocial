import React, { useState } from "react";

const Post = ({ author, time, content, images, avatar, currentUser = "Tú" }) => {
  const [likes, setLikes] = useState(0);
  const [liked, setLiked] = useState(false);
  const [shares, setShares] = useState(0);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");

  // Like
  const handleLike = () => {
    if (liked) {
      setLikes(likes - 1);
    } else {
      setLikes(likes + 1);
    }
    setLiked(!liked);
  };

  // Nuevo comentario
  const handleComment = (e) => {
    e.preventDefault();
    if (newComment.trim() !== "") {
      const commentObj = {
        user: currentUser,
        text: newComment,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        replies: [], // lista de respuestas
      };
      setComments([...comments, commentObj]);
      setNewComment("");
    }
  };

  // Compartir
  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setShares(shares + 1);
    alert(`Has compartido el post de ${author}`);
  };

  // Manejar respuesta a comentario
  const handleReply = (index, replyText) => {
    if (replyText.trim() === "") return;

    const updatedComments = [...comments];
    updatedComments[index].replies.push({
      user: currentUser,
      text: replyText,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    });
    setComments(updatedComments);
  };

  return (
    <div className="w3-container w3-card w3-white w3-round w3-margin">
      <img
        src={avatar}
        alt="Avatar"
        className="w3-left w3-circle w3-margin-right"
        style={{ width: "60px" }}
      />
      <span className="w3-right w3-opacity">{time}</span>
      <h4>{author}</h4>
      <br />
      <hr className="w3-clear" />
      <p>{content}</p>

      {/* Imágenes */}
      {images && images.length > 0 && (
        <div className="w3-row-padding" style={{ margin: "0 -16px" }}>
          {images.map((img, index) => (
            <div key={index} className="w3-half">
              <img
                src={img.src}
                style={{ width: "100%" }}
                alt={img.alt}
                className="w3-margin-bottom"
              />
            </div>
          ))}
        </div>
      )}

      {/* Botones */}
      <button
        type="button"
        className="w3-button w3-theme-d1 w3-margin-bottom"
        onClick={handleLike}
      >
        <i className="fa fa-thumbs-up"></i> {liked ? " Unlike" : " Like"} ({likes})
      </button>

      <button
        type="button"
        className="w3-button w3-theme-d2 w3-margin-bottom"
        onClick={handleShare}
      >
        <i className="fa fa-share"></i> Share ({shares})
      </button>

      {/* Sección de comentarios */}
      <form onSubmit={handleComment} className="w3-margin-top">
        <input
          type="text"
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          placeholder="Escribe un comentario..."
          className="w3-input w3-border w3-round"
        />
        <button type="submit" className="w3-button w3-theme-d3 w3-margin-top">
          Comentar
        </button>
      </form>

      {/* Lista de comentarios */}
      <div className="w3-margin-top">
        {comments.map((c, i) => (
          <Comment
            key={i}
            comment={c}
            onReply={(replyText) => handleReply(i, replyText)}
          />
        ))}
      </div>
    </div>
  );
};

// 🔹 Subcomponente para comentarios con respuestas
const Comment = ({ comment, onReply }) => {
  const [showReplyBox, setShowReplyBox] = useState(false);
  const [replyText, setReplyText] = useState("");

  const handleReplySubmit = (e) => {
    e.preventDefault();
    onReply(replyText);
    setReplyText("");
    setShowReplyBox(false);
  };

  return (
    <div className="w3-border w3-round w3-padding w3-margin-bottom">
      <p>
        <strong>{comment.user}</strong>{" "}
        <span className="w3-small w3-opacity">({comment.time})</span>
      </p>
      <p>{comment.text}</p>

      <button
        className="w3-button w3-small w3-light-grey w3-round"
        onClick={() => setShowReplyBox(!showReplyBox)}
      >
        Responder
      </button>

      {showReplyBox && (
        <form onSubmit={handleReplySubmit} className="w3-margin-top">
          <input
            type="text"
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            placeholder="Escribe una respuesta..."
            className="w3-input w3-border w3-round"
          />
          <button type="submit" className="w3-button w3-theme-d3 w3-margin-top">
            Responder
          </button>
        </form>
      )}

      {/* Respuestas */}
      {comment.replies && comment.replies.length > 0 && (
        <div className="w3-margin-left w3-margin-top">
          {comment.replies.map((r, j) => (
            <div key={j} className="w3-border w3-round w3-padding w3-margin-bottom w3-light-grey">
              <p>
                <strong>{r.user}</strong>{" "}
                <span className="w3-small w3-opacity">({r.time})</span>
              </p>
              <p>{r.text}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Post;
